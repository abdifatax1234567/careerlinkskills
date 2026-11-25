ALTER TABLE public.organizations ADD COLUMN is_public boolean NOT NULL DEFAULT false;
ALTER TABLE public.mentors ADD COLUMN is_public boolean NOT NULL DEFAULT false;
COMMENT ON COLUMN public.organizations.is_public IS 'Explicit opt-in to public directory visibility; new records remain private until published.';
COMMENT ON COLUMN public.mentors.is_public IS 'Explicit opt-in to public directory visibility; new records remain private until published.';
UPDATE public.organizations SET is_public = true WHERE is_sample;
UPDATE public.mentors SET is_public = true WHERE is_sample;
ALTER POLICY org_read ON public.organizations USING (is_public = true);
ALTER POLICY mentors_read ON public.mentors USING (is_public = true);