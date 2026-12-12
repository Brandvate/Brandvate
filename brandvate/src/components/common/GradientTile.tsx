interface GradientTileProps {
  hue: number
  label?: string
  className?: string
}

export default function GradientTile({ hue, label, className = '' }: GradientTileProps) {
  return (
    <div
      aria-hidden="true"
      className={`relative overflow-hidden ${className}`}
      style={{ background: `linear-gradient(135deg, hsl(${hue} 85% 58%), hsl(${(hue + 70) % 360} 80% 28%))` }}
    >
      <span className="absolute bottom-3 left-4 select-none whitespace-nowrap font-black uppercase leading-none text-white/25 [font-size:clamp(1.5rem,5vw,4rem)]">
        {label}
      </span>
    </div>
  )
}
