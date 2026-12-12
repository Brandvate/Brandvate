import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import {
  ArrowUpRight, BarChart3, Brain, Cloud, Code2, Cpu, Database, HeartPulse, Layers, PenTool,
  Radio, ShieldCheck, Smartphone, Sparkles, Users, Wifi, Workflow, type LucideIcon,
} from 'lucide-react'
import { flow } from '../components/particles/ParticleField'

const services: { name: string; text: string; icons: LucideIcon[] }[] = [
  { name: 'Product Design', text: 'Research-led UX and interfaces that make complex products feel simple, from first sketch to polished design system.', icons: [PenTool, Layers, Sparkles] },
  { name: 'Development', text: 'Fast, scalable web and mobile apps built on modern stacks, with clean code your team can keep growing.', icons: [Code2, Database, Cloud] },
  { name: 'CRM Strategy', text: 'Pipelines, automation and reporting that turn scattered leads into a customer journey you can measure.', icons: [Users, Workflow, BarChart3] },
  { name: 'Healthcare Apps', text: 'Secure, compliant apps for patients and clinicians, designed around trust, privacy and clarity.', icons: [HeartPulse, ShieldCheck, Smartphone] },
  { name: 'AI Development', text: 'Practical AI features, from assistants to prediction, wired into the product you already have.', icons: [Brain, Cpu, Sparkles] },
  { name: 'IoT Development', text: 'Connected devices, firmware and dashboards that stream real-time data from the field to your screen.', icons: [Wifi, Cpu, Radio] },
]

export default function ServiceCarousel() {
  const section = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    const last = services.length - 1
    const width = innerWidth < 768 ? 170 : 240
    section.current!.style.setProperty('--w', `${width}px`)

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: section.current, start: 'top top', end: () => `+=${last * innerHeight * 0.8}`, pin: true, scrub: reduced ? true : 1, invalidateOnRefresh: true },
        defaults: { ease: 'none' },
        onUpdate: () => setActive(Math.round(tl.progress() * last)),
      })
      tl.to(track.current, { x: -last * (width + 16) }, 0).to(flow, { svc: last }, 0)
    }, section)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={section} id="services" className="relative z-10 h-screen overflow-hidden px-6 pt-28 md:px-10">
      <div className="flex h-full flex-col gap-6 pb-12 md:flex-row md:items-center md:gap-0">
        <h2 className="mt-2 text-5xl font-semibold leading-none tracking-tight md:mt-0 md:w-1/3 md:text-6xl lg:text-7xl">
          Our <em className="font-extrabold italic text-[#FF5C77]">Services</em>
        </h2>
        <p className="max-w-xs text-sm font-light leading-relaxed md:absolute md:right-10 md:top-28 md:text-right md:text-base">
          From the first sketch to the final deploy, one team for every layer of your product.
        </p>

        <div className="min-w-0 overflow-hidden md:w-2/3">
          <div ref={track} className="flex gap-4">
            {services.map(({ name, text, icons }, i) => {
              const on = i === active
              return (
                <article
                  key={name}
                  className={`flex h-[380px] shrink-0 flex-col justify-between rounded-3xl p-6 transition-[width,background-color] duration-500 md:h-[440px] md:p-8 ${
                    on
                      ? 'w-[calc(var(--w)*1.75)] bg-gradient-to-br from-[#4B3FD1] to-[#7C6CF0]'
                      : 'w-[var(--w)] border border-white/10 bg-white/[0.04] backdrop-blur-md'
                  }`}
                >
                  <span className="text-sm font-light tracking-widest text-white/60">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3 className="text-2xl font-semibold leading-tight md:text-3xl">{name}</h3>
                    {on ? (
                      <>
                        <p className="mt-4 text-sm font-light leading-relaxed md:text-base">{text}</p>
                        <ul className="mt-6 flex gap-3">
                          {icons.map((Icon, k) => (
                            <li key={k} className="rounded-full bg-white/15 p-2.5">
                              <Icon size={18} />
                            </li>
                          ))}
                        </ul>
                      </>
                    ) : (
                      <ArrowUpRight className="mt-6 text-white/50" size={24} />
                    )}
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
