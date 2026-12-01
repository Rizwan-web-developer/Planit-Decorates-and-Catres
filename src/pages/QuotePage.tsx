import { useLocation } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader.tsx';
import { QuoteForm } from '../components/QuoteForm.tsx';
import type { EventType, ServiceOption } from '../lib/validations.ts';

interface QuoteLocationState {
  preselectedEventType?: EventType;
  preselectedService?: ServiceOption;
}

export function QuotePage() {
  const location = useLocation();
  const state = (location.state as QuoteLocationState | null) || null;

  return (
    <>
      <PageHeader
        kicker="Request a Quote"
        title="Plan Your Celebration With PLANIT"
        description="Complete the consultation form below with your event date, venue, and preferred services. Our team will reach out promptly to finalize arrangements."
        currentLabel="Request a Quote"
      />
      <QuoteForm
        preselectedEventType={state?.preselectedEventType || null}
        preselectedService={state?.preselectedService || null}
        preselectNonce={state ? 1 : 0}
      />
    </>
  );
}
