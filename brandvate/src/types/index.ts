export interface Service {
  number: string
  slug: string
  name: string
  shortSummary: string
  headline: string
  tagline: string
  description: string
  includes: string[]
  outcomes: string[]
  focusKey: string
  cta: string
}

export interface Package {
  name: string
  tagline: string
  cta: string
  features: string[]
  focusParam: string
  featured?: boolean
}

export interface ProjectMetric {
  label: string
  value: string
  delta?: string
}

export interface ProjectCreative {
  title: string
  format: string
  metric: string
  hook: string
}

export interface ProjectEvidence {
  source: string
  title: string
  items: { label: string; value: string }[]
  note: string
}

export interface Project {
  number: string
  slug: string
  category: string
  location: string
  website: string
  name: string
  description: string
  tags: string[]
  servicesProvided: string[]
  challenge: string
  solution: string
  results: string[]
  metrics: ProjectMetric[]
  mockup: {
    theme: 'gold' | 'turf'
    brandLine: string
    headline: string
    subhead: string
    cta: string
    highlights: string[]
  }
  creatives: ProjectCreative[]
  evidence: ProjectEvidence[]
}
