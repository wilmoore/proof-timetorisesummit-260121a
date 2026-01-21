import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { MediaLogos } from './components/MediaLogos'
import { CelebrityTestimonials } from './components/CelebrityTestimonials'
import { BenefitsSection } from './components/BenefitsSection'
import { CTABanner } from './components/CTABanner'
import { StepIntoLife } from './components/StepIntoLife'
import { RiseUpSection } from './components/RiseUpSection'
import { UserTestimonials } from './components/UserTestimonials'
import { WhatYoullExperience } from './components/WhatYoullExperience'
import { WhyFree } from './components/WhyFree'
import { YourNextLevel } from './components/YourNextLevel'
import { FinalCTA } from './components/FinalCTA'
import { Footer } from './components/Footer'

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <MediaLogos />
        {/* Video section placeholder - the original uses an iframe embed */}
        <CelebrityTestimonials />
        <BenefitsSection />
        <CTABanner
          bgColor="bg-[#066381]"
          text="Tony's tools and strategies are backed by science and proven by millions worldwide. If you're willing to commit just 3 hours a day for 3 days, you will get a virtual front-row seat to the event for free."
        />
        <StepIntoLife />
        <RiseUpSection />
        <UserTestimonials />
        <WhatYoullExperience />
        <WhyFree />
        <YourNextLevel />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  )
}

export default App
