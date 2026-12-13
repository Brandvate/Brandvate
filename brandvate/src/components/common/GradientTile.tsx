interface GradientTileProps {
  label?: string
  className?: string
}

export default function GradientTile({ label, className = '' }: GradientTileProps) {
  return (
    <div
      aria-hidden="true"
      className={`relative overflow-hidden bg-[#008080] ${className}`}
    >
      <span className="absolute bottom-3 left-4 select-none whitespace-nowrap font-black uppercase leading-none text-white/25 text-2xl md:text-4xl">
        {label}
      </span>
    </div>
  )
}
