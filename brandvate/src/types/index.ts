export interface Service {
  number: string
  short: string
  name: string
  headline: string
  description: string
  includes: string[]
  cta: string
}

export interface Package {
  name: string
  tagline: string
  price: string
  note: string
  features: string[]
  featured?: boolean
}

export interface Project {
  number: string
  category: string
  name: string
  description: string
  tags: string[]
}
