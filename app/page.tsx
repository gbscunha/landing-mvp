import {
  HeroSection,
  HowItWorksSection,
  BenefitsSection,
  TargetAudienceSection,
  TrustProofSection,
  CTASection,
  Footer,
} from '@/components/sections'

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      {/* <HowItWorksSection />
      <BenefitsSection />
      <TargetAudienceSection />
      <TrustProofSection /> */}
      <CTASection />
      <Footer />
    </main>
  )
}
