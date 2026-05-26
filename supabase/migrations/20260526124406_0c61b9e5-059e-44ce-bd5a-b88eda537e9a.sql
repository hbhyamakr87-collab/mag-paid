
CREATE TABLE public.site_config (
  id INTEGER PRIMARY KEY DEFAULT 1,
  data JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT site_config_singleton CHECK (id = 1)
);

ALTER TABLE public.site_config ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can read site config"
  ON public.site_config FOR SELECT
  USING (true);

-- Writes only via server (service role bypasses RLS); no client write policy.

ALTER PUBLICATION supabase_realtime ADD TABLE public.site_config;
