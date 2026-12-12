export interface TestimonialItem {
  id: string
  author: string
  role: string
  quote: string
  highlightStat?: {
    value: string
    label: string
    attribution: string
  }
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'gagan-khandelia',
    author: 'CA Gagan Khandelia',
    role: 'Branch Head, JK Shah Surat',
    quote:
      'We’d like to appreciate her professionalism and dedication towards her work. She handles client meetings and deliverables very professionally, including providing us with a personalized brand kit, and works efficiently even under urgent situations to ensure results are achieved on time. She helped make our brand more attractive and presentable across social media platforms, which significantly boosted our reach and engagement. Talking about results — in just 2 months (April–May), she helped our brand reach over half a million people on Instagram, as per analytics.',
    highlightStat: {
      value: '500k+',
      label: 'Instagram reach in 2 months (April–May)',
      attribution: 'Client-reported per JK Shah Surat analytics (Portfolio 2026)',
    },
  },
  {
    id: 'karan-trivedi',
    author: 'Karan Trivedi',
    role: 'Hazelwolf',
    quote:
      'We would like to appreciate Zync Socials as an agency. Working with Hasti and Mridul for the brand is going well. The shoot coordination of the agency is very helpful. The grid ideation which has been planned is as per the brand vibe. Content ideas given for the posts and reels are very thoughtful.',
  },
]
