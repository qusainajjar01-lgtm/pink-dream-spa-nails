import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { Experience } from "@/components/experience"
import { Services } from "@/components/services"
import { Signature } from "@/components/signature"
import { Gallery } from "@/components/gallery"
import { About } from "@/components/about"
import { CallToAction } from "@/components/call-to-action"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"
import { MobileCallBar } from "@/components/mobile-call-bar"
import { PromotionPopupRotator } from "@/components/promotion-popup-rotator"

export default function Page() {
  return (
    <main className="relative overflow-x-hidden">
      <Navbar />
      <Hero />
      <Experience />
      <Services />
      <Signature />
      <Gallery />
      <About />
      <CallToAction />
      <Contact />
      <Footer />
      <div className="h-24 lg:hidden" aria-hidden="true" />
      <MobileCallBar />
      <PromotionPopupRotator />
    </main>
  )
}
