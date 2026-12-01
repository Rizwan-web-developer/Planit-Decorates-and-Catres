import { Events } from '../components/Events.tsx';
import { PageHeader } from '../components/PageHeader.tsx';
import { Testimonials } from '../components/Testimonials.tsx';

export function EventsPage() {
  return (
    <>
      <PageHeader
        kicker="Celebration Formats"
        title="Our Events & Signature Experiences"
        description="Discover how PLANIT tailors lighting, floral design, and dining layouts across Nikkah ceremonies, grand receptions, Mehndi nights, birthdays, and corporate galas."
        currentLabel="Our Events"
      />
      <Events />
      <Testimonials />
    </>
  );
}
