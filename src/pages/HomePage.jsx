import Hero from '../components/Hero.jsx'
import TopProducts from '../components/TopProducts.jsx'
import PromoBanner from '../components/PromoBanner.jsx'
import Reveal from '../components/Reveal.jsx'

export default function HomePage() {
  return (
    <>
      <Hero />
      <TopProducts />
      <Reveal>
        <PromoBanner />
      </Reveal>
    </>
  )
}
