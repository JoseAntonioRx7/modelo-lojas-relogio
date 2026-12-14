import { WatchFilm } from '../../components/watch/WatchFilm'
import { MovementSection } from '../../components/home/MovementSection'
import { Craftsmanship } from '../../components/home/Craftsmanship'
import { CollectionShowcase, CtaSection, MaisonTeaser, SpecsSection } from '../../components/home/HomeSections'
import { useSeo } from '../../utils/seo'

export default function Home() {
  useSeo({})
  return (
    <>
      <WatchFilm />
      <MovementSection />
      <Craftsmanship />
      <CollectionShowcase />
      <SpecsSection />
      <MaisonTeaser />
      <CtaSection />
    </>
  )
}
