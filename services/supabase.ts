
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://hrplycehwhtmivelggqu.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_7OOEIf9eqAaRkOdTQaTvmw_s703Z9R3';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
