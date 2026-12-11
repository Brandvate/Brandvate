import { useEffect } from 'react'
import { site } from '../data/site'

export default function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} | ${site.title}` : site.title
  }, [title])
}
