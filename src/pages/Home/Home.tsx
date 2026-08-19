import {
  BrandStatement,
  EssentialProduct,
  HomeHero,
  ServicesSection,
} from '@/features/home'

export function Home() {
  return (
    <>
      <HomeHero />

      <BrandStatement />

      <EssentialProduct />

      <ServicesSection />
    </>
  )
}