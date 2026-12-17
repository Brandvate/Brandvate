import type { Package } from '../types'

export const packages: Package[] = [
  {
    name: 'Foundation',
    tagline: 'For new businesses',
    features: ['Branding and guidelines', 'Website', 'Basic SEO', 'Google Business Profile', 'Tracking setup'],
    cta: 'Request Custom Quote',
  },
  {
    name: 'Growth Engine',
    tagline: 'For established businesses wanting steady leads',
    features: ['Website improvement', 'Landing pages', 'Google and Meta ads', 'Monthly creatives and Reels', 'Ongoing SEO and AI search'],
    cta: 'Get a Growth Proposal',
    featured: true,
  },
  {
    name: 'Scale Partner',
    tagline: 'For fast-growing companies',
    features: ['A dedicated team', 'Meta, Google and LinkedIn ads', 'Large-scale SEO pages', 'AI search', 'Weekly improvements'],
    cta: 'Book Strategy Call',
  },
]
