import { heroResults } from '../data/site'

export default function ResultsStrip() {
  return (
    <div aria-label="Client achievements" className="mx-auto mt-16 max-w-6xl sm:mt-20">
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
        {heroResults.map(({ value, label }) => (
          <div key={label} className="glass-pill flex flex-col items-center justify-center rounded-2xl px-3 py-3 text-center">
            <span className="font-sans text-lg font-bold tracking-tight text-metric sm:text-xl">{value}</span>
            <span className="mt-1 font-sans text-[10px] uppercase tracking-[0.14em] text-white/80">{label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
