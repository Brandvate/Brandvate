import { heroResults } from '../data/site'

export default function ResultsStrip() {
  return (
    <section aria-label="Client achievements" className="relative z-10 bg-bg px-4 pb-20 pt-6 sm:px-8 sm:pb-24 md:px-10 md:pb-28">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
        {heroResults.map(({ value, label }) => (
          <div key={label} className="glass-pill flex flex-col items-center justify-center rounded-2xl px-3 py-3 text-center">
            <span className="font-sans text-lg font-bold tracking-tight text-metric sm:text-xl">{value}</span>
            <span className="mt-1 font-sans text-[10px] uppercase tracking-[0.14em] text-white/80">{label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
