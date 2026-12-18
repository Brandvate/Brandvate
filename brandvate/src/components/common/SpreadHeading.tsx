interface SpreadHeadingProps {
  text: string
  className?: string
}

export default function SpreadHeading({ text, className = '' }: SpreadHeadingProps) {
  return (
    <h2
      aria-label={text}
      className={`flex w-full select-none flex-wrap items-center justify-center gap-x-[0.35em] py-1 text-center font-sans text-2xl font-bold uppercase leading-[1.2] tracking-[0.22em] text-accent sm:text-3xl ${className}`}
    >
      {[...text].map((char, i) => (
        <span key={i} aria-hidden="true">
          {char}
        </span>
      ))}
    </h2>
  )
}
