import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import SearchBar from '@/components/SearchBar'
import FeaturedProperties from '@/components/FeaturedProperties'
import Services from '@/components/Services'
import About from '@/components/About'
import Testimonials from '@/components/Testimonials'
import CTA from '@/components/CTA'
import Footer from '@/components/Footer'
import WhatsAppFloat from '@/components/WhatsAppFloat'

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <SearchBar />
      <FeaturedProperties />
      <Services />
      <About />
      <Testimonials />
      <CTA />
      <Footer />
      <WhatsAppFloat />
    </main>
  )
}
