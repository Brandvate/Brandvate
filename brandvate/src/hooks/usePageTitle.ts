import { useEffect } from 'react'
import { site } from '../data/site'

export default function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} | ${site.name}` : site.title
    const link = document.querySelector('link[rel="canonical"]') ?? document.head.appendChild(document.createElement('link'))
    link.setAttribute('rel', 'canonical')
    link.setAttribute('href', `https://brandvate.com${location.pathname}`)
  }, [title])
}
