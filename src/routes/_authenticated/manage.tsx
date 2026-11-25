import { createFileRoute } from '@tanstack/react-router';
import { Dashboard } from '@/components/dashboard';
import { pageHead } from '@/lib/career';
export const Route=createFileRoute('/_authenticated/manage')({head:()=>pageHead('Manage your network','Review your CareerLink applications, mentorship connections and saved opportunities.'),component:Dashboard});