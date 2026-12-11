import type { BlogPost } from '../types'
import { projects } from './projects'

export const posts: BlogPost[] = [
  {
    slug: 'branding-mistakes-that-cost-customers',
    title: '5 Branding Mistakes That Quietly Cost You Customers',
    category: 'Branding',
    date: 'Nov 18, 2026',
    image: projects[1].images[2],
    excerpt: 'Inconsistent visuals and unclear messaging are the most common reasons good businesses look forgettable.',
    content: [
      'Most brands do not fail because of a bad product. They fail because customers cannot tell what makes them different. Mixed fonts, shifting colours and vague taglines all chip away at trust before a single sale is made.',
      'Start by defining one clear promise, one colour palette and one tone of voice. Then apply them everywhere — website, social, packaging and email — until the brand feels instantly recognisable.',
    ],
  },
  {
    slug: '3d-visuals-for-product-launches',
    title: 'Why 3D Visuals Make Product Launches Stand Out',
    category: '3D & Motion',
    date: 'Oct 29, 2026',
    image: projects[0].images[2],
    excerpt: 'Photoreal renders and motion let you launch before the product even exists.',
    content: [
      'Studio photography needs a finished product, a location and a crew. 3D visuals need none of that, which means campaigns can be ready weeks earlier and changed in minutes.',
      'Pair a hero render with a short looping animation and you get assets that work across ads, landing pages and social without a second shoot.',
    ],
  },
  {
    slug: 'web-design-choices-that-lift-conversions',
    title: 'Web Design Choices That Lift Conversions',
    category: 'Web Design',
    date: 'Oct 07, 2026',
    image: projects[2].images[2],
    excerpt: 'Layout, typography and a single clear call to action do more than any trick or plugin.',
    content: [
      'Visitors decide within seconds whether a site is worth their time. A readable type scale, generous spacing and one obvious next step keep them moving instead of leaving.',
      'Test one change at a time — a headline, a button label, a section order — and keep what the numbers support.',
    ],
  },
  {
    slug: 'building-a-brand-system-that-scales',
    title: 'Building a Brand System That Scales',
    category: 'Strategy',
    date: 'Sep 15, 2026',
    image: projects[0].images[0],
    excerpt: 'A good identity is a set of rules your whole team can follow, not just a logo file.',
    content: [
      'A brand system documents colours, type, spacing, imagery and voice so that anyone can produce on-brand work without asking for approval each time.',
      'Keep it small and practical. A short guide that people actually use beats a hundred-page manual that nobody opens.',
    ],
  },
]
