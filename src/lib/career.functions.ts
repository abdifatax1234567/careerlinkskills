import { createServerFn } from '@tanstack/react-start';
import { createClient } from '@supabase/supabase-js';
import type { Database } from '@/integrations/supabase/types';

export const getDirectory = createServerFn({ method: 'GET' }).handler(async () => {
  const key = process.env['SUPABASE_PUBLISHABLE_KEY'];
  const url = process.env['SUPABASE_URL'];
  if (!key || !url) throw new Error('CareerLink is temporarily unavailable. Please try again.');
  const client = createClient<Database>(url, key, { auth: { persistSession: false, autoRefreshToken: false }, global: { fetch: (input, init) => { const h = new Headers(init?.headers); if (key.startsWith('sb_') && h.get('Authorization') === `Bearer ${key}`) h.delete('Authorization'); h.set('apikey', key); return fetch(input, { ...init, headers: h }); } } });
  const [opportunities, mentors] = await Promise.all([client.from('opportunities').select('*, organizations(*)').eq('status','published').order('created_at',{ascending:false}), client.from('mentors').select('*').order('name')]);
  if (opportunities.error) throw opportunities.error;
  if (mentors.error) throw mentors.error;
  return { opportunities: opportunities.data ?? [], mentors: mentors.data ?? [] };
});