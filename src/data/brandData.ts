export type PageRoute =
  | '/'
  | '/microcement-venetian-plaster'
  | '/epoxy-waterproofing-concrete'
  | '/our-work-contact';

export interface PageSEO {
  route: PageRoute;
  title: string;
  description: string;
}

export const BRAND = {
  name: 'CHAVARIN COATINGS',
  tagline: 'CHAVARIN COATINGS SERVING SAN DIEGO COUNTY.',
  instagramHandle: '@chavarin_coatings',
  instagramUrl: 'https://www.instagram.com/chavarin_coatings/',
  instagramStats: {
    posts: '89',
    followers: '466',
    following: '538',
  },
  serviceArea: 'San Diego County, California',
  originalProfileLogoPath: '/assets/images/chavarin-coatings/Original-Logo/chavarin_logo_150.jpg',
} as const;

export const PAGE_SEO: Record<PageRoute, PageSEO> = {
  '/': {
    route: '/',
    title: 'Chavarin Coatings — Luxury Architectural Surfaces | San Diego County',
    description:
      'Chavarin Coatings serves San Diego County with luxury microcement, Venetian plaster, epoxy floors, waterproofing, and concrete coatings.',
  },
  '/microcement-venetian-plaster': {
    route: '/microcement-venetian-plaster',
    title: 'Microcement & Venetian Plaster San Diego | Chavarin Coatings',
    description:
      'Explore seamless microcement interiors, wet-room surfaces, and hand-troweled Venetian plaster wall finishes by Chavarin Coatings in San Diego County.',
  },
  '/epoxy-waterproofing-concrete': {
    route: '/epoxy-waterproofing-concrete',
    title: 'Epoxy Floors, Waterproofing & Concrete Coatings | Chavarin Coatings',
    description:
      'Architectural epoxy flooring, exterior waterproofing, and custom concrete coatings for residential and commercial properties across San Diego County.',
  },
  '/our-work-contact': {
    route: '/our-work-contact',
    title: 'Our Work, About & Project Quote | Chavarin Coatings San Diego',
    description:
      'Explore architectural surface studies, connect with @chavarin_coatings on Instagram, and request a project quote for your San Diego County property.',
  },
};

export interface SurfaceStudy {
  id: string;
  title: string;
  discipline: 'Microcement' | 'Venetian Plaster' | 'Epoxy Floors' | 'Waterproofing' | 'Concrete Coatings';
  environment: 'Residential Interior' | 'Commercial & Gallery' | 'Exterior & Deck' | 'Artisan Installation';
  image: string;
  alt: string;
  caption: string;
  aspectClass: string;
  attribution: 'Conceptual Architectural Study';
}

export const SURFACE_STUDIES: SurfaceStudy[] = [
  {
    id: 'limestone-living',
    title: 'Seamless Warm Limestone Living Pavilion',
    discipline: 'Microcement',
    environment: 'Residential Interior',
    image: '/src/assets/images/hero_microcement_interior_1796991812124.jpg',
    alt: 'Conceptual architectural study of seamless warm limestone microcement floors and walls in a coastal San Diego living room',
    caption: 'Continuous mineral floor-to-wall plane capturing natural coastal daylight.',
    aspectClass: 'aspect-[16/9]',
    attribution: 'Conceptual Architectural Study',
  },
  {
    id: 'microcement-wetroom',
    title: 'Monolithic Wet-Room & Integrated Basin',
    discipline: 'Microcement',
    environment: 'Residential Interior',
    image: '/src/assets/images/microcement_bath_sanctuary_1796991813190.jpg',
    alt: 'Conceptual architectural study of a minimalist spa bathroom finished in seamless warm sand microcement',
    caption: 'Zero-grout microcement walls, shower enclosure, and sculptural vanity surfaces.',
    aspectClass: 'aspect-[4/3]',
    attribution: 'Conceptual Architectural Study',
  },
  {
    id: 'venetian-salon',
    title: 'Burnished Lime Venetian Feature Wall',
    discipline: 'Venetian Plaster',
    environment: 'Residential Interior',
    image: '/src/assets/images/venetian_plaster_salon_1796991813662.jpg',
    alt: 'Conceptual architectural study of a floor-to-ceiling hand-troweled Venetian plaster salon wall',
    caption: 'Multi-layered mineral sheen that shifts tone across afternoon coastal light.',
    aspectClass: 'aspect-[4/3]',
    attribution: 'Conceptual Architectural Study',
  },
  {
    id: 'metallic-epoxy-gallery',
    title: 'Mirror-Finish Charcoal & Champagne Epoxy',
    discipline: 'Epoxy Floors',
    environment: 'Commercial & Gallery',
    image: '/src/assets/images/metallic_epoxy_showroom_1796991815073.jpg',
    alt: 'Conceptual architectural study of a luxury showroom with reflective deep charcoal metallic epoxy flooring',
    caption: 'High-depth resinous floor engineered for collector garages and architectural spaces.',
    aspectClass: 'aspect-[16/9]',
    attribution: 'Conceptual Architectural Study',
  },
  {
    id: 'coastal-waterproof-deck',
    title: 'Coastal Terrace Waterproofing & Sealed Slab',
    discipline: 'Waterproofing',
    environment: 'Exterior & Deck',
    image: '/src/assets/images/waterproofing_terrace_concrete_1796991814233.jpg',
    alt: 'Conceptual architectural study of a coastal California terrace with waterproofed concrete deck finish',
    caption: 'Protective deck waterproofing and seamless concrete coating built for coastal air.',
    aspectClass: 'aspect-[4/3]',
    attribution: 'Conceptual Architectural Study',
  },
  {
    id: 'artisan-trowel',
    title: 'Hand-Troweled Mineral Craftsmanship',
    discipline: 'Concrete Coatings',
    environment: 'Artisan Installation',
    image: '/src/assets/images/artisan_trowel_craftsmanship_1796991815730.jpg',
    alt: 'Conceptual documentary photograph of a finishing artisan applying plaster with a steel trowel',
    caption: 'Deliberate steel-trowel compression building depth, movement, and tactile clarity.',
    aspectClass: 'aspect-[3/4]',
    attribution: 'Conceptual Architectural Study',
  },
];

export const CONFIRMED_SERVICES = [
  {
    number: '01',
    name: 'Microcement',
    summary:
      'Ultra-thin seamless mineral overlays engineered for continuous floors, architectural walls, wet-rooms, and minimalist living spaces.',
    route: '/microcement-venetian-plaster' as PageRoute,
    anchor: 'microcement',
  },
  {
    number: '02',
    name: 'Venetian Plaster',
    summary:
      'Hand-troweled lime and mineral plaster finishes delivering organic depth, luminous movement, and refined tactile walls.',
    route: '/microcement-venetian-plaster' as PageRoute,
    anchor: 'venetian-plaster',
  },
  {
    number: '03',
    name: 'Epoxy Floors',
    summary:
      'Seamless, chemical-resistant resinous and metallic flooring systems tailored for luxury residential garages and commercial interiors.',
    route: '/epoxy-waterproofing-concrete' as PageRoute,
    anchor: 'epoxy-floors',
  },
  {
    number: '04',
    name: 'Waterproofing',
    summary:
      'Protective moisture-barrier applications for coastal terraces, decks, balconies, and architectural concrete substrates.',
    route: '/epoxy-waterproofing-concrete' as PageRoute,
    anchor: 'waterproofing',
  },
  {
    number: '05',
    name: 'Concrete Coatings',
    summary:
      'Architectural concrete resurfacing, protective sealing, and clean contemporary finishes across residential and commercial slabs.',
    route: '/epoxy-waterproofing-concrete' as PageRoute,
    anchor: 'concrete-coatings',
  },
] as const;
