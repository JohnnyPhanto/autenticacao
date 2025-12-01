import { createClient } from '@supabase/supabase-js';

// TODO: PREENCHER com dados do projeto
export const SUPABASE_URL = 'https://awwcahisrxzvkhjnoatp.supabase.co';
export const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImF3d2NhaGlzcnh6dmtoam5vYXRwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIxODI4MTQsImV4cCI6MjA3Nzc1ODgxNH0.dTocU7XcjI0aGEwzljbQn7fQq2QUQUDmHePmrcN9QM0';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
