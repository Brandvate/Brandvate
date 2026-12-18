import type { Project } from '../../types'

interface ProjectMockupProps {
  project: Project
  compact?: boolean
}

export default function ProjectMockup({ project, compact = false }: ProjectMockupProps) {
  const { mockup, website } = project
  const isGold = mockup.theme === 'gold'
  const surface = isGold
    ? 'from-[#16130d] via-[#0c0b09] to-[#080807] border-[#d4af37]/30'
    : 'from-[#071a12] via-[#07110d] to-[#050a08] border-accent/35'
  const accentText = isGold ? 'text-[#e8c66a]' : 'text-accent-2'
  const badgeBg = isGold ? 'bg-[#d4af37]/15 text-[#f3d98b] border-[#d4af37]/30' : 'bg-accent/15 text-accent-2 border-accent/30'
  const ctaBg = isGold ? 'bg-[#d4af37] text-[#090806]' : 'bg-accent text-[#060A08]'

  return (
    <div className={`overflow-hidden rounded-2xl border bg-gradient-to-br ${surface} shadow-xl`}>
      {/* Browser chrome */}
      <div className="flex items-center justify-between border-b border-white/10 bg-black/40 px-3 py-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
        </div>
        <span className="rounded-full bg-white/5 px-3 py-0.5 font-sans text-[10px] tracking-wide text-white/60">
          {website}
        </span>
        <span className={`font-sans text-[9px] font-semibold uppercase tracking-widest ${accentText}`}>Live UI</span>
      </div>

      {/* Screen canvas */}
      <div className={compact ? 'p-4 sm:p-5' : 'p-6 sm:p-8'}>
        <p className={`font-sans text-[10px] font-semibold uppercase tracking-[0.2em] ${accentText}`}>
          {mockup.brandLine}
        </p>
        <h4 className={`mt-2 font-sans font-bold tracking-tight text-white ${compact ? 'text-lg sm:text-xl' : 'text-2xl sm:text-3xl'}`}>
          {mockup.headline}
        </h4>
        <p className={`mt-1.5 max-w-md font-sans text-white/70 ${compact ? 'text-xs' : 'text-sm'}`}>
          {mockup.subhead}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className={`rounded-full px-3 py-1 font-sans text-[11px] font-semibold ${ctaBg}`}>
            {mockup.cta}
          </span>
          {mockup.highlights.map((item) => (
            <span key={item} className={`rounded-full border px-2.5 py-0.5 font-sans text-[10px] ${badgeBg}`}>
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
