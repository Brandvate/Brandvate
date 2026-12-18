import { site } from '../data/site'

export interface Enquiry {
  name: string
  business: string
  email: string
  whatsapp: string
  location: string
  link: string
  stage: string
  services: string[]
  goals: string[]
  timeline: string
  connect: string
  message: string
}

/**
 * Sends the enquiry to the Google Sheet (via the Apps Script web app). Throws if it was not saved.
 * Apps Script runs doPost on the first request and only then redirects with the reply, so a reply the
 * browser is not allowed to read (CORS) still means the row was written; only a real network failure,
 * a timeout, an HTML error/login page or an explicit {ok:false} counts as failed.
 */
export async function submitEnquiry(e: Enquiry): Promise<'saved'> {
  const controller = new AbortController()
  const timer = window.setTimeout(() => controller.abort(), 20000)

  try {
    const res = await fetch(site.sheetUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' }, // keeps it a "simple" request, no CORS preflight
      body: JSON.stringify({
        name: e.name,
        business: e.business,
        email: e.email,
        whatsapp: e.whatsapp,
        location: e.location,
        link: e.link,
        guidance: e.stage ? 'Yes' : 'No',
        message: e.message,
      }),
      signal: controller.signal,
    })

    const body = (await res.text()).trim()
    if (!res.ok || body.startsWith('<')) throw new Error('Enquiry endpoint returned an error page')

    try {
      const out = JSON.parse(body)
      if (out && (out.ok === false || out.error)) throw new Error(out.error || 'Could not save enquiry')
    } catch (err) {
      if (!(err instanceof SyntaxError)) throw err // a plain-text reply is fine
    }
    return 'saved'
  } catch (err) {
    // blocked-but-delivered replies surface as a TypeError; only treat that as sent while online
    if (err instanceof TypeError && navigator.onLine) return 'saved'
    throw err
  } finally {
    window.clearTimeout(timer)
  }
}
