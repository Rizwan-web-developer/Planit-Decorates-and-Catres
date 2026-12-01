import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight, Expand, MessageCircle, X } from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryCategory,
  type GalleryItem,
} from '../data/planitData.ts';
import { buildWhatsAppUrl } from '../lib/validations.ts';
import { ResilientImage } from './ResilientImage.tsx';

interface GalleryProps {
  previewLimit?: number;
}

export function Gallery({ previewLimit }: GalleryProps) {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const baseItems =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const filteredItems = previewLimit ? baseItems.slice(0, previewLimit) : baseItems;

  const currentIndex = lightboxItem
    ? filteredItems.findIndex((i) => i.id === lightboxItem.id)
    : -1;

  const showPrev = () => {
    if (filteredItems.length === 0 || currentIndex === -1) return;
    const prevIdx = (currentIndex - 1 + filteredItems.length) % filteredItems.length;
    setLightboxItem(filteredItems[prevIdx]);
  };

  const showNext = () => {
    if (filteredItems.length === 0 || currentIndex === -1) return;
    const nextIdx = (currentIndex + 1) % filteredItems.length;
    setLightboxItem(filteredItems[nextIdx]);
  };

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxItem(null);
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const galleryWhatsapp = buildWhatsAppUrl(
    'Hello PLANIT! I viewed your event styling gallery and would like to discuss a custom setup for my upcoming event.'
  );

  return (
    <section id="gallery" className="py-20 md:py-28 bg-[#FAF8F4] border-b border-[#0E2B21]/10">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-[#B68D40] font-semibold mb-3">
              Featured Gallery
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] leading-[1.12] font-semibold text-[#0E2B21]">
              Visual Concepts &amp; Event Styling
            </h2>
            <p className="text-sm text-[#52605A] mt-3 max-w-xl">
              Illustrative styling showcases reflecting the stage, floral, and catering aesthetics
              PLANIT crafts for celebrations across Karachi.
            </p>
          </div>

          <a
            href={galleryWhatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#0E2B21]/20 text-sm font-medium text-[#0E2B21] hover:border-[#B68D40] hover:text-[#B68D40] transition-colors whitespace-nowrap self-start lg:self-auto"
          >
            <MessageCircle className="w-4 h-4 text-[#B68D40]" />
            <span>Inquire About a Style</span>
          </a>
        </div>

        {/* Category Filter Tabs */}
        {!previewLimit && (
          <div
            role="tablist"
            aria-label="Gallery category filter"
            className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 border-b border-[#0E2B21]/10"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0E2B21] text-[#FAF8F4]'
                      : 'bg-white text-[#52605A] border border-[#0E2B21]/10 hover:text-[#0E2B21] hover:border-[#0E2B21]/30'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        )}

        {/* Editorial Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <motion.figure
              layout
              key={item.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className={`group relative bg-white border border-[#0E2B21]/10 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-shadow duration-300 ${
                item.aspect === 'wide' && activeCategory === 'All' && !previewLimit
                  ? 'md:col-span-2'
                  : ''
              }`}
            >
              <button
                type="button"
                onClick={() => setLightboxItem(item)}
                aria-label={`Open ${item.title} in full-screen lightbox`}
                className="block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B68D40]"
              >
                <div
                  className={`relative overflow-hidden bg-[#0E2B21] ${
                    item.aspect === 'wide' && activeCategory === 'All' && !previewLimit
                      ? 'aspect-[16/9] md:aspect-[21/10]'
                      : 'aspect-[4/3]'
                  }`}
                >
                  <ResilientImage
                    src={item.image}
                    alt={item.title}
                    fallbackTitle={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#091D16]/75 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
                  <div className="absolute top-4 right-4 w-9 h-9 rounded-lg bg-[#FAF8F4]/90 text-[#0E2B21] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <Expand className="w-4 h-4" />
                  </div>
                </div>

                <figcaption className="p-5 sm:p-6">
                  <div className="flex items-center gap-2 text-xs text-[#52605A] mb-1.5">
                    <span className="font-medium text-[#B68D40]">{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.secondaryTag}</span>
                  </div>
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#0E2B21]">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#52605A] mt-1.5 line-clamp-2">
                    {item.caption}
                  </p>
                </figcaption>
              </button>
            </motion.figure>
          ))}
        </motion.div>

        {previewLimit && (
          <div className="mt-12 text-center">
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-lg bg-[#0E2B21] text-[#FAF8F4] text-sm font-medium hover:bg-[#183E30] transition-colors"
            >
              <span>Open Full Gallery</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>

      {/* Full-Screen Lightbox */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={lightboxItem.title}
            className="fixed inset-0 z-50 bg-[#071611]/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
            onClick={() => setLightboxItem(null)}
          >
            <div
              className="relative max-w-5xl w-full bg-[#0E2B21] border border-[#FAF8F4]/15 rounded-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close lightbox"
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-lg bg-[#0E2B21]/85 text-[#FAF8F4] border border-[#FAF8F4]/20 flex items-center justify-center hover:bg-[#C5A059] hover:text-[#0E2B21] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative aspect-[16/10] bg-[#071611]">
                <ResilientImage
                  src={lightboxItem.image}
                  alt={lightboxItem.title}
                  fallbackTitle={lightboxItem.title}
                  className="w-full h-full object-contain"
                />

                {filteredItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={showPrev}
                      aria-label="Previous gallery image"
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-lg bg-[#0E2B21]/85 text-[#FAF8F4] border border-[#FAF8F4]/20 flex items-center justify-center hover:bg-[#C5A059] hover:text-[#0E2B21] transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="Next gallery image"
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-lg bg-[#0E2B21]/85 text-[#FAF8F4] border border-[#FAF8F4]/20 flex items-center justify-center hover:bg-[#C5A059] hover:text-[#0E2B21] transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[#FAF8F4] border-t border-[#FAF8F4]/12">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#D4B475] mb-1">
                    <span>{lightboxItem.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{lightboxItem.secondaryTag}</span>
                  </div>
                  <h3 className="font-serif text-2xl font-semibold">{lightboxItem.title}</h3>
                  <p className="text-sm text-[#FAF8F4]/78 mt-1">{lightboxItem.caption}</p>
                </div>

                <a
                  href={buildWhatsAppUrl(
                    `Hello PLANIT! I would like to inquire about a setup similar to "${lightboxItem.title}" (${lightboxItem.category}).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#C5A059] text-[#0E2B21] text-sm font-semibold whitespace-nowrap shrink-0 hover:bg-[#D4B475] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Ask on WhatsApp</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
