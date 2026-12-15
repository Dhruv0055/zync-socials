import { TEAM_PORTRAITS } from './teamPortraits'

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
    bio: "I am the mastermind of Zync Socials.\nI will be the one handling your account and managing the overall communication, specializing in branding, design, and digital content. My work focuses on combining creativity with strategy to create compelling visual experiences that communicate clearly and effectively.\nI have 4 years of experience in marketing.\nI engage in a wide range of activities, including modeling, talent management, influencer marketing and management, brand management, social media marketing, offline events marketing, and content production. Additionally, I coordinate shoots, manage editorial shoots, and offer creative direction.",
    expertise: [
      "Branding",
      "Design",
      "Digital content",
      "Modeling",
      "Talent management",
      "Influencer marketing and management",
      "Brand management",
      "Social media marketing",
      "Offline events marketing",
      "Content production",
      "Shoot coordination",
      "Editorial shoots",
      "Creative direction"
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
    bio: 'Mridul leads operations and client relations, overseeing communication, CRM, business development, market research and finances. He coordinates clients and the creative team to keep projects running smoothly and support lasting business relationships.',
    expertise: [
      'Client communication',
      'CRM',
      'Business development',
      'Market research',
      'Operations',
      'Coordination',
    ],
    accentColor: '#171717',
    portraitUrl: TEAM_PORTRAITS['mridul-khandelia'] || '/assets/canva/team-mridul.jpg',
  },
  {
    id: 'parishi-mehta',
    name: 'Parishi Mehta',
    initials: 'PM',
    role: 'Graphic Designer',
    instagram: '@parishi.creates',
    instagramUrl: 'https://www.instagram.com/parishi.creates/',
    bio: 'Parishi specializes in graphic design, branding, packaging, social media creatives and visual storytelling. Her work spans presentations, print collateral, illustration, event creatives, motion graphics and video editing, helping brands communicate clearly across digital and physical formats.',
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
