type Item = { label: string; value: string }
type Bar = { name: string; text: string; size: number }

const num = (s: string) => Number(s.replace(/,/g, ''))

// Turns a figure into bars. Returns null when there is nothing to compare.
function toBars(value: string, average?: string): Bar[] | null {
  const growth = value.match(/^([\d,]+) \(\+([\d.]+)%\)$/)
  if (growth) {
    const now = num(growth[1])
    const before = Math.round(now / (1 + Number(growth[2]) / 100))
    return [
      { name: 'Before*', text: before.toLocaleString('en-IN'), size: before },
      { name: 'Now', text: growth[1], size: now },
    ]
  }
  const range = value.match(/^₹([\d.]+) – ₹([\d.]+)$/)
  if (range && average) {
    return [
      { name: 'Lowest', text: `₹${range[1]}`, size: Number(range[1]) },
      { name: 'Average', text: average, size: num(average.replace('₹', '')) },
      { name: 'Highest', text: `₹${range[2]}`, size: Number(range[2]) },
    ]
  }
  return null
}

export default function EvidenceChart({ items, average }: { items: Item[]; average?: string }) {
  const charts = items.flatMap((item) => {
    const bars = toBars(item.value, average)
    const pct = item.value.match(/\+[\d.]+%/)?.[0]
    return bars ? [{ label: item.label, pct, bars }] : []
  })
  const tiles = items.filter((item) => !toBars(item.value, average))

  return (
    <div className="mt-4 space-y-4">
      {charts.length > 0 && (
        <div className={`grid gap-2 sm:gap-4 ${charts.length === 3 ? 'grid-cols-3' : 'grid-cols-1'}`}>
          {charts.map(({ label, pct, bars }) => {
            const max = Math.max(...bars.map((b) => b.size))
            return (
              <figure key={label} className="flex flex-col rounded-2xl border border-line/70 bg-bg/60 p-2 text-center sm:p-4">
                <figcaption className="min-h-8 font-sans text-[11px] leading-tight text-body sm:text-sm">{label}</figcaption>
                {pct && <p className="font-sans text-sm font-bold text-metric sm:text-lg">{pct}</p>}
                <div className="mt-2 flex items-end gap-1.5 sm:gap-4">
                  {bars.map((bar) => (
                    <div key={bar.name} className="flex-1 font-sans">
                      <p className="text-[11px] font-bold text-metric sm:text-sm">{bar.text}</p>
                      <div className="mt-1 flex h-32 items-end justify-center">
                        <div
                          className={`w-full max-w-16 rounded-t-md ${bar.name === 'Now' || bar.name === 'Average' ? 'bg-accent' : 'bg-accent-2'}`}
                          style={{ height: `${(bar.size / max) * 100}%` }}
                        />
                      </div>
                      <p className="mt-1 text-[10px] text-body sm:text-xs">{bar.name}</p>
                    </div>
                  ))}
                </div>
              </figure>
            )
          })}
        </div>
      )}
      {charts.some((c) => c.bars[0].name === 'Before*') && (
        <p className="font-sans text-[11px] text-body">*Before is calculated from the reported growth %.</p>
      )}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {tiles.map(({ label, value }) => (
          <div key={label} className="rounded-2xl border border-line/70 bg-bg/60 p-3">
            <p className="font-sans text-base font-bold text-metric">{value}</p>
            <p className="mt-0.5 font-sans text-[11px] text-body">{label}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
