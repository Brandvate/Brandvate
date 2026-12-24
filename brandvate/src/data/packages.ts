import type { Package } from '../types'

export const packages: Package[] = [
  {
    name: 'Basic Package',
    tagline: 'For startups',
    features: ['Brand identity', 'Website development', 'Basic SEO'],
    cta: 'Request Custom Quote',
    focusParam: 'foundation',
  },
  {
    name: 'Growth Engine',
    tagline: 'For established businesses',
    features: ['Meta & Google Ads', 'Landing pages', 'Advanced SEO'],
    cta: 'Get a Growth Proposal',
    focusParam: 'growth-engine',
    featured: true,
  },
  {
    name: 'Premium Package',
    tagline: 'For growing companies',
    features: ['Dedicated marketing team', 'Multichannel advertising', 'Advanced growth strategy'],
    cta: 'Book Strategy Call',
    focusParam: 'full-growth',
  },
]
