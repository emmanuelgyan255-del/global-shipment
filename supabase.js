import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://uqfusxntsvxtannhxafo.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_oyAJYrUyWmGSaLhsu_ZRXw_bmoBdNK0';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
