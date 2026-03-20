import HeroSection from './components/HeroSection'
import VideoSection from './components/VideoSection'
import ArrowTilesSection from './components/ArrowTilesSection'
import RewiredSection from './components/RewiredSection'
import AgentSection from './components/AgentSection'
import FeaturedTestimonial from './components/FeaturedTestimonial'
import HowFindHelps from './components/HowFindHelps'
import ServicesSection from './components/ServicesSection'
import Footer from './components/Footer'
import Navbar from './components/Navbar'

export default function App() {
  return (
    <main className="bg-black min-h-screen">
      <Navbar />
      <HeroSection />
      <VideoSection />
      <ArrowTilesSection />
      <RewiredSection />
      <AgentSection />
      <FeaturedTestimonial />
      <HowFindHelps />
      <ServicesSection />
      <Footer />
    </main>
  )
}
