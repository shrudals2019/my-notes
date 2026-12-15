import { createClient } from '@supabase/supabase-js';

// .env 에서 읽음 (GitHub에는 올리지 않음, Vercel에는 Environment Variables로 등록)
const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(url, key);
