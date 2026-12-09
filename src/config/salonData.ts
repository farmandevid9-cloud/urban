import heroInteriorImg from '../assets/images/hero_salon_interior_1796792459821.jpg';
import heroHairstylingImg from '../assets/images/hero_hairstyling_1796792460733.jpg';
import heroBridalImg from '../assets/images/hero_bridal_makeup_1796792462117.jpg';
import beautyFacialImg from '../assets/images/beauty_facial_ritual_1796792461061.jpg';
import editorialPartyMakeupImg from '../assets/images/editorial_party_makeup_1796792463003.jpg';
import luxuryManicureImg from '../assets/images/luxury_nail_manicure_1796792462330.jpg';

export type ServiceCategoryId = 'hair' | 'beauty' | 'makeup' | 'nails';

export interface SalonService {
  id: string;
  name: string;
  category: ServiceCategoryId;
  categoryLabel: string;
  description: string;
  image: string;
  imagePosition?: string;
  /** Toggle to false to quickly hide any unconfirmed service from the menu */
  enabled: boolean;
}

export interface HeroSlide {
  id: string;
  title: string;
  image: string;
  alt: string;
  objectPosition?: string;
}

export type GalleryCategoryId =
  | 'all'
  | 'interiors'
  | 'hair'
  | 'makeup'
  | 'bridal'
  | 'beauty';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategoryId, 'all'>;
  categoryLabel: string;
  caption: string;
  image: string;
  aspectClass: string;
  /** Clearly marks stock/editorial imagery as illustrative until replaced by authentic salon photos */
  isIllustrative: boolean;
}

export interface SocialLink {
  label: string;
  href: string;
  verified: boolean;
}

/**
 * Editable Business & Brand Configuration
 * Update contact details, Google rating, social URLs, or operating hours in one place.
 */
export const SALON_INFO = {
  brandName: 'THE URBAN CLUB SALON',
  shortCity: 'Civil Lines, Aligarh',
  tagline: 'Where Beauty Meets Luxury.',
  address: {
    line1: 'Near Faisal Chaudhary Clinic, Dodhpur Chauraha,',
    line2: 'Civil Lines, Aligarh, Uttar Pradesh 202001, India',
    full: 'Near Faisal Chaudhary Clinic, Dodhpur Chauraha, Civil Lines, Aligarh, Uttar Pradesh 202001, India',
  },
  phoneDisplay: '+91 92588 55224',
  phoneHref: 'tel:+919258855224',
  whatsappNumber: '919258855224',
  whatsappUrl: 'https://wa.me/919258855224',
  hoursDisplay: 'Monday – Sunday, 10:00 AM – 8:00 PM',
  googleMapsUrl: 'https://maps.app.goo.gl/rMQcPxFnb8DyUBnaA',
  googleMapsEmbedUrl:
    'https://www.google.com/maps?q=Near+Faisal+Chaudhary+Clinic,+Dodhpur+Chauraha,+Civil+Lines,+Aligarh,+Uttar+Pradesh+202001,+India&output=embed',
  /** Editable Google Rating — verify against current Google Business Profile before deployment */
  googleRating: {
    score: '4.9',
    outOf: '5.0',
    sourceLabel: 'Previously Listed Google Rating',
    verificationNote:
      'Client reviews and live ratings are hosted directly on Google Maps. Verify current rating before final deployment.',
  },
  /** Only social links with verified: true and valid URLs are displayed */
  socialLinks: [
    {
      label: 'Google Maps Profile',
      href: 'https://maps.app.goo.gl/rMQcPxFnb8DyUBnaA',
      verified: true,
    },
    {
      label: 'Instagram',
      href: '',
      verified: false,
    },
    {
      label: 'Facebook',
      href: '',
      verified: false,
    },
  ] as SocialLink[],
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'salon-interior',
    title: 'The Sanctuary',
    image: heroInteriorImg,
    alt: 'THE URBAN CLUB SALON luxury obsidian marble and champagne gold interior',
    objectPosition: 'object-center',
  },
  {
    id: 'professional-hairstyling',
    title: 'Signature Hairstyling',
    image: heroHairstylingImg,
    alt: 'Master hairstylist crafting luminous waves inside THE URBAN CLUB SALON',
    objectPosition: 'object-center',
  },
  {
    id: 'bridal-makeup',
    title: 'Bespoke Bridal Artistry',
    image: heroBridalImg,
    alt: 'Luxury Indian bridal makeup and sculpted floral hairstyling portrait',
    objectPosition: 'object-top',
  },
];

export const ABOUT_SECTION_DATA = {
  eyebrow: 'About The Salon',
  headline: 'Personalized Craftsmanship & Modern Luxury in Aligarh',
  paragraphs: [
    'Situated at Dodhpur Chauraha in Civil Lines, THE URBAN CLUB SALON is designed as an intimate retreat where thoughtful consultation meets refined beauty artistry.',
    'Every appointment begins with a one-on-one assessment of your hair texture, skin tone, and personal aesthetic. From precision cuts and restorative keratin therapies to luminous bridal ensembles, our stylists adhere to strict hygiene protocols and curate every ritual around lasting comfort and confidence.',
  ],
  image: heroInteriorImg,
  imageAlt: 'Curated styling stations with warm gold mirrors at THE URBAN CLUB SALON',
  pillars: [
    {
      number: '01',
      title: 'Tailored Consultations',
      detail: 'Individual hair, skin, and undertone mapping prior to every treatment.',
    },
    {
      number: '02',
      title: 'Clinical Hygiene',
      detail: 'Sanitized instruments, fresh linens, and mindful station care for every guest.',
    },
    {
      number: '03',
      title: 'Master Styling & Makeup',
      detail: 'Refined hair transformations and camera-ready bridal and occasion finishes.',
    },
    {
      number: '04',
      title: 'Calm Sanctuary',
      detail: 'Warm hospitality and unhurried appointments seven days a week.',
    },
  ],
};

export const SERVICE_CATEGORIES: { id: 'all' | ServiceCategoryId; label: string }[] = [
  { id: 'all', label: 'All Services' },
  { id: 'hair', label: 'Hair Services' },
  { id: 'beauty', label: 'Beauty & Skin Care' },
  { id: 'makeup', label: 'Makeup Services' },
  { id: 'nails', label: 'Nail & Grooming' },
];

/**
 * Proposed Service Menu
 * Set `enabled: false` on any item to remove unconfirmed services without touching UI code.
 */
export const SALON_SERVICES: SalonService[] = [
  // Hair Services
  {
    id: 'haircut-styling',
    name: 'Haircut & Styling',
    category: 'hair',
    categoryLabel: 'Hair Services',
    description: 'Precision sculpting, face-framing layers, and bespoke salon styling.',
    image: heroHairstylingImg,
    imagePosition: 'object-center',
    enabled: true,
  },
  {
    id: 'hair-colouring',
    name: 'Hair Colouring',
    category: 'hair',
    categoryLabel: 'Hair Services',
    description: 'Dimensional global colour, grey coverage, and tone-balanced glossing.',
    image: heroHairstylingImg,
    imagePosition: 'object-left',
    enabled: true,
  },
  {
    id: 'hair-spa',
    name: 'Hair Spa',
    category: 'hair',
    categoryLabel: 'Hair Services',
    description: 'Deep hydration scalp ritual designed to restore softness and shine.',
    image: beautyFacialImg,
    imagePosition: 'object-center',
    enabled: true,
  },
  {
    id: 'keratin-treatment',
    name: 'Keratin Treatment',
    category: 'hair',
    categoryLabel: 'Hair Services',
    description: 'Protein-infused smoothing therapy for frizz control and luminous movement.',
    image: heroHairstylingImg,
    imagePosition: 'object-top',
    enabled: true,
  },
  {
    id: 'hair-straightening',
    name: 'Hair Straightening',
    category: 'hair',
    categoryLabel: 'Hair Services',
    description: 'Sleek, controlled alignment tailored to protect natural hair resilience.',
    image: heroHairstylingImg,
    imagePosition: 'object-right',
    enabled: true,
  },
  {
    id: 'hair-smoothening',
    name: 'Hair Smoothening',
    category: 'hair',
    categoryLabel: 'Hair Services',
    description: 'Silk-touch texture refinement for effortlessly manageable everyday hair.',
    image: heroHairstylingImg,
    imagePosition: 'object-bottom',
    enabled: true,
  },
  {
    id: 'hair-highlights',
    name: 'Hair Highlights',
    category: 'hair',
    categoryLabel: 'Hair Services',
    description: 'Sun-lit balayage, ribbons, and customized tonal brightness.',
    image: heroHairstylingImg,
    imagePosition: 'object-center',
    enabled: true,
  },
  {
    id: 'hair-wash-blowdry',
    name: 'Hair Wash & Blow Dry',
    category: 'hair',
    categoryLabel: 'Hair Services',
    description: 'Cleansing ritual paired with voluminous, long-lasting salon blow-dry.',
    image: heroInteriorImg,
    imagePosition: 'object-left',
    enabled: true,
  },

  // Beauty & Skin Care
  {
    id: 'facial',
    name: 'Facial',
    category: 'beauty',
    categoryLabel: 'Beauty & Skin Care',
    description: 'Restorative multi-step facial tailored to brighten and deeply nourish skin.',
    image: beautyFacialImg,
    imagePosition: 'object-center',
    enabled: true,
  },
  {
    id: 'clean-up',
    name: 'Clean-Up',
    category: 'beauty',
    categoryLabel: 'Beauty & Skin Care',
    description: 'Gentle pore purification, exfoliation, and soothing botanical hydration.',
    image: beautyFacialImg,
    imagePosition: 'object-left',
    enabled: true,
  },
  {
    id: 'dtan-treatment',
    name: 'D-Tan Treatment',
    category: 'beauty',
    categoryLabel: 'Beauty & Skin Care',
    description: 'Targeted tone-evening ritual to lift sun dullness and refresh radiance.',
    image: beautyFacialImg,
    imagePosition: 'object-right',
    enabled: true,
  },
  {
    id: 'threading',
    name: 'Threading',
    category: 'beauty',
    categoryLabel: 'Beauty & Skin Care',
    description: 'Balanced brow architecture and gentle facial grooming with crisp lines.',
    image: editorialPartyMakeupImg,
    imagePosition: 'object-top',
    enabled: true,
  },
  {
    id: 'waxing',
    name: 'Waxing',
    category: 'beauty',
    categoryLabel: 'Beauty & Skin Care',
    description: 'Hygienic, comfort-first smooth skin care with calming post-care.',
    image: beautyFacialImg,
    imagePosition: 'object-bottom',
    enabled: true,
  },
  {
    id: 'skin-care',
    name: 'Skin Care',
    category: 'beauty',
    categoryLabel: 'Beauty & Skin Care',
    description: 'Customized complexion maintenance guided by your skin’s daily needs.',
    image: beautyFacialImg,
    imagePosition: 'object-top',
    enabled: true,
  },

  // Makeup Services
  {
    id: 'bridal-makeup',
    name: 'Bridal Makeup',
    category: 'makeup',
    categoryLabel: 'Makeup Services',
    description: 'Timeless, long-wear bridal artistry designed for wedding photography and rituals.',
    image: heroBridalImg,
    imagePosition: 'object-top',
    enabled: true,
  },
  {
    id: 'engagement-makeup',
    name: 'Engagement Makeup',
    category: 'makeup',
    categoryLabel: 'Makeup Services',
    description: 'Luminous soft-glam complexion and refined eye definition for ring ceremonies.',
    image: editorialPartyMakeupImg,
    imagePosition: 'object-top',
    enabled: true,
  },
  {
    id: 'party-makeup',
    name: 'Party Makeup',
    category: 'makeup',
    categoryLabel: 'Makeup Services',
    description: 'Polished evening glamour balanced to complement your ensemble and lighting.',
    image: editorialPartyMakeupImg,
    imagePosition: 'object-center',
    enabled: true,
  },
  {
    id: 'occasion-makeup',
    name: 'Occasion Makeup',
    category: 'makeup',
    categoryLabel: 'Makeup Services',
    description: 'Effortless celebration looks for sangeet, reception, and family festivities.',
    image: heroBridalImg,
    imagePosition: 'object-center',
    enabled: true,
  },
  {
    id: 'bridal-hairstyling',
    name: 'Bridal Hairstyling',
    category: 'makeup',
    categoryLabel: 'Makeup Services',
    description: 'Sculpted buns, fresh floral placement, and secure dupatta setting.',
    image: heroBridalImg,
    imagePosition: 'object-top',
    enabled: true,
  },

  // Nail & Grooming
  {
    id: 'manicure',
    name: 'Manicure',
    category: 'nails',
    categoryLabel: 'Nail & Grooming',
    description: 'Cuticle refinement, soothing hand massage, and high-gloss finish.',
    image: luxuryManicureImg,
    imagePosition: 'object-center',
    enabled: true,
  },
  {
    id: 'pedicure',
    name: 'Pedicure',
    category: 'nails',
    categoryLabel: 'Nail & Grooming',
    description: 'Restorative foot soak, exfoliation, and neat nail shaping.',
    image: luxuryManicureImg,
    imagePosition: 'object-left',
    enabled: true,
  },
  {
    id: 'nail-care',
    name: 'Nail Care',
    category: 'nails',
    categoryLabel: 'Nail & Grooming',
    description: 'Strengthening conditioning treatments and clean natural-nail polish.',
    image: luxuryManicureImg,
    imagePosition: 'object-right',
    enabled: true,
  },
];

export const BRIDAL_SECTION_DATA = {
  eyebrow: 'Bridal Atelier',
  headline: 'Your Special Day, Your Signature Style.',
  description:
    'From intimate engagement ceremonies to grand wedding celebrations, our bridal team crafts luminous, breathable skin finishes, balanced eye artistry, and intricate hairstyling tailored to your jewellery, silhouette, and lighting.',
  highlights: [
    {
      title: 'Bridal Consultation',
      detail: 'One-on-one look planning covering skin prep, veil & dupatta pinning, and jewellery harmony.',
    },
    {
      title: 'Engagement & Reception Glam',
      detail: 'Modern editorial radiance crafted to photograph effortlessly from dusk till midnight.',
    },
    {
      title: 'Occasion & Family Styling',
      detail: 'Coordinated makeup and hair artistry for bridesmaids, mothers, and wedding guests.',
    },
    {
      title: 'Signature Bridal Hairstyling',
      detail: 'Structured chignons, textured waves, and fresh gajra styling built for all-day hold.',
    },
  ],
  primaryImage: heroBridalImg,
  secondaryImage: editorialPartyMakeupImg,
  whatsappMessage:
    'Hello THE URBAN CLUB SALON, I would like to enquire about a Bridal Consultation and wedding makeup availability.',
};

export const GALLERY_CATEGORIES: { id: GalleryCategoryId; label: string }[] = [
  { id: 'all', label: 'All Looks' },
  { id: 'interiors', label: 'Salon Interiors' },
  { id: 'hair', label: 'Hair Transformations' },
  { id: 'makeup', label: 'Makeup' },
  { id: 'bridal', label: 'Bridal Looks' },
  { id: 'beauty', label: 'Beauty Treatments' },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gallery-1',
    title: 'Main Styling Sanctuary',
    category: 'interiors',
    categoryLabel: 'Salon Interiors',
    caption: 'Warm illuminated mirrors, obsidian marble, and quiet seating in Civil Lines.',
    image: heroInteriorImg,
    aspectClass: 'aspect-[16/10]',
    isIllustrative: true,
  },
  {
    id: 'gallery-2',
    title: 'Royal Crimson & Gold Bride',
    category: 'bridal',
    categoryLabel: 'Bridal Looks',
    caption: 'Luminous glass-skin bridal finish with kundan jewellery and fresh jasmine bun.',
    image: heroBridalImg,
    aspectClass: 'aspect-[4/5]',
    isIllustrative: true,
  },
  {
    id: 'gallery-3',
    title: 'Velvet Waves & Gloss',
    category: 'hair',
    categoryLabel: 'Hair Transformations',
    caption: 'Precision layered cut finished with silk-touch blow-dry movement.',
    image: heroHairstylingImg,
    aspectClass: 'aspect-[4/3]',
    isIllustrative: true,
  },
  {
    id: 'gallery-4',
    title: 'Champagne Bronze Soft Glam',
    category: 'makeup',
    categoryLabel: 'Makeup',
    caption: 'Dewy celebration makeup tailored for engagement and sangeet evenings.',
    image: editorialPartyMakeupImg,
    aspectClass: 'aspect-[4/5]',
    isIllustrative: true,
  },
  {
    id: 'gallery-5',
    title: 'Botanical Skin Renewal Suite',
    category: 'beauty',
    categoryLabel: 'Beauty Treatments',
    caption: 'Serene candlelit facial ritual using soothing botanical serums.',
    image: beautyFacialImg,
    aspectClass: 'aspect-[4/3]',
    isIllustrative: true,
  },
  {
    id: 'gallery-6',
    title: 'Minimalist Champagne Manicure',
    category: 'beauty',
    categoryLabel: 'Beauty Treatments',
    caption: 'Precision cuticle care and sheer glossy ivory nail grooming.',
    image: luxuryManicureImg,
    aspectClass: 'aspect-[4/3]',
    isIllustrative: true,
  },
];

export const APPOINTMENT_TIME_SLOTS = [
  '10:00 AM',
  '11:00 AM',
  '12:00 PM',
  '01:00 PM',
  '02:00 PM',
  '03:00 PM',
  '04:00 PM',
  '05:00 PM',
  '06:00 PM',
  '07:00 PM',
];
