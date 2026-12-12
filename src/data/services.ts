export interface ServiceItem {
  id: string
  number: string
  title: string
  summary: string
  inclusions: string[]
  previewImage: string
  previewCaption: string
  accentTag: string
  visualTreatment: 'brand-assemble' | 'social-feed' | 'production-focus' | 'influencer-reveal' | 'graphic-layers' | 'motion-campaign'
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'brand-identity',
    number: '01',
    title: 'Brand Identity',
    summary:
      'Cohesive visual systems built from the ground up — from logomarks and packaging to full creative direction that makes brands unmistakable.',
    inclusions: [
      'Branding',
      'Logo design',
      'Packaging',
      'Visual identity',
      'Creative direction',
    ],
    previewImage: '/assets/canva/solevo-bag-collections.png',
    previewCaption: 'Solevo — Visual Identity & Packaging Direction',
    accentTag: 'Identity & Systems',
    visualTreatment: 'brand-assemble',
  },
  {
    id: 'social-media',
    number: '02',
    title: 'Social Media',
    summary:
      'Consistent, trend-aware social presence engineered for daily relevance, audience retention, and unmistakable brand voice.',
    inclusions: [
      'Social media strategy',
      'Content planning',
      'Content calendars',
      'Captions and hashtags',
      'Engagement',
      'Brand consistency',
    ],
    previewImage: '/assets/canva/services-starter.jpg',
    previewCaption: 'Editorial Feed Systems & Monthly Grid Planning',
    accentTag: 'Strategy & Growth',
    visualTreatment: 'social-feed',
  },
  {
    id: 'content-production',
    number: '03',
    title: 'Content Production',
    summary:
      'End-to-end editorial and lifestyle production — from moodboarding and shoot coordination to photography, reels, and post-production.',
    inclusions: [
      'Creative shoots',
      'Photography',
      'Reels',
      'Editing',
      'Creative direction',
      'Production coordination',
    ],
    previewImage: '/assets/canva/hazelwolf-wolf-reserve.png',
    previewCaption: 'Hazelwolf — Editorial Shoot & Production',
    accentTag: 'Shoots & Reels',
    visualTreatment: 'production-focus',
  },
  {
    id: 'influencer-marketing',
    number: '04',
    title: 'Influencer Marketing',
    summary:
      'Creator-led partnerships and talent coordination that connect brands with cultural voices audiences already trust.',
    inclusions: [
      'Creator coordination',
      'Talent management',
      'Influencer campaigns',
      'Brand collaborations',
    ],
    previewImage: '/assets/canva/services-growth.jpg',
    previewCaption: 'Creator-Led Campaigns — 43+ Brand Collaborations',
    accentTag: 'Creator Network',
    visualTreatment: 'influencer-reveal',
  },
  {
    id: 'graphic-design',
    number: '05',
    title: 'Graphic Design',
    summary:
      'Sharp, high-craft visual communication across social creatives, pitch presentations, posters, stationery, and editorial infographics.',
    inclusions: [
      'Social media creatives',
      'Carousels',
      'Presentations',
      'Posters',
      'Stationery',
      'Illustrations',
      'Infographics',
    ],
    previewImage: '/assets/canva/zync-four-approaches.png',
    previewCaption: 'Editorial Graphics, Carousels & Presentations',
    accentTag: 'Visual Design',
    visualTreatment: 'graphic-layers',
  },
  {
    id: 'motion-campaigns',
    number: '06',
    title: 'Motion & Campaigns',
    summary:
      'Dynamic motion graphics, promotional video edits, and integrated campaign execution built to stop the scroll.',
    inclusions: [
      'Motion graphics',
      'Video editing',
      'Promotional videos',
      'Campaign strategy',
      'Marketing support',
    ],
    previewImage: '/assets/canva/jkshah-gta.png',
    previewCaption: 'Integrated Campaign Rollouts & Visual Motion',
    accentTag: 'Motion & Video',
    visualTreatment: 'motion-campaign',
  },
]
