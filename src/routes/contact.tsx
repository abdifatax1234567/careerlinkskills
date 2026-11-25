import { createFileRoute, Link } from '@tanstack/react-router';
import { PageHeading } from '@/components/forms';
import { Button } from '@/components/ui/button';
import { pageHead } from '@/lib/career';

export const Route = createFileRoute('/contact')({
  head: () => pageHead('Contact & reports', 'Contact and reporting information for CareerLink professionals, mentors and employers.'),
  component: Contact,
});

function Contact() {
  return <><PageHeading eyebrow="CareerLink community" title="Contact & reports" description="A community built on trust and respect."/><section className="container-shell section-space"><div className="max-w-2xl"><h2 className="text-xl font-bold">Contact information</h2><p className="section-description">A public contact address has not yet been provided.</p><h2 className="text-xl font-bold mt-8">Reporting concerns</h2><p className="section-description">Report submission is not yet available. Do not include passwords or sensitive identity documents in public communications.</p><div className="flex flex-wrap gap-3 mt-6"><Button asChild><Link to="/dashboard">My workspace</Link></Button><Button variant="outline" asChild><Link to="/privacy">Privacy & data</Link></Button></div></div></section></>;
}