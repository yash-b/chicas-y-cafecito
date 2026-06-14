import Link from 'next/link'
import Image from 'next/image'
import Footer from '@/app/components/Footer/Footer'
import HomeVantaBackground from '@/app/components/HomeVantaBackground/HomeVantaBackground'

import './not-found.css'

export default function NotFound() {
  return (
    <HomeVantaBackground>
      <main className="not-found-page">
        <div className="not-found-image">
          <Image
            src="/images/bookclub.jpg"
            alt="Chicas y Cafecito community table"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>

        <section className="not-found-content">
          <p className="not-found-label">404 Error</p>
          <h1>Oops, this page stepped out for cafecito.</h1>
          <p className="not-found-description">
            The page you are looking for does not exist or may have been moved.
            Come back home and keep exploring Chicas y Cafecito.
          </p>

          <Link href="/" className="not-found-link">
            Back Home
          </Link>
        </section>
      </main>

      <Footer />
    </HomeVantaBackground>
  )
}
