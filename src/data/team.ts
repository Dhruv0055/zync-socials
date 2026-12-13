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
    bio: 'I am the mastermind of Zync Socials. I will be the one handling your account and managing the overall communication, specializing in branding, design, and digital content. My work focuses on combining creativity with strategy to create compelling visual experiences that communicate clearly and effectively.\n\nI have 4 years of experience in marketing. I engage in a wide range of activities, including modeling, talent management, influencer marketing and management, brand management, social media marketing, offline events marketing, and content production. Additionally, I coordinate shoots, manage editorial shoots, and offer creative direction.',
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
    bio: 'As the Operations & Client Relations lead at Zync Socials, he manages client communication, CRM, and business development. His responsibilities include focusing on client acquisition, managing meetings, and converting potential leads into long-term clients.\n\nAdditionally, he oversees market research and finances, ensuring smooth coordination between clients and team members to maintain efficient operations and consistent agency growth.',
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
    bio: 'She is a graphic designer offering an array of services, including social media post design, Instagram carousel design, and YouTube thumbnail design. Her expertise extends to branding, logo design, and packaging design. She specializes in creating menus, brochures, flyers, and posters, as well as business cards and stationery.\n\nAdditionally, she provides presentation design, invitation and event creatives, motion graphics, and video editing. She creates promotional videos, save-the-date animation videos, and content design for brands. Skilled in digital art and illustration, she offers visual design support for brands and events. Furthermore, she designs custom infographics to enhance brand communication and visual storytelling.',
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
