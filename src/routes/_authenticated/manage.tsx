import { createFileRoute } from '@tanstack/react-router';
import { Management } from '@/components/management';
import { pageHead } from '@/lib/career';
export const Route=createFileRoute('/_authenticated/manage')({head:()=>pageHead('Manage your network','Manage organizations, mentorship, opportunities and reports.'),component:Management});