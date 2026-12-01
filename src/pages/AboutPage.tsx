import { About } from '../components/About.tsx';
import { PageHeader } from '../components/PageHeader.tsx';
import { Testimonials } from '../components/Testimonials.tsx';
import { WhyChooseUs } from '../components/WhyChooseUs.tsx';

export function AboutPage() {
  return (
    <>
      <PageHeader
        kicker="Our Story"
        title="Creating Moments That Last Forever"
        description="Learn how PLANIT Caterers, Decorators & Event Solution brings together stage styling, catering hospitality, and coordinated planning in North Karachi."
        currentLabel="About Us"
      />
      <About />
      <WhyChooseUs />
      <Testimonials />
    </>
  );
}
