interface SpreadHeadingProps {
  text: string
  className?: string
}

export default function SpreadHeading({ text, className = '' }: SpreadHeadingProps) {
  return (
    <h2
      aria-label={text}
      className={`flex w-full select-none justify-center tracking-widest font-sans text-xl font-bold uppercase leading-none text-[#2bb8b8] sm:text-2xl ${className}`}
    >
      {[...text].map((char, i) => (
        <span key={i} aria-hidden="true">
          {char}
        </span>
      ))}
    </h2>
  )
}
