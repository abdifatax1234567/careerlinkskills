import { createFileRoute, Link } from '@tanstack/react-router';
import { PageHeading } from '@/components/forms';
import { Button } from '@/components/ui/button';
import { pageHead } from '@/lib/career';

export const Route = createFileRoute('/about')({
  head: () => pageHead('About CareerLink', 'Local experience and professional networks for skilled refugees and displaced professionals in Kenya.'),
  component: About,
});

function About() {
  return <><PageHeading eyebrow="Unlocking displaced talent" title="Talent belongs everywhere." description="CareerLink connects skilled refugees and displaced professionals in Kenya with pathways to local experience."/><section className="container-shell section-space"><div className="max-w-3xl"><h2 className="section-heading">A career without borders</h2><p className="section-description">Displacement should not erase experience. CareerLink brings professionals, mentors, and employers together around skills, qualifications, and the potential to contribute.</p><p className="section-description">Our focus is local experience and professional networks: internships, fellowships, returnships, entry-level jobs, skills development, and mentorship.</p><h2 className="text-xl font-bold mt-8">Shared goals</h2><p className="section-description">Decent work and economic growth (SDG 8), reduced inequalities (SDG 10), and partnerships for the goals (SDG 17).</p><p className="section-description">Listings marked as samples are fictional demonstrations, not real vacancies or mentor endorsements.</p><div className="flex flex-wrap gap-3 mt-7"><Button asChild><Link to="/opportunities">Find opportunities</Link></Button><Button variant="outline" asChild><Link to="/mentors">Find a mentor</Link></Button></div></div></section></>;
}