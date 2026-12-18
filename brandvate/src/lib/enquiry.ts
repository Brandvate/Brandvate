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

/** Sends the enquiry to the Google Sheet (via the Apps Script web app). Throws if it was not saved. */
export async function submitEnquiry(e: Enquiry): Promise<'saved'> {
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
  })
  const out = await res.json()
  if (!out.ok) throw new Error(out.error || 'Could not save enquiry')
  return 'saved'
}
