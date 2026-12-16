import { Check } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import FadeIn from '../components/motion/FadeIn'
import SectionHeading from '../components/common/SectionHeading'
import GradientButton from '../components/common/GradientButton'
import { packages } from '../data/packages'

export default function PackagesSection() {
  // the home page reuses this section, so the claw machine is limited to /packages
  const showClaw = useLocation().pathname.replace(/\/$/, '') === '/packages'

  return (
    <section className="relative z-10 -mt-10 rounded-t-[40px] bg-bg px-5 py-20 sm:-mt-12 sm:rounded-t-[50px] sm:px-8 sm:py-24 md:-mt-14 md:rounded-t-[60px] md:px-10 md:py-32">
      <SectionHeading className="mb-6">Packages</SectionHeading>
      <p className="mb-16 text-center font-light uppercase tracking-wide text-fg opacity-60 sm:mb-20">
        Every service above, or bundled and saved
      </p>

      <div className="mx-auto flex max-w-6xl snap-x snap-mandatory gap-6 max-md:gap-3 overflow-x-auto md:grid md:grid-cols-3 md:overflow-visible">
        {packages.map(({ name, tagline, price, note, features, featured }, i) => (
          <FadeIn
            key={name}
            delay={i * 0.1}
            className={`flex flex-col gap-6 max-md:w-[72%] max-md:shrink-0 max-md:snap-center rounded-[40px] border-2 p-8 max-md:p-5 text-fg ${featured ? 'border-fg' : 'border-fg/20'}`}
          >
            <div className="flex flex-col gap-2">
              <p className="text-xs uppercase tracking-widest opacity-60">{featured ? 'Most popular' : 'Package'}</p>
              <h3 className="text-2xl font-black uppercase">{name}</h3>
              <p className="font-light opacity-60">{tagline}</p>
            </div>
            <div>
              <p className="text-3xl font-black">{price}</p>
              <p className="text-sm font-light opacity-60">{note}</p>
            </div>
            <ul className="flex flex-1 flex-col gap-3">
              {features.map((feature) => (
                <li key={feature} className="flex items-start gap-3 font-light">
                  <Check size={18} className="mt-1 shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>
            <div>
              <GradientButton to="/contact">Get {name}</GradientButton>
            </div>
          </FadeIn>
        ))}
      </div>

      {/* claw machine: cropped to its card so it shows as large as possible */}
      {showClaw && (
        <div
          className="relative mx-auto mt-16 aspect-[7/5] w-full max-w-[min(100rem,calc((100vh-40px)*1.4))] overflow-hidden"
          // soft edges, so no box is visible around the machine
          style={{
            maskImage:
              'linear-gradient(to right, transparent, #000 2.5%, #000 97.5%, transparent), linear-gradient(transparent, #000 3%, #000 97%, transparent)',
            maskComposite: 'intersect',
          }}
        >
          <iframe
            src="/perihel-claw.html"
            title="Pick your plan claw machine"
            loading="lazy"
            className="absolute left-[-18.57%] top-[-4%] h-[108%] w-[137.14%] max-w-none border-0"
          />
        </div>
      )}
    </section>
  )
}
