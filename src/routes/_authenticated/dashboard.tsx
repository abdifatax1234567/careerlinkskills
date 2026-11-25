import { createFileRoute } from '@tanstack/react-router';
import { Dashboard } from '@/components/dashboard';
import { pageHead } from '@/lib/career';
export const Route=createFileRoute('/_authenticated/dashboard')({head:()=>pageHead('Your dashboard','Manage your CareerLink profile, applications, mentorship and opportunities.'),component:Dashboard});