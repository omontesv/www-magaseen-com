import {
  BrandStatement,
  EssentialProduct,
  HomeCta,
  HomeHero,
  MarketsSection,
  ServicesSection,
} from '@/features/home'

export function Home() {
  return (
    <>
      <HomeHero />

      <BrandStatement />

      <EssentialProduct />

      <ServicesSection />

      <MarketsSection />

      <HomeCta />
    </>
  )
}