import { ArrowUpRight } from 'lucide-react'
import FadeIn from '../motion/FadeIn'
import { site } from '../../data/site'
import FooterWordmark from './FooterWordmark'

const INSTAGRAM = 'https://www.instagram.com/brand_vate/'

const ctas = [
  { label: 'Book Strategy Call', href: site.calUrl, external: true },
  {
    label: 'WhatsApp Us',
    href: `https://wa.me/${site.whatsapp}?text=${encodeURIComponent('Hi BrandVate, I would like to discuss a project.')}`,
    external: true,
  },
  { label: 'Email Us', href: `mailto:${site.email}`, external: false },
]

const pill =
  'group inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 font-sans text-[11px] font-medium uppercase tracking-[0.15em] text-fg transition-colors hover:border-accent hover:text-accent'

export default function Footer() {
  return (
    <footer className="bg-bg px-4 pb-6 pt-24 sm:px-8 md:px-10">
      <div className="flex flex-col justify-between gap-10 md:flex-row">
        <FadeIn>
          <h2 className="font-sans text-5xl font-medium leading-[1.05] tracking-tight text-fg md:text-7xl">
            Ready to scale your pipeline?
          </h2>

          <div className="mt-8 flex flex-wrap gap-3">
            {ctas.map(({ label, href, external }) => (
              <a
                key={label}
                href={href}
                className={pill}
                {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
              >
                {label}
                <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            ))}
          </div>
        </FadeIn>

        <a
          href={INSTAGRAM}
          target="_blank"
          rel="noopener noreferrer"
          className="self-start font-sans text-2xl text-fg transition-colors hover:text-accent md:text-3xl"
        >
          Instagram
        </a>
      </div>

      <FooterWordmark text="BrandVate" className="mt-16 md:mt-24" />

      <p className="mt-6 text-center font-sans text-xs text-body">
        Hyderabad, India · Serving India, the US, UK, UAE and Europe<br />
        © {new Date().getFullYear()} BrandVate. All rights reserved.
      </p>
    </footer>
  )
}
