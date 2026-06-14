'use client'

import { useState } from 'react'
import Image from 'next/image'

import EventDetailsModal from '@/app/components/EventDetailsModal/EventDetailsModal'
import EventMetaBadges from '@/app/components/EventMetaBadges/EventMetaBadges'
import type { EventEntry } from '@/app/data/eventData'
import { socialPastEvents, socialUpcomingEvents } from '@/app/data/eventData'

import Footer from '@/app/components/Footer/Footer'
import HomeVantaBackground from '@/app/components/HomeVantaBackground/HomeVantaBackground'

import './Events.css'

export default function EventsPage() {
  const [selectedEvent, setSelectedEvent] = useState<EventEntry | null>(null)

  return (
    <HomeVantaBackground>
      <main>
        <section className="events-hero-page">
          <div className="events-hero-content">
            <p className="events-page-label">Community Gatherings</p>
            <h1>We Host Community Events</h1>
            <p className="events-hero-description">
              We host monthly gatherings across Orange County, from pilates y
              reggaeton and book swaps to cafecito meetups and more. Come solo
              or bring an amiga.
            </p>
          </div>

          <div className="events-hero-image">
            <Image
              src="/images/event2.png"
              alt="Chicas y Cafecito social event"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </section>

        <section className="events-list-section">
          <div className="events-list-header">
            <p>Save The Date</p>
            <h2>Upcoming Community Events</h2>
          </div>

          <div className="events-page-grid">
            {socialUpcomingEvents.map((event) => (
              <article className="events-page-card" key={event.id}>
                <div className="events-page-card-image">
                  <Image
                    src={event.image}
                    alt={event.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>

                <div className="events-page-card-content">
                  <EventMetaBadges
                    priceType={event.priceType}
                    eventType={event.eventType}
                  />
                  <p>{event.date}</p>
                  <h3>{event.name}</h3>
                  <button
                    type="button"
                    className="events-page-card-link"
                    onClick={() => setSelectedEvent(event)}
                  >
                    Learn More
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="events-list-section events-past-section">
          <div className="events-list-header">
            <p>Recent Memories</p>
            <h2>Past Social Events</h2>
          </div>

          <div className="events-page-grid">
            {socialPastEvents.map((event) => (
              <article className="events-page-card" key={event.id}>
                <div className="events-page-card-image">
                  <Image
                    src={event.image}
                    alt={event.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>

                <div className="events-page-card-content">
                  <EventMetaBadges
                    priceType={event.priceType}
                    eventType={event.eventType}
                  />
                  <p>{event.date}</p>
                  <h3>{event.name}</h3>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <EventDetailsModal
        event={selectedEvent}
        onClose={() => setSelectedEvent(null)}
      />

      <Footer />
    </HomeVantaBackground>
  )
}
