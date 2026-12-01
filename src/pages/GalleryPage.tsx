import { Gallery } from '../components/Gallery.tsx';
import { PageHeader } from '../components/PageHeader.tsx';

export function GalleryPage() {
  return (
    <>
      <PageHeader
        kicker="Visual Showcase"
        title="Event Styling & Decor Gallery"
        description="Filter our illustrative celebration concepts across weddings, catering presentations, Mehndi nights, milestone birthdays, and corporate gatherings."
        currentLabel="Gallery"
      />
      <Gallery />
    </>
  );
}
