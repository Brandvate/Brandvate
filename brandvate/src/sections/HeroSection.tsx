import BrandNetwork from '../components/common/BrandNetwork'
import { site } from '../data/site'

export default function HeroSection() {
  return (
    <section className="relative h-screen h-[100dvh] overflow-hidden bg-black">
      <h1 className="sr-only">{site.name}</h1>
      <BrandNetwork />
    </section>
  )
}
