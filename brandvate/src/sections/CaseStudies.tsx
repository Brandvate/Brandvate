import { useState } from 'react'
import GradientTile from '../components/common/GradientTile'
import { projects } from '../data/projects'

export default function CaseStudies() {
  const [hover, setHover] = useState(0)

  return (
    <section id="cases" className="relative z-10 bg-black px-6 py-32 md:px-10">
      <h2 className="mb-16 text-5xl font-semibold tracking-tight md:text-6xl">
        Case <em className="font-extrabold italic text-[#FF5C77]">Studies</em>
      </h2>

      <div className="grid gap-12 md:grid-cols-2">
        <ul>
          {projects.map(({ number, name, tags }, i) => (
            <li
              key={number}
              onMouseEnter={() => setHover(i)}
              onFocus={() => setHover(i)}
              tabIndex={0}
              className={`flex cursor-pointer flex-col gap-4 border-t border-white/10 py-8 outline-none transition-all duration-300 ${hover === i ? 'translate-x-3 opacity-100' : 'opacity-50'}`}
            >
              <div className="flex items-baseline gap-6">
                <span className="text-sm font-light tracking-widest text-[#7C6CF0]">{number}</span>
                <h3 className="text-2xl font-semibold md:text-4xl">{name}</h3>
              </div>
              <ul className="flex flex-wrap gap-2 pl-10">
                {tags.map((tag) => (
                  <li key={tag} className="rounded-full border border-white/20 px-4 py-1 text-xs uppercase tracking-widest">
                    {tag}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>

        <div className="relative hidden h-[420px] md:sticky md:top-32 md:block">
          {projects.map(({ number, hue, tags }, i) => (
            <div
              key={number}
              aria-hidden="true"
              className={`absolute inset-0 overflow-hidden rounded-2xl border border-white/10 bg-[#0b0b10] shadow-[0_0_80px_-20px_#4B3FD1] transition-all duration-500 ${hover === i ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}
            >
              <div className="flex gap-1.5 border-b border-white/10 px-4 py-3">
                {[0, 1, 2].map((dot) => (
                  <span key={dot} className="h-2.5 w-2.5 rounded-full bg-white/20" />
                ))}
              </div>
              <GradientTile hue={hue} label={tags[0]} className="m-4 h-[calc(100%-4.5rem)] rounded-xl" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
