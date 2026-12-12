export interface TeamMember {
  id: string
  name: string
  initials: string
  role: string
  instagram: string
  instagramUrl: string
  bio: string
  expertise: string[]
  accentColor: string
  portraitUrl?: string
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'hasti-rupareliya',
    name: 'Hasti Rupareliya',
    initials: 'HR',
    role: 'Creative and Brand Direction',
    instagram: '@hasti_rupareliya_',
    instagramUrl: 'https://www.instagram.com/hasti_rupareliya_/',
    bio: 'Mastermind of Zync Socials with 4 years of marketing experience — combining creativity with strategy across branding, editorial shoots, talent management, and digital content.',
    expertise: [
      'Branding',
      'Creative direction',
      'Influencer marketing',
      'Digital content',
      'Brand management',
      'Shoot coordination',
    ],
    accentColor: '#2347D9',
    portraitUrl: '/assets/canva/team-hasti.jpg',
  },
  {
    id: 'mridul-khandelia',
    name: 'Mridul Khandelia',
    initials: 'MK',
    role: 'Operations and Client Relations',
    instagram: '@mridul_khandelia',
    instagramUrl: 'https://www.instagram.com/mridul_khandelia/',
    bio: 'Leads client communication, CRM, business development, and market research — ensuring seamless coordination between clients and creative execution.',
    expertise: [
      'Client communication',
      'CRM',
      'Business development',
      'Market research',
      'Operations',
      'Coordination',
    ],
    accentColor: '#171717',
    portraitUrl: '/assets/canva/team-mridul.jpg',
  },
  {
    id: 'parishi-mehta',
    name: 'Parishi Mehta',
    initials: 'PM',
    role: 'Graphic Designer',
    instagram: '@parishi.creates',
    instagramUrl: 'https://www.instagram.com/parishi.creates/',
    bio: 'Crafts visual systems, packaging, social media design, presentations, illustrations, and motion graphics that give each brand a distinct aesthetic.',
    expertise: [
      'Branding',
      'Packaging',
      'Social media design',
      'Presentations',
      'Illustration',
      'Motion graphics',
      'Video editing',
    ],
    accentColor: '#2347D9',
  },
]
