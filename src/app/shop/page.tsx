import Footer from '@/app/components/Footer/Footer'
import HomeVantaBackground from '@/app/components/HomeVantaBackground/HomeVantaBackground'

import './Shop.css'

export default function ShopPage() {
  return (
    <HomeVantaBackground>
      <main className="shop-page">
        <h1 className="shop-title">Shop Coming Soon</h1>

        <section className="shop-grid">
          <div className="shop-content">
            <p className="shop-label">Merch Preview</p>
            <h2>Merch is on the way</h2>
            <p>
              We are getting ready to launch Chicas y Cafecito merch made with
              care and community in mind.
            </p>

            <ul className="shop-merch-list">
              <li>Tees</li>
              <li>Totes</li>
              <li>Bookmarkers</li>
              <li>Coffee Cups</li>
            </ul>
          </div>

          <aside className="shop-interest-card" aria-label="Mailing list interest form">
            <p className="shop-interest-title">Join the Mailing List</p>
            <p className="shop-interest-subtitle">
              Let us know what you would be interested in so we can gauge demand.
            </p>

            <form className="shop-interest-form">
              <label>
                Full Name
                <input type="text" placeholder="Your name" />
              </label>

              <label>
                Email
                <input type="email" placeholder="you@example.com" required />
              </label>

              <fieldset>
                <legend>What merch are you most excited for?</legend>
                <div className="shop-merch-choice-grid">
                  <label><input type="checkbox" name="merch-interest" /> Tees</label>
                  <label><input type="checkbox" name="merch-interest" /> Totes</label>
                  <label><input type="checkbox" name="merch-interest" /> Bookmarkers</label>
                  <label><input type="checkbox" name="merch-interest" /> Coffee Cups</label>
                </div>
              </fieldset>

              <button type="submit">Notify Me</button>
            </form>
          </aside>
        </section>
      </main>

      <Footer />
    </HomeVantaBackground>
  )
}
