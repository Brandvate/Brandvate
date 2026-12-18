import { heroResults } from '../data/site'

export default function ResultsStrip() {
  return (
    <section aria-label="Client achievements" className="relative z-10 border-y border-line bg-card/80 px-4 py-6 backdrop-blur-sm sm:px-8 md:px-10">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
        {heroResults.map(({ value, label }) => (
          <div key={label} className="flex flex-col items-center justify-center rounded-2xl border border-line/60 bg-bg/60 px-3 py-3 text-center">
            <span className="font-sans text-lg font-bold tracking-tight text-metric sm:text-xl">{value}</span>
            <span className="mt-1 font-sans text-[10px] uppercase tracking-[0.14em] text-body">{label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
