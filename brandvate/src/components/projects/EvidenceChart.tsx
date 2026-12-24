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
      { name: 'Now', text: `${growth[1]} (+${growth[2]}%)`, size: now },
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
    return bars ? [{ label: item.label, bars }] : []
  })
  const tiles = items.filter((item) => !toBars(item.value, average))

  return (
    <div className="mt-4 space-y-4">
      {charts.map(({ label, bars }) => {
        const max = Math.max(...bars.map((b) => b.size))
        return (
          <figure key={label} className="rounded-2xl border border-line/70 bg-bg/60 p-3">
            <figcaption className="font-sans text-xs text-body">{label}</figcaption>
            <div className="mt-2 flex items-end gap-3">
              {bars.map((bar) => (
                <div key={bar.name} className="flex-1 text-center font-sans">
                  <p className="text-xs font-bold text-metric">{bar.text}</p>
                  <div className="mt-1 flex h-24 items-end justify-center">
                    <div
                      className={`w-full max-w-16 rounded-t-md ${bar.name === 'Now' || bar.name === 'Average' ? 'bg-accent' : 'bg-accent-2'}`}
                      style={{ height: `${(bar.size / max) * 100}%` }}
                    />
                  </div>
                  <p className="mt-1 text-[11px] text-body">{bar.name}</p>
                </div>
              ))}
            </div>
          </figure>
        )
      })}
      {charts.some((c) => c.bars[0].name === 'Before*') && (
        <p className="font-sans text-[11px] text-body">*Before is calculated from the reported growth %.</p>
      )}
      <div className="grid grid-cols-2 gap-3">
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
