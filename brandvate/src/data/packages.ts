import type { Package } from '../types'

export const packages: Package[] = [
  {
    name: 'Starter',
    tagline: 'Launch a credible brand online',
    price: '$499',
    note: 'one-time',
    features: ['Logo design with 3 concepts', 'Mini brand guide', '5-page responsive website', 'Basic on-page SEO'],
  },
  {
    name: 'Growth',
    tagline: 'Get found and start winning customers',
    price: '$1,499',
    note: 'one-time, plus monthly marketing',
    features: [
      'Full logo and brand guidelines',
      '10-page custom website',
      'SEO foundation with keyword research',
      'Social media setup and content calendar',
      '3 months of support',
    ],
    featured: true,
  },
  {
    name: 'Scale',
    tagline: 'A complete growth engine',
    price: '$3,499',
    note: 'one-time, plus monthly marketing',
    features: [
      'Complete brand system',
      'Custom website or online store',
      'Advanced SEO and content strategy',
      'Google & Meta ads management',
      'Monthly performance reports',
    ],
  },
]
