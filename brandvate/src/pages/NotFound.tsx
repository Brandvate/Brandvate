import usePageTitle from '../hooks/usePageTitle'
import GradientButton from '../components/common/GradientButton'

export default function NotFound() {
  usePageTitle('Page Not Found')

  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center gap-8 px-5 text-center">
      <h1 className="hero-heading font-black uppercase leading-tight [font-size:clamp(5rem,22vw,260px)]">404</h1>
      <p className="font-light uppercase tracking-wide text-fg opacity-60">This page does not exist</p>
      <GradientButton to="/">Back Home</GradientButton>
    </section>
  )
}
