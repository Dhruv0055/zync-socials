export interface SocialPackage {
  id: 'starter' | 'growth' | 'premium'
  name: string
  postsCount: number
  postsLabel: string
  description: string
  featured?: boolean
  inclusions: string[]
}

export const PACKAGES: SocialPackage[] = [
  {
    id: 'starter',
    name: 'Starter',
    postsCount: 10,
    postsLabel: '10 posts per month',
    description:
      'Ideal for small businesses looking to establish a social media presence. Provides essential content and engagement to build your audience.',
    inclusions: [
      '10 high-quality posts per month',
      'Content strategy, planning & execution',
      'Creative ideation tailored to your brand',
      'Shoot coordination',
      'Daily stories',
      'Basic audience engagement support',
      'Trend-based content suggestions',
      'Monthly content calendar',
      'Captions with relevant hashtags',
      'Brand-focused visual consistency',
    ],
  },
  {
    id: 'growth',
    name: 'Growth',
    postsCount: 15,
    postsLabel: '15 posts per month',
    description:
      'Designed for growing brands aiming to increase reach and engagement through targeted campaigns and enhanced content strategies.',
    featured: true,
    inclusions: [
      '15 premium posts per month',
      'Full social media strategy & execution',
      'Daily story creation & management',
      'Professional shoots & creative direction',
      'Influencer marketing coordination',
      'Reels & trend-based content planning',
      'Caption writing with CTA-focused copy',
      'Audience engagement support',
      'Monthly performance insights report',
      'Hashtag & reach optimisation',
      'Priority communication & support',
    ],
  },
  {
    id: 'premium',
    name: 'Premium',
    postsCount: 20,
    postsLabel: '20 posts per month',
    description:
      'Best for established businesses seeking comprehensive social media management with advanced analytics and personalized support.',
    inclusions: [
      '20 high-performing posts per month',
      'Complete content strategy, ideation & execution',
      'Daily stories with interactive engagement',
      'Premium shoots & creative production',
      'Influencer marketing campaigns',
      'Meta management & ad support',
      'Performance tracking, analytics & optimisation',
      'Engagement-focused captions & strong CTAs',
      'Trend forecasting & content research',
      'Reels strategy for maximum reach',
      'Brand positioning & aesthetic direction',
      'Monthly strategy review calls',
      'Community engagement & audience interaction support',
      'Priority attention & faster turnaround time',
    ],
  },
]
