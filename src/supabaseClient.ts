import { createClient } from '@supabase/supabase-js';

// You must set these as environment variables or replace with your actual values
const supabaseUrl = process.env.SUPABASE_URL || '';
const supabaseKey = process.env.SUPABASE_SERVICE_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseKey);
