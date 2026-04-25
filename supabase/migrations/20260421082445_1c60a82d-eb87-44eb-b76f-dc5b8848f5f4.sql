-- Contact messages table
CREATE TABLE public.contact_messages (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  company TEXT,
  subject TEXT,
  message TEXT NOT NULL,
  source TEXT NOT NULL DEFAULT 'contact-form',
  user_agent TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

-- No public read access. Inserts happen via service-role server route.
-- Owner (you) can view through Cloud dashboard / SQL editor.
CREATE POLICY "No public read"
ON public.contact_messages
FOR SELECT
USING (false);

CREATE INDEX idx_contact_messages_created_at ON public.contact_messages(created_at DESC);