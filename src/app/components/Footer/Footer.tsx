import './Footer.css'
import { FaTiktok, FaInstagram, FaCalendarAlt, FaEnvelope } from 'react-icons/fa'

export default function Footer() {
  return (
    <footer className="footer">

      <div className="footer-top">

        <div className="footer-brand">
          <img
            src="/icons/logo.png"
            alt="Chicas y Cafecito logo"
            className="footer-brand-logo"
          />

          <div className="footer-brand-copy">
            <h3>Chicas y Cafecito</h3>

            <p>
              Community for Latinas
              in Orange County.
            </p>
          </div>
        </div>

         <div className="footer-socials">
          <a
            href="https://www.instagram.com/chicasycafecito/"
            className="footer-social-instagram"
            title="Chicas y Cafecito Insta"
            target="_blank"
            rel="noreferrer"
          >
            <FaInstagram />
          </a>

          <a
            href="https://www.tiktok.com/@chicasycafecito"
            title="Chicas y Cafecito TikTok"
            target="_blank"
            rel="noreferrer"
          >
            <FaTiktok />
          </a>

          <a
            href="https://partiful.com/u/HCPPrVnrBaMSWOMOpKgn"
            title="Chicas y Cafecito Partiful"
            target="_blank"
            rel="noreferrer"
          >
            <FaCalendarAlt  />
          </a>

          <a
            href="mailto:hello@chicasycafecito.com"
            title="Email Chicas y Cafecito"
          >
            <FaEnvelope />
          </a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © 2026 Chicas y Cafecito.
          All rights reserved.
        </p>
      </div>

    </footer>
  )
}
