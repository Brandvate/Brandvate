import { useEffect } from 'react'
import { site } from '../data/site'

const origin = 'https://brandvate.com'

const setHead = (selector: string, make: () => HTMLElement, attr: string, value: string) => {
  const el = document.head.querySelector(selector) ?? document.head.appendChild(make())
  el.setAttribute(attr, value)
}

const link = () => {
  const el = document.createElement('link')
  el.setAttribute('rel', 'canonical')
  return el
}

const meta = (key: 'name' | 'property', name: string) => () => {
  const el = document.createElement('meta')
  el.setAttribute(key, name)
  return el
}

/** Sets the title (template: "%s | Brandvate"), description, canonical URL and Open Graph tags for the current route. */
export default function usePageTitle(title?: string, description: string = site.description) {
  useEffect(() => {
    const fullTitle = title ? `${title} | Brandvate` : site.title
    const url = `${origin}${location.pathname}`
    document.title = fullTitle
    setHead('link[rel="canonical"]', link, 'href', url)
    setHead('meta[name="description"]', meta('name', 'description'), 'content', description)
    setHead('meta[property="og:title"]', meta('property', 'og:title'), 'content', fullTitle)
    setHead('meta[property="og:description"]', meta('property', 'og:description'), 'content', description)
    setHead('meta[property="og:url"]', meta('property', 'og:url'), 'content', url)
  }, [title, description])
}
