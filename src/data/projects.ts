export interface CaseStudy {
  id: string
  number: string
  name: string
  category: string
  relationship: string
  objective: string
  personality: string[]
  visualDirection: string
  deliverables: string[]
  coverImage: string
  galleryImages: string[]
  palette: {
    bg: string
    accent: string
    surface: string
  }
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'the-artisans-table',
    number: '01',
    name: 'The Artisans Table',
    category: 'Café',
    relationship: 'Direct agency / creative direction client (Canva Portfolio)',
    objective:
      'Build a premium café brand that feels warm, lifestyle-driven and visually inviting while highlighting handcrafted food experiences.',
    personality: ['Contemporary', 'Warm', 'Crafted', 'Inviting', 'Trendy', 'Aesthetic'],
    visualDirection:
      'Warm food photography, lifestyle compositions, handcrafted textures and café branding.',
    deliverables: ['Brand Direction', 'Lifestyle Shoots', 'Menu & Visual Identity', 'Social Content'],
    coverImage: '/assets/works/work-01.webp',
    galleryImages: [
      '/assets/works/work-05.webp',
      '/assets/works/work-08.webp',
    ],
    palette: {
      bg: '#FFFFFF',
      accent: '#214831',
      surface: '#F7F6F2',
    },
  },
  {
    id: 'nuno-clothing',
    number: '02',
    name: 'Nuno Clothing',
    category: 'Ethnic Wear · B2B Fashion Retail & Wholesale',
    relationship: 'Direct agency / creative direction client (Canva Portfolio)',
    objective:
      'Make Nuno Clothing a go-to ethnic wear brand through trendy fashion and relatable content.',
    personality: ['Trendy', 'Vibrant', 'Playful', 'Fashion-Forward', 'Relatable', 'Festive'],
    visualDirection:
      'Authentic ethnic wear photography, vibrant fabric details and campaign layouts.',
    deliverables: ['Fashion Campaign Direction', 'Reels & Production', 'Festive Lookbooks', 'Social Strategy'],
    coverImage: '/assets/works/work-09.webp',
    galleryImages: [
      '/assets/works/work-14.webp',
      '/assets/works/work-07.webp',
    ],
    palette: {
      bg: '#FFFFFF',
      accent: '#741D38',
      surface: '#FDF5F7',
    },
  },
  {
    id: 'hazelwolf',
    number: '03',
    name: 'Hazelwolf',
    category: 'Premium Menswear',
    relationship: 'Direct Zync Socials client (verified by Karan Trivedi testimonial)',
    objective:
      'Position Hazelwolf as a premium menswear brand through an editorial and sophisticated visual identity that feels timeless, aspirational and lifestyle-driven.',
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
    coverImage: '/assets/works/work-02.webp',
    galleryImages: [
      '/assets/works/work-07.webp',
      '/assets/works/work-07.webp',
    ],
    palette: {
      bg: '#FFFFFF',
      accent: '#171717',
      surface: '#F4F4F6',
    },
  },
  {
    id: 'solevo',
    number: '04',
    name: 'Solevo',
    category: 'Handbags',
    relationship: 'Direct agency / creative direction client (Canva Portfolio)',
    objective:
      'Develop a more feminine visual identity while making the brand more approachable.',
    personality: ['Soft', 'Personal', 'Understated', 'Playful'],
    visualDirection:
      'Product photography, handbag details, tactile materials and lifestyle imagery.',
    deliverables: ['Visual Identity', 'Product Photography Direction', 'Social Creatives', 'Storytelling'],
    coverImage: '/assets/works/work-07.webp',
    galleryImages: [
      '/assets/works/work-07.webp',
      '/assets/works/work-07.webp',
    ],
    palette: {
      bg: '#FFFFFF',
      accent: '#2347D9',
      surface: '#F3F5FF',
    },
  },
  {
    id: 'jk-shah-classes',
    number: '05',
    name: 'JK Shah Classes',
    category: 'Education',
    relationship: 'Direct Zync Socials client (verified by CA Gagan Khandelia & Cosmos Brand Kit)',
    objective:
      'Build a trusted education brand and promote CA, CMA and ACCA courses.',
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
    coverImage: '/assets/works/work-03.webp',
    galleryImages: [
      '/assets/works/work-06.webp',
      '/assets/works/work-10.webp',
    ],
    palette: {
      bg: '#FFFFFF',
      accent: '#2347D9',
      surface: '#F3F5FF',
    },
  },
  {
    id: 'zync-socials',
    number: '06',
    name: 'Zync Socials',
    category: 'Marketing Agency',
    relationship: 'In-house agency brand identity (Canva Portfolio)',
    objective:
      'Make marketing feel artistic, human and accessible while maintaining a premium creative identity.',
    personality: ['Creative', 'Human', 'Strategic', 'Artistic', 'Approachable', 'Trend-Driven'],
    visualDirection:
      'Original Zync artwork, studio branding and creative campaign compositions.',
    deliverables: ['Agency Identity', 'Editorial Content', 'Creative Direction', 'Digital Presence'],
    coverImage: '/assets/works/work-04.webp',
    galleryImages: [
      '/assets/works/work-12.webp',
      '/assets/works/work-16.webp',
    ],
    palette: {
      bg: '#F3F5FF',
      accent: '#2347D9',
      surface: '#FFFFFF',
    },
  },
]
