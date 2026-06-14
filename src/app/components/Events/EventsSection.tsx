'use client'

import { useState } from 'react'
import Link from 'next/link'

import EventDetailsModal from '@/app/components/EventDetailsModal/EventDetailsModal'
import EventMetaBadges from '@/app/components/EventMetaBadges/EventMetaBadges'
import type { EventEntry } from '@/app/data/eventData'
import { homeUpcomingEvents } from '@/app/data/eventData'

import './Events.css'

export default function EventsSection() {
  const [selectedEvent, setSelectedEvent] = useState<EventEntry | null>(null)

  return (
    <section className="events-section">

      <div className="section-header">
        <p>Community Gatherings</p>
        <h2>Upcoming Events</h2>
      </div>

      <div className="events-grid">

        {homeUpcomingEvents.map((event) => (
          <div
            className="event-card"
            key={event.id}
          >
            <div className="event-image">
              <img
                src={event.image}
                alt={event.imageAlt}
              />
            </div>

            <div className="event-content">
              <EventMetaBadges
                priceType={event.priceType}
                eventType={event.eventType}
              />

              <h3>{event.name}</h3>

              <p>{event.date}</p>

              <button type="button" onClick={() => setSelectedEvent(event)}>
                Learn More
              </button>
            </div>
          </div>
        ))}

      </div>

      <div className="events-cta">
        <Link href="/events" className="events-cta-link">
          View All Events
        </Link>
      </div>

      <EventDetailsModal
        event={selectedEvent}
        onClose={() => setSelectedEvent(null)}
      />

    </section>
  )
}
