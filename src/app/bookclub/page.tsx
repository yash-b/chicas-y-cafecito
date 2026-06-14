'use client'

import { useState } from 'react'
import Image from 'next/image'

import EventDetailsModal from '@/app/components/EventDetailsModal/EventDetailsModal'
import EventMetaBadges from '@/app/components/EventMetaBadges/EventMetaBadges'
import type { EventEntry } from '@/app/data/eventData'
import { bookClubUpcomingEvents } from '@/app/data/eventData'

import Footer from '@/app/components/Footer/Footer'
import HomeVantaBackground from '@/app/components/HomeVantaBackground/HomeVantaBackground'

import BookShelf from './BookShelf'
import './BookClubPage.css'

const booksRead = [
  {
    id: 1,
    title: 'The House on Mango Street',
    author: 'Sandra Cisneros',
    tone: 'coral',
  },
  {
    id: 2,
    title: 'Of Women and Salt',
    author: 'Gabriela Garcia',
    tone: 'rose',
  },
  {
    id: 3,
    title: 'In the Time of the Butterflies',
    author: 'Julia Alvarez',
    tone: 'tan',
  },
  {
    id: 4,
    title: 'Mexican Gothic',
    author: 'Silvia Moreno-Garcia',
    tone: 'brown',
  },
  {
    id: 5,
    title: 'Olga Dies Dreaming',
    author: 'Xochitl Gonzalez',
    tone: 'pink',
  },
  {
    id: 6,
    title: 'I Am Not Your Perfect Mexican Daughter',
    author: 'Erika L. Sanchez',
    tone: 'coral',
  },
  {
    id: 7,
    title: 'The Inheritance of Orquidea Divina',
    author: 'Zoraida Cordova',
    tone: 'rose',
  },
  {
    id: 8,
    title: 'The Poet X',
    author: 'Elizabeth Acevedo',
    tone: 'tan',
  },
  {
    id: 9,
    title: 'Furia',
    author: 'Yamile Saied Mendez',
    tone: 'brown',
  },
  {
    id: 10,
    title: 'Crying in the Bathroom',
    author: 'Erika L. Sanchez',
    tone: 'pink',
  },
  {
    id: 11,
    title: 'The Hacienda',
    author: 'Isabel Canas',
    tone: 'coral',
  },
  {
    id: 12,
    title: 'Afterlife',
    author: 'Julia Alvarez',
    tone: 'rose',
  },
]

export default function BookClubPage() {
  const [selectedEvent, setSelectedEvent] = useState<EventEntry | null>(null)

  return (
    <HomeVantaBackground>
      <main>
        <section className="bookclub-page-hero">
          <div className="bookclub-page-content">
            <p className="bookclub-page-label">Monthly Reads</p>
            <h1>Join The Book Club</h1>
            <p className="bookclub-page-description">
              Books bring us together. Join the club, grab your copy, and meet
              chicas who love a good story and a cafecito chat. We read books
              by Black, Indigenous, and People of Color authors and support
              small businesses in the community.
            </p>
          </div>

          <div className="bookclub-page-image">
            <Image
              src="/images/bookclub.jpg"
              alt="Chicas y Cafecito book club gathering"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </section>

        <section className="books-read-section">
          <div className="books-read-header">
            <div>
              <p>Our Shelf</p>
              <h2>Books We Have Read So Far</h2>
            </div>

            <div className="books-read-count">
              <strong>{booksRead.length}</strong>
              <span>Books Read</span>
            </div>
          </div>

          <BookShelf books={booksRead} />
        </section>

        <section className="bookclub-events-section">
          <div className="bookclub-events-header">
            <p>Save The Date</p>
            <h2>Upcoming Book Club Events</h2>
          </div>

          <div className="bookclub-events-grid">
            {bookClubUpcomingEvents.map((event) => (
              <article className="bookclub-event-card" key={event.id}>
                <div className="bookclub-event-image">
                  <Image
                    src={event.image}
                    alt={event.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>

                <div className="bookclub-event-content">
                  <EventMetaBadges
                    priceType={event.priceType}
                    eventType={event.eventType}
                  />
                  <p>{event.date}</p>
                  <h3>{event.name}</h3>
                  <button type="button" onClick={() => setSelectedEvent(event)}>
                    Learn More
                  </button>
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
