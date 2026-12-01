import type { EventType, ServiceOption } from '../lib/validations.ts';

export const BUSINESS_INFO = {
  brandShort: 'PLANIT',
  fullName: 'PLANIT Caterers, Decorators & Event Solution',
  phoneDisplay: '0345 2098427',
  phoneInternational: '+92 345 2098427',
  phoneHref: 'tel:+923452098427',
  whatsappNumber: '923452098427',
  whatsappDefaultMessage:
    'Hello PLANIT! I am interested in your event planning and decoration services. I would like to discuss my event requirements.',
  address:
    'Shop No. A-4, Ngan Chowrangi, Iqbal Plaza, Phase 1, Nagan Chowrangi Flyover, Sector 11-C/1, North Karachi, Karachi, Pakistan.',
  mapsUrl:
    'https://www.google.com/maps/place/PLANIT+CATERERS+DECORATORS+%26+EVENT+SOLUTION/',
};

export interface ServiceItem {
  number: string;
  id: string;
  title: string;
  subtitle: string;
  description: string;
  offerings: string[];
  image: string;
  imageAlt: string;
  preselectService: ServiceOption;
  preselectEventType: EventType;
}

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    id: 'wedding-decorations',
    title: 'Wedding Decorations',
    subtitle: 'Bespoke Stages & Floral Architecture',
    description:
      'Tailored bridal stages, reception centerpieces, and complete wedding venue transformations designed around your theme and palette.',
    offerings: [
      'Luxury wedding stages',
      'Fresh & silk floral arrangements',
      'Bridal stage setups',
      'Reception decorations',
      'Complete wedding themes',
    ],
    image: '/src/assets/images/hero_wedding_stage_1796116232130.jpg',
    imageAlt: 'Luxury wedding stage decoration with emerald drapes, champagne arches, and white floral garlands',
    preselectService: 'Decoration',
    preselectEventType: 'Wedding',
  },
  {
    number: '02',
    id: 'catering-services',
    title: 'Catering Services',
    subtitle: 'Culinary Presentation & Curated Menus',
    description:
      'Refined buffet setups, attentive hospitality, and customized culinary menus crafted for weddings, private dinners, and corporate gatherings.',
    offerings: [
      'Wedding catering',
      'Corporate catering',
      'Buffet arrangements',
      'Refined food presentation',
      'Customized menus',
    ],
    image: '/src/assets/images/service_catering_feast_1796116233480.jpg',
    imageAlt: 'Luxury catering buffet presentation featuring brushed brass chafing dishes and gourmet platters',
    preselectService: 'Catering',
    preselectEventType: 'Catering',
  },
  {
    number: '03',
    id: 'birthday-events',
    title: 'Birthday Events',
    subtitle: 'Private Milestones & Themed Styling',
    description:
      'Personalized birthday stage backdrops, sculpted balloon and floral installations, and custom dining lounges for intimate or grand celebrations.',
    offerings: [
      'Birthday stage decoration',
      'Balloon & floral arrangements',
      'Themed celebrations',
      'Customized event setups',
    ],
    image: '/src/assets/images/service_birthday_celebration_1796116235011.jpg',
    imageAlt: 'Private milestone birthday setup with sculptural ivory arch, white florals, and warm garden lighting',
    preselectService: 'Decoration',
    preselectEventType: 'Birthday',
  },
  {
    number: '04',
    id: 'corporate-events',
    title: 'Corporate Events',
    subtitle: 'Executive Gatherings & Formal Dinners',
    description:
      'Structured stage styling, clean architectural lighting, and executive catering arrangements tailored for conferences, launches, and gala dinners.',
    offerings: [
      'Corporate gatherings',
      'Business event arrangements',
      'Professional event decoration',
      'Catering arrangements',
    ],
    image: '/src/assets/images/service_corporate_gala_1796116235623.jpg',
    imageAlt: 'Executive corporate gala hall with deep green panels, warm stage lighting, and tailored banquet seating',
    preselectService: 'Complete Event Management',
    preselectEventType: 'Corporate Event',
  },
  {
    number: '05',
    id: 'engagement-mehndi',
    title: 'Engagement & Mehndi Events',
    subtitle: 'Festive Heritage & Contemporary Styling',
    description:
      'Vibrant Mehndi stages, marigold canopies, warm lantern illumination, and refined engagement setups blending tradition with modern elegance.',
    offerings: [
      'Mehndi stage setups',
      'Engagement decorations',
      'Traditional and modern themes',
      'Floral and lighting arrangements',
    ],
    image: '/src/assets/images/service_mehndi_celebration_1796116234559.jpg',
    imageAlt: 'Festive Pakistani Mehndi courtyard setup with emerald canopy, marigold garlands, and brass lanterns',
    preselectService: 'Stage Setup',
    preselectEventType: 'Mehndi',
  },
  {
    number: '06',
    id: 'complete-solutions',
    title: 'Complete Event Solutions',
    subtitle: 'End-to-End Planning & Execution',
    description:
      'Unified coordination from initial spatial concept to catering logistics, venue styling, and seamless on-site management.',
    offerings: [
      'Event planning',
      'Venue decoration',
      'Catering coordination',
      'Event styling',
      'Customized arrangements',
    ],
    image: '/src/assets/images/about_atelier_decor_1796116232333.jpg',
    imageAlt: 'Candlelit banquet table styling with ivory linens, gold cutlery, and white floral centerpieces',
    preselectService: 'Complete Event Management',
    preselectEventType: 'Reception',
  },
];

export type GalleryCategory =
  | 'All'
  | 'Weddings'
  | 'Decorations'
  | 'Catering'
  | 'Birthdays'
  | 'Corporate Events'
  | 'Mehndi & Engagement';

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Weddings',
  'Decorations',
  'Catering',
  'Birthdays',
  'Corporate Events',
  'Mehndi & Engagement',
];

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  secondaryTag: string;
  caption: string;
  image: string;
  aspect: 'tall' | 'wide' | 'standard';
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-wedding-stage',
    title: 'Emerald & Champagne Reception Stage',
    category: 'Weddings',
    secondaryTag: 'Illustrative Concept · Stage Design',
    caption: 'Velvet drapery paired with brushed champagne arches, crystal chandeliers, and cascading white orchids.',
    image: '/src/assets/images/hero_wedding_stage_1796116232130.jpg',
    aspect: 'wide',
  },
  {
    id: 'gal-table-decor',
    title: 'Candlelit Banquet Tablescape',
    category: 'Decorations',
    secondaryTag: 'Illustrative Concept · Table Styling',
    caption: 'Crisp ivory linens, matte gold flatware, crystal stemware, and garden rose centerpieces.',
    image: '/src/assets/images/about_atelier_decor_1796116232333.jpg',
    aspect: 'tall',
  },
  {
    id: 'gal-catering-buffet',
    title: 'Signature Brass Buffet Display',
    category: 'Catering',
    secondaryTag: 'Illustrative Concept · Culinary Setup',
    caption: 'Curated chafing presentation on dark marble counters for formal wedding and corporate dining.',
    image: '/src/assets/images/service_catering_feast_1796116233480.jpg',
    aspect: 'standard',
  },
  {
    id: 'gal-mehndi-courtyard',
    title: 'Marigold & Lantern Mehndi Pavilion',
    category: 'Mehndi & Engagement',
    secondaryTag: 'Illustrative Concept · Traditional Decor',
    caption: 'Emerald silk canopy layered with fresh marigold garlands, warm brass lanterns, and lounge seating.',
    image: '/src/assets/images/service_mehndi_celebration_1796116234559.jpg',
    aspect: 'standard',
  },
  {
    id: 'gal-corporate-gala',
    title: 'Executive Awards & Gala Dinner',
    category: 'Corporate Events',
    secondaryTag: 'Illustrative Concept · Corporate Styling',
    caption: 'Tailored banquet seating and crisp architectural lighting for formal business gatherings.',
    image: '/src/assets/images/service_corporate_gala_1796116235623.jpg',
    aspect: 'standard',
  },
  {
    id: 'gal-birthday-lounge',
    title: 'Ivory Arch Milestone Celebration',
    category: 'Birthdays',
    secondaryTag: 'Illustrative Concept · Private Lounge',
    caption: 'Sculpted travertine cake plinth, sage floral installation, and intimate twilight seating.',
    image: '/src/assets/images/service_birthday_celebration_1796116235011.jpg',
    aspect: 'standard',
  },
];

export const VALUE_PROPOSITIONS = [
  {
    number: '01',
    title: 'Personalized Event Planning',
    description:
      'Every celebration begins with an unhurried consultation to align venue scale, guest flow, and personal preferences.',
  },
  {
    number: '02',
    title: 'Creative Decoration Concepts',
    description:
      'Thoughtfully proportioned stages, floral compositions, and ambient lighting crafted specifically for your space.',
  },
  {
    number: '03',
    title: 'Quality Catering Arrangements',
    description:
      'Coordinated dining stations, hygienic service standards, and appetizing presentation across every course.',
  },
  {
    number: '04',
    title: 'Attention to Every Detail',
    description:
      'From table linens and seating geometry to timely lighting cues, nothing is left to last-minute improvisation.',
  },
  {
    number: '05',
    title: 'Customized Event Experiences',
    description:
      'Flexible packages across weddings, Mehndi nights, corporate galas, and private family gatherings.',
  },
  {
    number: '06',
    title: 'Professional Coordination',
    description:
      'Dedicated on-site supervision so hosts and families can remain present with their guests throughout the event.',
  },
];

export interface EventExperience {
  category: string;
  title: string;
  description: string;
  image: string;
  eventType: EventType;
}

export const FEATURED_EXPERIENCES: EventExperience[] = [
  {
    category: 'Wedding Celebrations',
    title: 'Nikkah & Baraat Ceremonies',
    description:
      'Architectural stage backdrops, floral walkways, and coordinated hospitality for timeless wedding ceremonies.',
    image: '/src/assets/images/hero_wedding_stage_1796116232130.jpg',
    eventType: 'Wedding',
  },
  {
    category: 'Grand Receptions',
    title: 'Walima & Evening Banquets',
    description:
      'Refined candlelit dining layouts, ivory-and-gold tablescapes, and seamless multi-course buffet service.',
    image: '/src/assets/images/about_atelier_decor_1796116232333.jpg',
    eventType: 'Reception',
  },
  {
    category: 'Mehndi Nights',
    title: 'Festive Courtyard Gatherings',
    description:
      'Vibrant marigold and jasmine garlands, traditional bolster lounges, and warm lantern-lit ambiances.',
    image: '/src/assets/images/service_mehndi_celebration_1796116234559.jpg',
    eventType: 'Mehndi',
  },
  {
    category: 'Birthday Celebrations',
    title: 'Private Milestone Gatherings',
    description:
      'Sculptural arches, tailored dessert displays, and warm garden lounge styling for memorable family evenings.',
    image: '/src/assets/images/service_birthday_celebration_1796116235011.jpg',
    eventType: 'Birthday',
  },
  {
    category: 'Corporate Gatherings',
    title: 'Annual Dinners & Conferences',
    description:
      'Clean stage framing, structured banquet seating, and executive catering arranged with punctual precision.',
    image: '/src/assets/images/service_corporate_gala_1796116235623.jpg',
    eventType: 'Corporate Event',
  },
];
