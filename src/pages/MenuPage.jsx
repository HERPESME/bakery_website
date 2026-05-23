import PageHeader from '../components/PageHeader.jsx'
import ExploreMore from '../components/ExploreMore.jsx'
import FeaturedTreats from '../components/FeaturedTreats.jsx'

export default function MenuPage() {
  return (
    <>
      <PageHeader
        kicker="Today's Counter"
        title="Our Menu"
        subtitle="Six categories. Forty-odd things baked fresh every day. Walk in by 9 AM for the full set — most items are gone by 2 PM."
        bgImage="bread-1.jpg"
      />
      <ExploreMore />
      <FeaturedTreats />
    </>
  )
}
