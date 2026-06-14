'use client'

import Image from 'next/image'
import Link from 'next/link'
import { HiX } from 'react-icons/hi'
import { createPortal } from 'react-dom'
import { useEffect } from 'react'

import EventMetaBadges from '@/app/components/EventMetaBadges/EventMetaBadges'
import type { EventEntry } from '@/app/data/eventData'

import '../Popup/Popup.css'
import './EventDetailsModal.css'

type EventDetailsModalProps = {
  event: EventEntry | null
  onClose: () => void
}

export default function EventDetailsModal({ event, onClose }: EventDetailsModalProps) {
  useEffect(() => {
    if (!event) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [event])

  if (!event) return null

  return createPortal(
    <div className="popup-overlay">
      <div className="popup-modal event-details-modal">
        <div className="popup-close" onClick={onClose}>
          <HiX aria-hidden="true" />
        </div>

        <div className="event-details-grid">
          <div className="event-details-image">
            <Image
              src={event.image}
              alt={event.imageAlt}
              fill
              sizes="(max-width: 900px) 100vw, 40vw"
            />
          </div>

          <div className="event-details-copy">
            <p className="popup-label">Event Details</p>
            <h2>{event.name}</h2>

            <EventMetaBadges
              priceType={event.priceType}
              eventType={event.eventType}
              className="event-details-badges"
            />

            <dl className="event-details-list">
              <div>
                <dt>Date</dt>
                <dd>{event.date}</dd>
              </div>
              <div>
                <dt>Location</dt>
                <dd>{event.location}</dd>
              </div>
              <div>
                <dt>Event Type</dt>
                <dd>{event.eventTypeLabel}</dd>
              </div>
              <div>
                <dt>Event Price</dt>
                <dd>{event.priceLabel}</dd>
              </div>
            </dl>

            <p className="event-details-description">{event.description}</p>
          </div>

          <div className="event-details-footer">
            <p className="event-details-note">
              <strong>
                Please make sure you have submitted the{' '}
                <Link
                  href="/join"
                  target="_blank"
                  rel="noreferrer"
                  className="event-details-note-link"
                >
                  Join Us form
                </Link>{' '}
                first. It must be submitted and approved before you are able to
                join any event.
              </strong>
            </p>

            <div className="event-details-actions">
              <Link href={event.rsvpUrl} className="event-details-rsvp">
                RSVP
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  )
}
