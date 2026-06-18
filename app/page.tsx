import { HeroSection } from "@/components/sections/hero"
import { ServicesSection } from "@/components/sections/services"
import { StatsSection } from "@/components/sections/stats"
import { WhySection } from "@/components/sections/why-choose"
import { BeforeAfterSection } from "@/components/sections/before-after"
import { TestimonialsSection } from "@/components/sections/testimonials"
import { FAQSection } from "@/components/sections/faq"
import { CTASection } from "@/components/sections/cta"

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <StatsSection />
      <WhySection />
      <BeforeAfterSection />
      <TestimonialsSection />
      <FAQSection />
      <CTASection />
    </>
  )
}