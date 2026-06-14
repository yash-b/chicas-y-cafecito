import Hero from '@/app/components/Hero/Hero'
import EventsSection from '@/app/components/Events/EventsSection'
import BookClub from '@/app/components/BookClub/BookClub'
import GallerySection from '@/app/components/Gallery/GallerySection'
import Footer from '@/app/components/Footer/Footer'
import HomeVantaBackground from '@/app/components/HomeVantaBackground/HomeVantaBackground'

export default function HomePage() {
  return (
    <HomeVantaBackground>
      <main>
        <Hero />
        <EventsSection />
        <BookClub />
        <GallerySection />
      </main>

      <Footer />
    </HomeVantaBackground>
  )
}
