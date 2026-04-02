-- Supabase Schema for Contact Inquiries
-- Table to store user information and purchase interests

-- 1. Create the 'contact_inquiries' table
CREATE TABLE IF NOT EXISTS public.contact_inquiries (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    full_name TEXT NOT NULL,
    email TEXT NOT NULL,
    interest TEXT,
    budget TEXT,
    message TEXT
);

-- 2. Performance: Add an index on email for easier searching
CREATE INDEX IF NOT EXISTS idx_contact_inquiries_email ON public.contact_inquiries (email);

-- 3. Security: Enable Row Level Security (RLS)
ALTER TABLE public.contact_inquiries ENABLE ROW LEVEL SECURITY;

-- 4. Policy: Allow anybody (anonymously) to insert data from the contact form
-- This is necessary for a public-facing contact page
CREATE POLICY "Allow public insert" 
ON public.contact_inquiries 
FOR INSERT 
WITH CHECK (true);

-- 5. Policy: Allow service role or authenticated admins to read/manage entries
-- Replace 'authenticated' with your admin role if applicable
CREATE POLICY "Allow authenticated read" 
ON public.contact_inquiries 
FOR SELECT 
USING (auth.role() = 'authenticated');

-- Instructions:
-- Copy and paste this code into the 'SQL Editor' in your Supabase Dashboard.
-- Click 'Run' to execute and create the table and policies.
