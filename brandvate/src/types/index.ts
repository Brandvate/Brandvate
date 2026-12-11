export interface Project {
  number: string
  category: string
  name: string
  images: [string, string, string]
}

export interface BlogPost {
  slug: string
  title: string
  category: string
  date: string
  image: string
  excerpt: string
  content: string[]
}
