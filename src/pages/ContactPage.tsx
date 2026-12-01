import { Contact } from '../components/Contact.tsx';
import { PageHeader } from '../components/PageHeader.tsx';

export function ContactPage() {
  return (
    <>
      <PageHeader
        kicker="Contact Us"
        title="Connect With Our North Karachi Studio"
        description="Call us directly, start a WhatsApp conversation, or visit PLANIT Caterers, Decorators & Event Solution at Iqbal Plaza, Sector 11-C/1."
        currentLabel="Contact"
      />
      <Contact />
    </>
  );
}
