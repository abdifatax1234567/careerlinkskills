import { createFileRoute } from '@tanstack/react-router';
import { ProfileEditor } from '@/components/profile-editor';
import { pageHead } from '@/lib/career';
export const Route=createFileRoute('/_authenticated/profile')({head:()=>pageHead('Professional profile','Build your professional profile and securely manage your CV.'),component:ProfileEditor});