import { createClient } from '@supabase/supabase-js'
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

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

// Without both env vars the form falls back to the visitor's email app
const supabase = url && key ? createClient(url, key) : null

const line = (label: string, value: string) => (value ? `${label}: ${value}\n` : '')

export const openMailApp = (e: Enquiry) => {
  const subject = encodeURIComponent(`New enquiry from ${e.name}${e.business ? ` (${e.business})` : ''}`)
  const body = encodeURIComponent(
    line('Name', e.name) +
      line('Business', e.business) +
      line('Email', e.email) +
      line('WhatsApp', e.whatsapp) +
      line('Location', e.location) +
      line('Website / Instagram', e.link) +
      line('Stage', e.stage) +
      line('Services', e.services.join(', ')) +
      line('Goals', e.goals.join(', ')) +
      line('Start', e.timeline) +
      line('Prefers to connect via', e.connect) +
      `\n${e.message}`,
  )
  const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${site.email}&su=${subject}&body=${body}`
  const win = window.open(gmail, '_blank', 'noopener')
  if (!win) window.location.href = gmail // popup blocked: open in the same tab
}

/** Returns 'saved' when stored in the database, 'mail' when the email app was opened instead. */
export async function submitEnquiry(e: Enquiry): Promise<'saved' | 'mail'> {
  if (!supabase) {
    openMailApp(e)
    return 'mail'
  }
  // No .select(): visitors may add rows but never read them back
  const { error } = await supabase.from('enquiries').insert({
    name: e.name,
    business: e.business,
    email: e.email,
    whatsapp: e.whatsapp,
    location: e.location,
    link: e.link,
    stage: e.stage,
    services: e.services.join(', '),
    goals: e.goals.join(', '),
    timeline: e.timeline,
    contact_method: e.connect,
    message: e.message,
  })
  if (error) throw error
  return 'saved'
}
