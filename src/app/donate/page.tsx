import Footer from '@/app/components/Footer/Footer'
import HomeVantaBackground from '@/app/components/HomeVantaBackground/HomeVantaBackground'

import './Donate.css'

export default function DonatePage() {
  return (
    <HomeVantaBackground>
      <main className="donate-page">
        <h1 className="donate-title">Thank you for supporting us.</h1>
        <p className="donate-intro">
          Your support funds venues, supplies, and scholarships so more chicas
          can join. Every gift helps.
        </p>

        <section className="donate-grid">
          <div className="donate-content">
            <h2>Who We Are</h2>

            <p>
              Chicas y Cafecito is a Latina-led community rooted in connection,
              culture, and care. What started as a small book club has grown
              into a space for Latinas across Orange County, the Inland Empire,
              and beyond to come together with intention.
            </p>

            <p>
              We host gatherings that bring us joy and healing — from book
              discussions and wellness events to picnics and community meetups.
              This is a space where Latinas feel seen, supported, and like they
              truly belong.
            </p>

            <p>
              We do this work from the heart and try to keep our events
              low-cost or free so they stay accessible. But to keep going, we
              need support. Donations help us cover tools like Canva and Slack,
              event supplies, accessible programming, and all the little things
              that keep this community running.
            </p>

            <p>
              If you believe in this space and what we are building, please
              consider donating. Your support helps us continue creating
              something beautiful and rooted in care.
            </p>

            <p>Thank you for being here with us.</p>
          </div>

          <aside className="donate-side-column">
            <div className="donate-photo-placeholder" aria-label="Community photo placeholder">
              <p>Community Photo Placeholder</p>
              <p>Add your donation/support image here.</p>
            </div>

            <div className="donate-widget-placeholder" aria-label="Donation widget placeholder">
              <p>Buy Me a Coffee Widget Placeholder</p>
              <p>Paste your embed code here when ready.</p>
            </div>
          </aside>
        </section>
      </main>

      <Footer />
    </HomeVantaBackground>
  )
}
