CREATE TABLE public.noc_presentations (id text PRIMARY KEY DEFAULT 'wallboard', settings jsonb NOT NULL DEFAULT '{}'::jsonb, updated_at timestamptz NOT NULL DEFAULT now(), CONSTRAINT noc_presentation_singleton CHECK (id = 'wallboard'));
GRANT SELECT ON public.noc_presentations TO anon, authenticated;
GRANT ALL ON public.noc_presentations TO service_role;
ALTER TABLE public.noc_presentations ENABLE ROW LEVEL SECURITY;
CREATE POLICY noc_presentation_read ON public.noc_presentations FOR SELECT TO anon, authenticated USING (id = 'wallboard');
INSERT INTO public.noc_presentations(id) VALUES ('wallboard');
ALTER PUBLICATION supabase_realtime ADD TABLE public.noc_presentations;