'use client'

import { useState } from 'react'
import './Hero.css'
import HeroMailingModal from './HeroMailingModal'

export default function Hero() {
  const [isMailingOpen, setIsMailingOpen] = useState(false)

  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <p className="hero-subtitle">
            Come Connect Chica
          </p>

          <h1>
            Events, book clubs,
            and spaces to connect
            in Orange County.
          </h1>

          <p className="hero-description">
            Hola chica, I&apos;m Stephanie, founder of Chicas y Cafecito.
            We&apos;re building spaces where Latinas can show up, make
            friends, and feel seen. Come to an event, join the book club,
            and stay for the cafecito.
          </p>

          <button
            type="button"
            className="hero-cta"
            onClick={() => setIsMailingOpen(true)}
          >
            Join Mailing List
          </button>
        </div>

        <div className="hero-image">
          <img
            src="/images/hero.jpg"
            alt="Community"
          />
        </div>
      </section>

      <HeroMailingModal
        isOpen={isMailingOpen}
        onClose={() => setIsMailingOpen(false)}
      />
    </>
  )
}
