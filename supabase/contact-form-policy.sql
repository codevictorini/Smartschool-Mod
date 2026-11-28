-- Allows public visitors to submit contact messages without reading any messages.
-- Run this once in the Supabase SQL Editor for the Smartschool Mod project.

ALTER TABLE public.contact_berichten ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON TABLE public.contact_berichten TO anon;

DROP POLICY IF EXISTS "Public can submit contact messages"
  ON public.contact_berichten;

DROP POLICY IF EXISTS "Iedereen mag een bericht insturen"
  ON public.contact_berichten;

CREATE POLICY "Public can submit contact messages"
  ON public.contact_berichten
  FOR INSERT
  TO anon
  WITH CHECK (
    char_length(btrim(naam)) BETWEEN 1 AND 80
    AND char_length(btrim(bericht)) BETWEEN 1 AND 3000
  );
