import type { Database } from '@/integrations/supabase/types';

export type Profile = Database['public']['Tables']['profiles']['Row'];
export type Mentor = Database['public']['Tables']['mentors']['Row'];
export type Organization = Database['public']['Tables']['organizations']['Row'];
export type Opportunity = Database['public']['Tables']['opportunities']['Row'] & { organizations: Organization | null };
export type AccountRole = Database['public']['Enums']['app_role'];
export const opportunityTypes = ['Internship', 'Fellowship', 'Returnship', 'Entry-level job', 'Skills development'] as const;
export function skillMatch(userSkills: string[], required: string[]) {
  const normalized = new Set(userSkills.map(s => s.trim().toLowerCase()));
  const unique = [...new Set(required.map(s => s.trim()).filter(Boolean))];
  const matching = unique.filter(s => normalized.has(s.toLowerCase()));
  return { percentage: unique.length ? Math.round(matching.length / unique.length * 100) : 0, matching };
}
export function splitSkills(value: string) { return [...new Set(value.split(',').map(s => s.trim()).filter(Boolean))]; }
export function initials(name: string) { return name.split(' ').filter(Boolean).map(n => n[0]).slice(0,2).join(''); }
export function errorMessage(error: unknown) { return error instanceof Error ? error.message : typeof error === 'object' && error !== null && 'message' in error ? String(error.message) : 'Something went wrong. Please try again.'; }
export function pageHead(title: string, description: string) {
  return { meta: [{ title: `${title} | CareerLink` }, { name: 'description', content: description }, { property: 'og:title', content: `${title} | CareerLink` }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] };
}