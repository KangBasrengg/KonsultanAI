-- ============================================================
-- MIGRATION: Lindungi kolom sensitif di users dan advocates
-- Jalankan seluruh isi file di Supabase SQL Editor. Aman dijalankan ulang.
--
-- RLS hanya membatasi BARIS, bukan KOLOM. Tanpa ini, pengguna yang login bisa mengubah
-- role, tier, dan token_balance miliknya sendiri langsung lewat API Supabase.
-- Pembatasan hanya berlaku untuk role "anon"/"authenticated" yang bukan admin;
-- service role, webhook, dan fungsi SECURITY DEFINER tidak terpengaruh.
-- ============================================================
BEGIN;

-- 1. users
CREATE OR REPLACE FUNCTION public.guard_users_update()
RETURNS trigger LANGUAGE plpgsql SET search_path = '' AS $$
DECLARE
  o jsonb := to_jsonb(OLD);
  n jsonb := to_jsonb(NEW);
  col text;
BEGIN
  IF current_user NOT IN ('anon', 'authenticated') OR public.is_admin() THEN
    RETURN NEW;
  END IF;

  FOR col IN SELECT key FROM jsonb_each(n) WHERE value IS DISTINCT FROM o -> key LOOP
    CONTINUE WHEN col IN ('full_name', 'updated_at');
    -- Aplikasi memotong kuota lewat sesi pengguna: hanya boleh berkurang.
    CONTINUE WHEN col = 'token_balance' AND NEW.token_balance BETWEEN 0 AND OLD.token_balance;
    -- Langganan habis: hanya boleh turun ke gratis.
    CONTINUE WHEN col = 'tier' AND NEW.tier = 'free';
    CONTINUE WHEN col = 'is_premium' AND NEW.is_premium IS FALSE;
    CONTINUE WHEN col = 'subscription_expires_at' AND NEW.tier = 'free' AND NEW.subscription_expires_at IS NULL;
    -- Pendaftaran advokat: harus menunjuk profil advokat miliknya sendiri.
    CONTINUE WHEN (col = 'advocate_id' OR (col = 'role' AND OLD.role = 'user' AND NEW.role = 'advokat'))
      AND EXISTS (SELECT 1 FROM public.advocates a WHERE a.id = NEW.advocate_id AND a.user_id = auth.uid());
    RAISE EXCEPTION 'Kolom % tidak boleh diubah', col USING ERRCODE = '42501';
  END LOOP;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS guard_users_update ON public.users;
CREATE TRIGGER guard_users_update BEFORE UPDATE ON public.users
  FOR EACH ROW EXECUTE FUNCTION public.guard_users_update();

-- 2. advocates (saldo, status verifikasi, rating, status listing)
CREATE OR REPLACE FUNCTION public.guard_advocates_write()
RETURNS trigger LANGUAGE plpgsql SET search_path = '' AS $$
DECLARE
  n jsonb := to_jsonb(NEW);
  o jsonb;
  col text;
BEGIN
  IF current_user NOT IN ('anon', 'authenticated') OR public.is_admin() THEN
    RETURN NEW;
  END IF;

  IF TG_OP = 'INSERT' THEN
    IF NEW.verification_status <> 'pending' OR NEW.balance <> 0
       OR coalesce((n ->> 'rating_avg')::numeric, 0) <> 0
       OR coalesce((n ->> 'rating_count')::numeric, 0) <> 0
       OR coalesce((n ->> 'is_listed')::boolean, false) THEN
      RAISE EXCEPTION 'Nilai awal profil advokat tidak valid' USING ERRCODE = '42501';
    END IF;
    RETURN NEW;
  END IF;

  o := to_jsonb(OLD);
  FOR col IN SELECT key FROM jsonb_each(n) WHERE value IS DISTINCT FROM o -> key LOOP
    CONTINUE WHEN col IN ('bio', 'experience_years', 'cases_handled', 'photo_url', 'consultation_rate', 'updated_at');
    -- Penarikan saldo: hanya boleh berkurang.
    CONTINUE WHEN col = 'balance' AND NEW.balance BETWEEN 0 AND OLD.balance;
    RAISE EXCEPTION 'Kolom % tidak boleh diubah', col USING ERRCODE = '42501';
  END LOOP;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS guard_advocates_write ON public.advocates;
CREATE TRIGGER guard_advocates_write BEFORE INSERT OR UPDATE ON public.advocates
  FOR EACH ROW EXECUTE FUNCTION public.guard_advocates_write();

-- 3. deduct_token: pengguna hanya boleh memotong kuotanya sendiri, dengan jumlah positif
CREATE OR REPLACE FUNCTION public.deduct_token(p_user_id UUID, p_amount INT DEFAULT 1)
RETURNS BOOLEAN LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE
  rows_affected INT;
BEGIN
  IF p_amount IS NULL OR p_amount < 1 THEN
    RAISE EXCEPTION 'Jumlah token tidak valid' USING ERRCODE = '22023';
  END IF;
  IF coalesce(auth.role(), '') IN ('anon', 'authenticated') AND p_user_id IS DISTINCT FROM auth.uid() THEN
    RAISE EXCEPTION 'Tidak diizinkan' USING ERRCODE = '42501';
  END IF;

  UPDATE public.users SET token_balance = token_balance - p_amount
  WHERE id = p_user_id AND token_balance >= p_amount;
  GET DIAGNOSTICS rows_affected = ROW_COUNT;
  RETURN rows_affected > 0;
END;
$$;
REVOKE EXECUTE ON FUNCTION public.deduct_token(uuid, int) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.deduct_token(uuid, int) TO authenticated, service_role;

-- 4. Fungsi penambah token dan saldo hanya untuk server (service role)
DO $$
DECLARE
  f regprocedure;
BEGIN
  FOR f IN
    SELECT p.oid::regprocedure FROM pg_proc p
    WHERE p.pronamespace = 'public'::regnamespace
      AND p.proname IN ('add_tokens', 'transfer_tokens', 'add_advocate_earning')
  LOOP
    EXECUTE format('REVOKE EXECUTE ON FUNCTION %s FROM PUBLIC, anon, authenticated', f);
    EXECUTE format('GRANT EXECUTE ON FUNCTION %s TO service_role', f);
  END LOOP;
END;
$$;

COMMIT;
