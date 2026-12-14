import { useState } from 'react'
import GradientTile from '../components/common/GradientTile'
import { projects } from '../data/projects'

export default function CaseStudies() {
  const [hover, setHover] = useState(0)

  return (
    <section id="cases" className="relative z-10 bg-black px-6 max-md:px-3 py-32 max-md:py-20 md:px-10">
      <h2 className="mb-16 text-5xl font-semibold tracking-tight md:text-6xl">
        Case <em className="font-extrabold italic text-[#45556C]">Studies</em>
      </h2>

      <div className="grid grid-cols-2 gap-12 max-md:gap-4">
        <ul className="min-w-0">
          {projects.map(({ number, name, tags }, i) => (
            <li
              key={number}
              onMouseEnter={() => setHover(i)}
              onFocus={() => setHover(i)}
              onClick={() => setHover(i)}
              tabIndex={0}
              className={`flex cursor-pointer flex-col gap-4 border-t border-white/10 py-8 outline-none transition-all duration-300 ${hover === i ? 'translate-x-3 max-md:translate-x-1 opacity-100' : 'opacity-50'}`}
            >
              <div className="flex items-baseline gap-6 max-md:gap-2">
                <span className="text-sm font-light tracking-widest text-[#008080]">{number}</span>
                <h3 className="text-2xl max-md:text-base font-semibold md:text-4xl">{name}</h3>
              </div>
              <ul className="flex flex-wrap gap-2 max-md:gap-1 pl-10 max-md:pl-0">
                {tags.map((tag) => (
                  <li key={tag} className="rounded-full border border-white/20 px-4 max-md:px-2 py-1 text-xs max-md:text-[9px] uppercase tracking-widest">
                    {tag}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>

        <div className="sticky top-24 h-[300px] min-w-0 self-start md:top-32 md:h-[420px]">
          {projects.map(({ number, tags }, i) => (
            <div
              key={number}
              aria-hidden="true"
              className={`absolute inset-0 overflow-hidden rounded-2xl border border-white/10 bg-[#0b0b10] shadow-[0_0_80px_-20px_#008080] transition-all duration-500 ${hover === i ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}
            >
              <div className="flex gap-1.5 border-b border-white/10 px-4 py-3">
                {[0, 1, 2].map((dot) => (
                  <span key={dot} className="h-2.5 w-2.5 rounded-full bg-white/20" />
                ))}
              </div>
              <GradientTile label={tags[0]} className="m-4 h-[calc(100%-4.5rem)] rounded-xl" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
