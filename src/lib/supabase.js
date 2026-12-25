import {createClient} from '@supabase/supabase-js';
const raw = import.meta.env?.VITE_SUPABASE_URL;
const key = import.meta.env?.VITE_SUPABASE_ANON_KEY;
const url = raw ? new URL(raw.trim()).origin : null;
export const supabase = url && key ? createClient(url, key) : null;
