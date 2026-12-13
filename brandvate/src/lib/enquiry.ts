import { createClient } from '@supabase/supabase-js'
import { site } from '../data/site'

export interface Enquiry {
  name: string
  email: string
  phone: string
  services: string[]
  plan: string
  timeline: string
  meetingPlatform: string
  meetingDate: string
  meetingTime: string
  message: string
}

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

// Without both env vars the form falls back to the visitor's email app
const supabase = url && key ? createClient(url, key) : null

const line = (label: string, value: string) => (value ? `${label}: ${value}\n` : '')

export const openMailApp = (e: Enquiry) => {
  const subject = encodeURIComponent(`New enquiry from ${e.name}: ${e.services.join(', ')}`)
  const body = encodeURIComponent(
    line('Name', e.name) +
      line('Email', e.email) +
      line('Phone', e.phone) +
      line('Services', e.services.join(', ')) +
      line('Package', e.plan) +
      line('Timeline', e.timeline) +
      line('Meeting platform', e.meetingPlatform) +
      line('Preferred date', e.meetingDate) +
      line('Preferred time', e.meetingTime) +
      `\n${e.message}`,
  )
  window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`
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
    email: e.email,
    phone: e.phone,
    services: e.services.join(', '),
    package: e.plan,
    timeline: e.timeline,
    meeting_platform: e.meetingPlatform,
    meeting_date: e.meetingDate,
    meeting_time: e.meetingTime,
    message: e.message,
  })
  if (error) throw error
  return 'saved'
}
