import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Ticker } from '@/components/layout/Ticker'
import { Hero } from '@/components/sections/Hero'
import { AboutSection } from '@/components/sections/AboutSection'
import { FeaturedSection } from '@/components/sections/FeaturedSection'
import { PricingSection } from '@/components/sections/PricingSection'
import { SizeGuideSection } from '@/components/sections/SizeGuideSection'
import { CatalogSection } from '@/components/sections/CatalogSection'

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Ticker />
        <AboutSection />
        <FeaturedSection />
        <PricingSection />
        <SizeGuideSection />
        <CatalogSection />
      </main>
      <Footer />
    </>
  )
}
