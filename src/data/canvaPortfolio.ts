export interface HeroArtworkItem {
  id: string
  slug: string
  title: string
  client: string
  category: string
  imageUrl: string
  altText: string
  accentColor: string
}

export interface CanvaCaseStudy {
  id: string
  slug: string
  number: string
  name: string
  category: string
  relationship: string
  objective: string
  personality: string[]
  visualDirection: string
  deliverables: string[]
  motionStyle: 'warm-editorial' | 'fashion-layered' | 'menswear-minimal' | 'product-soft' | 'kinetic-edu' | 'expressive-identity'
  coverImage: string
  gridImage: string
  galleryImages: { url: string; caption: string }[]
  palette: {
    bg: string
    accent: string
    surface: string
  }
}

export interface CanvaCapabilityItem {
  id: string
  format: string
  title: string
  aspect: 'portrait' | 'square' | 'landscape' | 'story'
  imageUrl: string
  project: string
}

/**
 * 7 Hero-to-Selected-Portfolio 3D artwork cards — 100% Canva Portfolio assets.
 * Stable IDs & textures persist continuously from Hero (State A) -> Selected Portfolio (State D).
 */
export const HERO_CANVA_CARDS: HeroArtworkItem[] = [
  {
    id: 'canva-hero-01',
    slug: 'the-artisans-table',
    title: 'The Artisans Table — Breakfast Bliss',
    client: 'The Artisans Table',
    category: 'Café · Brand Direction',
    imageUrl: '/assets/canva/artisans-toast.jpg',
    altText: 'The Artisans Table avocado open toast café creative from Canva portfolio',
    accentColor: '#214831',
  },
  {
    id: 'canva-hero-02',
    slug: 'nuno-clothing',
    title: 'Nuno Clothing — Festive Editorial',
    client: 'Nuno Clothing',
    category: 'Ethnic Wear · Fashion',
    imageUrl: '/assets/canva/nuno-lehenga.png',
    altText: 'Nuno Clothing red lehenga editorial creative from Canva portfolio',
    accentColor: '#741D38',
  },
  {
    id: 'canva-hero-03',
    slug: 'hazelwolf',
    title: 'Hazelwolf — Crafted With Patience',
    client: 'Hazelwolf',
    category: 'Premium Menswear',
    imageUrl: '/assets/canva/hazelwolf-patience.png',
    altText: 'Hazelwolf menswear editorial creative from Canva portfolio',
    accentColor: '#171717',
  },
  {
    id: 'canva-hero-04',
    slug: 'hazelwolf',
    title: 'The Wolf Reserve — Lifestyle Issue',
    client: 'Hazelwolf',
    category: 'Creative Direction',
    imageUrl: '/assets/canva/hazelwolf-wolf-reserve.png',
    altText: 'The Wolf Reserve newspaper and coffee editorial visual from Canva portfolio',
    accentColor: '#171717',
  },
  {
    id: 'canva-hero-05',
    slug: 'solevo',
    title: 'Solevo — Bag Collections',
    client: 'Solevo',
    category: 'Handbags · Ad Creative',
    imageUrl: '/assets/canva/solevo-bag-collections.png',
    altText: 'Solevo handbag collection advertisement creative from Canva portfolio',
    accentColor: '#2347D9',
  },
  {
    id: 'canva-hero-06',
    slug: 'jk-shah-classes',
    title: 'JK Shah Classes — Mother’s Day',
    client: 'JK Shah Classes',
    category: 'Education · Campaign',
    imageUrl: '/assets/canva/jkshah-mothers-day.jpg',
    altText: 'JK Shah Classes Mother’s Day social campaign creative from Canva portfolio',
    accentColor: '#2347D9',
  },
  {
    id: 'canva-hero-07',
    slug: 'zync-socials',
    title: 'Zync Socials — Brand Mockup',
    client: 'Zync Socials',
    category: 'Marketing Agency · Mockups',
    imageUrl: '/assets/canva/zync-mockup-icecream.png',
    altText: 'Zync Socials branded ice cream mockup creative from Canva portfolio',
    accentColor: '#2347D9',
  },
]

export const CANVA_CASE_STUDIES: CanvaCaseStudy[] = [
  {
    id: 'the-artisans-table',
    slug: 'the-artisans-table',
    number: '01',
    name: 'The Artisans Table',
    category: 'Café',
    relationship: 'Direct agency / creative direction client (Canva Portfolio)',
    objective:
      'To build a premium café brand that feels warm, lifestyle-driven, and visually inviting while highlighting handcrafted food experiences.',
    personality: ['Contemporary', 'Warm', 'Crafted', 'Inviting', 'Trendy', 'Aesthetic'],
    visualDirection:
      'Warm food photography, lifestyle compositions, handcrafted textures and café branding.',
    deliverables: ['Brand Direction', 'Lifestyle Shoots', 'Menu & Visual Identity', 'Social Content'],
    motionStyle: 'warm-editorial',
    coverImage: '/assets/canva/artisans-toast.jpg',
    gridImage: '/assets/canva/artisans-grid.jpg',
    galleryImages: [
      { url: '/assets/canva/artisans-toast.jpg', caption: 'Avocado Open Toast — Breakfast Bliss' },
      { url: '/assets/canva/artisans-pairs.jpg', caption: 'Good Things Come In Pairs — Food & Beverage' },
      { url: '/assets/canva/artisans-sharing.jpg', caption: 'Friendship Is Sharing — Café Lifestyle' },
      { url: '/assets/canva/artisans-grid.jpg', caption: '3×3 Instagram Grid Direction' },
    ],
    palette: { bg: '#FFFFFF', accent: '#214831', surface: '#F7F6F2' },
  },
  {
    id: 'nuno-clothing',
    slug: 'nuno-clothing',
    number: '02',
    name: 'Nuno Clothing',
    category: 'Ethnic Wear · B2B Fashion Retail & Wholesale',
    relationship: 'Direct agency / creative direction client (Canva Portfolio)',
    objective:
      'To make Nuno Clothing a go-to ethnic wear brand through trendy fashion and relatable content.',
    personality: ['Trendy', 'Vibrant', 'Playful', 'Fashion-Forward', 'Relatable', 'Festive'],
    visualDirection:
      'Authentic ethnic wear photography, vibrant fabric details and campaign layouts.',
    deliverables: ['Fashion Campaign Direction', 'Reels & Production', 'Festive Lookbooks', 'Social Strategy'],
    motionStyle: 'fashion-layered',
    coverImage: '/assets/canva/nuno-lehenga.png',
    gridImage: '/assets/canva/nuno-grid.png',
    galleryImages: [
      { url: '/assets/canva/nuno-lehenga.png', caption: 'NUNO — Red Lehenga Editorial' },
      { url: '/assets/canva/nuno-shanaya.png', caption: 'Shanaya — Festive Ethnic Wear' },
      { url: '/assets/canva/nuno-saree.png', caption: 'NUNO — Blue Embroidered Saree' },
      { url: '/assets/canva/nuno-diwali.png', caption: 'All My Favs of Diwali In One Place' },
      { url: '/assets/canva/nuno-grid.png', caption: '3×3 Instagram Grid Direction' },
    ],
    palette: { bg: '#FFFFFF', accent: '#741D38', surface: '#FDF5F7' },
  },
  {
    id: 'hazelwolf',
    slug: 'hazelwolf',
    number: '03',
    name: 'Hazelwolf',
    category: 'Premium Menswear',
    relationship: 'Direct Zync Socials client (verified by Karan Trivedi testimonial)',
    objective:
      'To position Hazelwolf as a premium menswear brand through an editorial, sophisticated visual identity that feels timeless, aspirational, and lifestyle-driven.',
    personality: [
      'Editorial',
      'Minimal',
      'Understated',
      'Modern',
      'Confident',
      'Tailored',
      'Luxurious',
      'Timeless',
    ],
    visualDirection:
      'Premium menswear photography, restrained colours and editorial compositions.',
    deliverables: ['Shoot Coordination', 'Grid Ideation', 'Editorial Reels', 'Brand Positioning'],
    motionStyle: 'menswear-minimal',
    coverImage: '/assets/canva/hazelwolf-wolf-reserve.png',
    gridImage: '/assets/canva/hazelwolf-grid.png',
    galleryImages: [
      { url: '/assets/canva/hazelwolf-wolf-reserve.png', caption: 'The Wolf Reserve — Editorial Lifestyle' },
      { url: '/assets/canva/hazelwolf-patience.png', caption: 'Crafted With Patience — Menswear Campaign' },
      { url: '/assets/canva/hazelwolf-grid.png', caption: '3×3 Instagram Grid Direction' },
    ],
    palette: { bg: '#FFFFFF', accent: '#171717', surface: '#F4F4F6' },
  },
  {
    id: 'solevo',
    slug: 'solevo',
    number: '04',
    name: 'Solevo',
    category: 'Handbags',
    relationship: 'Direct agency / creative direction client (Canva Portfolio)',
    objective:
      'To design a brand that is more feminine within its visual identity, while making it more approachable.',
    personality: ['Soft', 'Personal', 'Understated', 'Playful'],
    visualDirection:
      'Product photography, handbag details, tactile materials and lifestyle imagery.',
    deliverables: ['Visual Identity', 'Product Photography Direction', 'Social Creatives', 'Storytelling'],
    motionStyle: 'product-soft',
    coverImage: '/assets/canva/solevo-bag-collections.png',
    gridImage: '/assets/canva/solevo-grid.jpg',
    galleryImages: [
      { url: '/assets/canva/solevo-bag-collections.png', caption: 'Bag Collections — Ad Creative' },
      { url: '/assets/canva/solevo-treats.jpg', caption: 'Things We Considered As Little Treats' },
      { url: '/assets/canva/solevo-grid.jpg', caption: '3×3 Instagram Grid Direction' },
    ],
    palette: { bg: '#FFFFFF', accent: '#2347D9', surface: '#F3F5FF' },
  },
  {
    id: 'jk-shah-classes',
    slug: 'jk-shah-classes',
    number: '05',
    name: 'JK Shah Classes',
    category: 'Education',
    relationship: 'Direct Zync Socials client (verified by CA Gagan Khandelia testimonial)',
    objective:
      'To build a trusted education brand and promote CA, CMA, and ACCA courses.',
    personality: [
      'Fun',
      'Authentic',
      'Relatable',
      'Trustworthy',
      'Student-Centric',
      'Engaging',
      'Knowledgeable',
    ],
    visualDirection:
      'Original educational campaigns, student-focused content and bold typography.',
    deliverables: ['Personalized Brand Kit', 'Social Media Strategy', 'Campaign Creatives', 'Student Reels'],
    motionStyle: 'kinetic-edu',
    coverImage: '/assets/canva/jkshah-mothers-day.jpg',
    gridImage: '/assets/canva/jkshah-grid.png',
    galleryImages: [
      { url: '/assets/canva/jkshah-mothers-day.jpg', caption: 'CA Mom — Mother’s Day Campaign' },
      { url: '/assets/canva/jkshah-gta.png', caption: 'If CA Students Were GTA VI Characters' },
      { url: '/assets/canva/jkshah-newyear.png', caption: 'Happy New Year 2027 — Student Campaign' },
      { url: '/assets/canva/jkshah-grid.png', caption: '3×3 Instagram Grid Direction' },
    ],
    palette: { bg: '#FFFFFF', accent: '#2347D9', surface: '#F3F5FF' },
  },
  {
    id: 'zync-socials',
    slug: 'zync-socials',
    number: '06',
    name: 'Zync Socials',
    category: 'Marketing Agency',
    relationship: 'In-house agency brand identity (Canva Portfolio)',
    objective:
      'To design a brand that makes marketing feel artistic, human, and accessible while maintaining a premium creative identity.',
    personality: ['Creative', 'Human', 'Strategic', 'Artistic', 'Approachable', 'Trend-Driven'],
    visualDirection:
      'Original Zync artwork, studio branding and creative campaign compositions.',
    deliverables: ['Agency Identity', 'Editorial Content', 'Creative Direction', 'Digital Presence'],
    motionStyle: 'expressive-identity',
    coverImage: '/assets/canva/zync-mockup-icecream.png',
    gridImage: '/assets/canva/zync-grid.jpg',
    galleryImages: [
      { url: '/assets/canva/zync-mockup-icecream.png', caption: 'Zync Socials — Brand Mockup' },
      { url: '/assets/canva/zync-strategy.png', caption: 'Marketing Strategy — Agency Perspective' },
      { url: '/assets/canva/zync-four-approaches.png', caption: 'Four Approaches. Four Different Roles.' },
      { url: '/assets/canva/zync-grid.jpg', caption: '3×3 Agency Instagram Grid' },
    ],
    palette: { bg: '#F3F5FF', accent: '#2347D9', surface: '#FFFFFF' },
  },
]

export const CANVA_CAPABILITY_FORMATS = [
  'AI creatives',
  'Lifestyle content',
  'Advertisement creatives',
  'Instagram stories',
  'Mockups',
  'Graphic design',
  'Creative direction',
  'Editing',
  'Production',
  'Execution',
] as const

export const CANVA_CAPABILITY_WALL: CanvaCapabilityItem[] = [
  {
    id: 'cap-lifestyle',
    format: 'Lifestyle content',
    title: 'The Wolf Reserve — Editorial Lifestyle',
    aspect: 'portrait',
    imageUrl: '/assets/canva/hazelwolf-wolf-reserve.png',
    project: 'Hazelwolf',
  },
  {
    id: 'cap-ad',
    format: 'Advertisement creatives',
    title: 'Solevo — Bag Collections Ad',
    aspect: 'landscape',
    imageUrl: '/assets/canva/solevo-bag-collections.png',
    project: 'Solevo',
  },
  {
    id: 'cap-story',
    format: 'Instagram stories',
    title: 'Timeless Design. Powerful Impact.',
    aspect: 'story',
    imageUrl: '/assets/canva/capability-story.png',
    project: 'Zync Socials',
  },
  {
    id: 'cap-mockup',
    format: 'Mockups',
    title: 'Zync Socials — Branded Mockup',
    aspect: 'portrait',
    imageUrl: '/assets/canva/zync-mockup-icecream.png',
    project: 'Zync Socials',
  },
  {
    id: 'cap-graphic',
    format: 'Graphic design',
    title: 'Four Approaches. Four Different Roles.',
    aspect: 'square',
    imageUrl: '/assets/canva/zync-four-approaches.png',
    project: 'Zync Socials',
  },
  {
    id: 'cap-direction',
    format: 'Creative direction',
    title: 'Nuno Clothing — Festive Ethnic Direction',
    aspect: 'portrait',
    imageUrl: '/assets/canva/nuno-shanaya.png',
    project: 'Nuno Clothing',
  },
  {
    id: 'cap-production',
    format: 'Production',
    title: 'The Artisans Table — Food Styling',
    aspect: 'square',
    imageUrl: '/assets/canva/artisans-pairs.jpg',
    project: 'The Artisans Table',
  },
  {
    id: 'cap-ai',
    format: 'AI creatives',
    title: 'JK Shah — GTA VI Student Concept',
    aspect: 'portrait',
    imageUrl: '/assets/canva/jkshah-gta.png',
    project: 'JK Shah Classes',
  },
]
