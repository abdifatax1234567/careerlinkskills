// Live database tests are opt-in and create only temporary, isolated fixtures.
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type { Database } from '@/integrations/supabase/types';

const live = process.env['RUN_DIRECTORY_SECURITY_TESTS'] === '1';

describe.skipIf(!live)('Directory public visibility', () => {
  let privileged: SupabaseClient<Database>;
  let visitor: SupabaseClient<Database>;
  let owner: SupabaseClient<Database>;
  let unrelated: SupabaseClient<Database>;
  let administrator: SupabaseClient<Database>;
  let ownerId = '';
  const users: string[] = [];
  const fixtures: { table: 'organizations' | 'mentors'; id: string }[] = [];

  function client(key: string) {
    const url = process.env['SUPABASE_URL'];
    if (!url) throw new Error('Live directory tests need the database endpoint.');
    return createClient<Database>(url, key, {
      auth: { persistSession: false, autoRefreshToken: false },
      global: { fetch: (input, init) => {
        const headers = new Headers(init?.headers);
        if (key.startsWith('sb_') && headers.get('Authorization') === `Bearer ${key}`) headers.delete('Authorization');
        headers.set('apikey', key);
        return fetch(input, { ...init, headers });
      } },
    });
  }

  beforeAll(async () => {
    const serviceKey = process.env['SUPABASE_SERVICE_ROLE_KEY'];
    const publicKey = process.env['SUPABASE_PUBLISHABLE_KEY'];
    if (!serviceKey || !publicKey) throw new Error('Live directory tests need both database credentials.');
    privileged = client(serviceKey);
    visitor = client(publicKey);
    const signedIn: SupabaseClient<Database>[] = [];
    for (const kind of ['owner', 'unrelated', 'administrator']) {
      const email = `directory-test-${kind}-${crypto.randomUUID()}@example.com`;
      const password = `${crypto.randomUUID()}Aa9!`;
      const created = await privileged.auth.admin.createUser({ email, password, email_confirm: true });
      if (created.error || !created.data.user) throw new Error('Could not create isolated test account.');
      users.push(created.data.user.id);
      if (kind === 'owner') ownerId = created.data.user.id;
      if (kind === 'administrator') {
        const role = await privileged.from('user_roles').update({ role: 'admin' }).eq('user_id', created.data.user.id);
        if (role.error) throw new Error('Could not assign isolated administrator test role.');
      }
      const account = client(publicKey);
      const login = await account.auth.signInWithPassword({ email, password });
      if (login.error) throw new Error('Could not sign in isolated test account.');
      signedIn.push(account);
    }
    const [a, b, c] = signedIn;
    if (!a || !b || !c) throw new Error('Missing isolated test account.');
    owner = a; unrelated = b; administrator = c;
  }, 60000);

  afterAll(async () => {
    for (const fixture of fixtures) {
      const result = await privileged.from(fixture.table).delete().eq('id', fixture.id);
      if (result.error) throw new Error('Could not clean up directory test fixture.');
    }
    for (const id of users) {
      const result = await privileged.auth.admin.deleteUser(id);
      if (result.error) throw new Error('Could not clean up isolated test account.');
    }
  }, 60000);

  it.each(['organizations', 'mentors'] as const)('%s requires public opt-in while retaining owner and administrator reads', async (table) => {
    const id = crypto.randomUUID();
    fixtures.push({ table, id });
    const inserted = table === 'organizations'
      ? await privileged.from(table).insert({ id, owner_id: ownerId, name: 'Temporary security test' })
      : await privileged.from(table).insert({ id, user_id: ownerId, name: 'Temporary security test' });
    expect(inserted.error).toBeNull();
    const stored = await privileged.from(table).select('id,is_public').eq('id', id).single();
    expect(stored.error).toBeNull();
    expect(stored.data?.is_public).toBe(false);
    for (const denied of [visitor, unrelated]) {
      const result = await denied.from(table).select('id').eq('id', id);
      expect(result.error).toBeNull();
      expect(result.data).toEqual([]);
    }
    for (const allowed of [owner, administrator]) {
      const result = await allowed.from(table).select('id').eq('id', id);
      expect(result.error).toBeNull();
      expect(result.data).toEqual([{ id }]);
    }
    const published = await privileged.from(table).update({ is_public: true }).eq('id', id);
    expect(published.error).toBeNull();
    for (const allowed of [visitor, unrelated]) {
      const result = await allowed.from(table).select('id').eq('id', id);
      expect(result.error).toBeNull();
      expect(result.data).toEqual([{ id }]);
    }
  }, 30000);
});