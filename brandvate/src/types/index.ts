export interface Service {
  number: string
  name: string
  description: string
  includes: string[]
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
  hue: number
}

export interface BlogPost {
  slug: string
  title: string
  category: string
  date: string
  hue: number
  excerpt: string
  content: string[]
}

export interface ProcessStep {
  number: string
  title: string
  text: string
}
