import { createFileRoute, Link } from '@tanstack/react-router';
import { PageHeading } from '@/components/forms';
import { Button } from '@/components/ui/button';
import { pageHead } from '@/lib/career';

export const Route = createFileRoute('/privacy')({
  head: () => pageHead('Privacy & data', 'Understand professional profile, application, mentorship and CV visibility on CareerLink.'),
  component: Privacy,
});

function Privacy() {
  return <><PageHeading eyebrow="Your information" title="Privacy & data" description="Know who can access the information you share."/><section className="container-shell section-space"><div className="max-w-3xl space-y-7"><section><h2 className="text-xl font-bold">Professional profiles</h2><p className="section-description">Your account stores the professional details you provide, including skills, qualifications, education, and work experience. You can edit these in your profile.</p></section><section><h2 className="text-xl font-bold">Applications and mentorship</h2><p className="section-description">Employers can read the professional profiles of people who apply to their opportunities. Mentors can read the profiles of people who request their guidance. Administrators can access profiles to manage the service.</p></section><section><h2 className="text-xl font-bold">CV documents</h2><p className="section-description">CVs are stored privately. You and employers whose opportunities you apply to can access your CV through temporary links.</p></section><section><h2 className="text-xl font-bold">Public listings</h2><p className="section-description">Published mentor and organization listings are publicly visible. New mentor and organization records are private by default. Sample listings are fictional and marked as samples.</p></section><Button variant="outline" asChild><Link to="/profile">Manage my profile</Link></Button></div></section></>;
}