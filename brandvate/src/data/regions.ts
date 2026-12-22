export interface Region {
  slug: string
  title: string
  footerLabel: string
  description: string
  intro: string
  services: string[] // service slugs
  projects: string[] // project slugs
}

export const regions: Region[] = [
  {
    slug: 'digital-marketing-agency-hyderabad',
    title: 'Digital Marketing Agency in Hyderabad',
    footerLabel: 'Digital Marketing Agency Hyderabad',
    description:
      'Brandvate is a Hyderabad digital marketing agency combining brand identity, websites, SEO and Meta & Google Ads. See verified results from Gritpex Fitness and SportCast.',
    intro:
      'Brandvate is a Hyderabad studio that handles brand identity, websites, search visibility and paid lead generation as one connected system, so your design and your marketing stop working against each other.',
    services: ['performance-marketing', 'web-design-development', 'seo-services', 'brand-identity'],
    projects: ['gritpex-fitness', 'sportcast'],
  },
  {
    slug: 'seo-agency-hyderabad',
    title: 'SEO Agency in Hyderabad',
    footerLabel: 'SEO Agency Hyderabad',
    description:
      'Local SEO, AEO and AIO for Hyderabad businesses. See how Brandvate took Gritpex Fitness to a Top 3 Google ranking and #1 in AI search in Banjara Hills.',
    intro:
      'We help Hyderabad businesses get found in Google local results and in AI answers. Our work on Gritpex Fitness in Banjara Hills shows what local SEO, Google Business Profile growth and AI search optimisation can do together.',
    services: ['seo-services'],
    projects: ['gritpex-fitness'],
  },
  {
    slug: 'performance-marketing-hyderabad',
    title: 'Performance Marketing in Hyderabad',
    footerLabel: 'Performance Marketing Hyderabad',
    description:
      'Meta Ads and Google Ads lead generation for Hyderabad and Banjara Hills businesses. See Brandvate results: 216+ qualified leads at an average ₹79 cost per lead for SportCast.',
    intro:
      'We build Meta and Google Ads funnels for Hyderabad businesses, from ad creatives and landing pages to tracking and weekly cost-per-lead optimisation, so every rupee is tied to real enquiries.',
    services: ['performance-marketing'],
    projects: ['sportcast', 'gritpex-fitness'],
  },
]
