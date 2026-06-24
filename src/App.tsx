import Navigation from "@/components/Navigation"
import HeroSection from "@/components/HeroSection"
import ProjectOverview from "@/components/ProjectOverview"
import Challenge from "@/components/Challenge"
import Solution from "@/components/Solution"
import FeaturesGrid from "@/components/FeaturesGrid"
import ShipmentTimeline from "@/components/ShipmentTimeline"
import DashboardPreview from "@/components/DashboardPreview"
import TechStack from "@/components/TechStack"
import ResultsImpact from "@/components/ResultsImpact"
import ProjectGallery from "@/components/ProjectGallery"
import CallToAction from "@/components/CallToAction"
import Footer from "@/components/Footer"

function App() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 antialiased">
      <Navigation />
      <main>
        <HeroSection />
        <ProjectOverview />
        <Challenge />
        <Solution />
        <FeaturesGrid />
        <ShipmentTimeline />
        <DashboardPreview />
        <TechStack />
        <ResultsImpact />
        <ProjectGallery />
        <CallToAction />
      </main>
      <Footer />
    </div>
  )
}

export default App
