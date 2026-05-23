import PageHeader from '../components/PageHeader.jsx'
import BakerFeature from '../components/BakerFeature.jsx'
import CraftStory from '../components/CraftStory.jsx'
import OurCraft from '../components/OurCraft.jsx'

export default function CraftPage() {
  return (
    <>
      <PageHeader
        kicker="How we bake"
        title="Our Craft"
        subtitle="Nine years on 100 Feet Road. Slow-fermented dough, stone-milled flour, hands at sunrise. Here's what that actually means."
        bgImage="craft-1.jpg"
      />
      <BakerFeature />
      <CraftStory />
      <OurCraft />
    </>
  )
}
