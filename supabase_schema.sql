-- Supabase SQL Schema for Prompt Share

-- 1. Create the prompts table
CREATE TABLE prompts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  body TEXT NOT NULL,
  category TEXT,
  author_id UUID REFERENCES auth.users(id)
);

-- 2. Enable Row Level Security (Optional: allowing public read for now)
ALTER TABLE prompts ENABLE ROW LEVEL SECURITY;

-- 3. Policy: Allow everyone to read prompts
CREATE POLICY "Allow public read-only access"
  ON prompts FOR SELECT
  USING (true);

-- 4. Policy: Allow authenticated users to insert prompts
CREATE POLICY "Allow authenticated users to insert"
  ON prompts FOR INSERT
  TO authenticated
  WITH CHECK (true);
