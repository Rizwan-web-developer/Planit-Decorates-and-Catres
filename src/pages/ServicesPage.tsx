import { PageHeader } from '../components/PageHeader.tsx';
import { Services } from '../components/Services.tsx';
import { WhyChooseUs } from '../components/WhyChooseUs.tsx';

export function ServicesPage() {
  return (
    <>
      <PageHeader
        kicker="Capabilities"
        title="Event Planning, Catering & Decoration Services"
        description="Explore our full suite of wedding stages, curated catering setups, Mehndi pavilions, birthday themes, and corporate event arrangements."
        currentLabel="Services"
      />
      <Services />
      <WhyChooseUs />
    </>
  );
}
