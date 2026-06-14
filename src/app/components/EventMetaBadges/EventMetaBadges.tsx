'use client'

import { FaBookOpen, FaDollarSign, FaGift, FaUsers } from 'react-icons/fa'
import type { EventType, PriceType } from './EventMetaTypes'

import './EventMetaBadges.css'

type EventMetaBadgesProps = {
  priceType: PriceType
  eventType: EventType
  className?: string
}

const priceConfig = {
  free: {
    icon: FaGift,
    label: 'Free event',
  },
  paid: {
    icon: FaDollarSign,
    label: 'Paid event',
  },
}

const eventConfig = {
  bookclub: {
    icon: FaBookOpen,
    label: 'Book club event',
  },
  community: {
    icon: FaUsers,
    label: 'Community event',
  },
}

export default function EventMetaBadges({
  priceType,
  eventType,
  className,
}: EventMetaBadgesProps) {
  const PriceIcon = priceConfig[priceType].icon
  const EventIcon = eventConfig[eventType].icon

  return (
    <div className={`event-meta-badges ${className ?? ''}`.trim()}>
      <span className="event-meta-badge" title={priceConfig[priceType].label} aria-label={priceConfig[priceType].label}>
        <PriceIcon aria-hidden="true" />
      </span>
      <span className="event-meta-badge" title={eventConfig[eventType].label} aria-label={eventConfig[eventType].label}>
        <EventIcon aria-hidden="true" />
      </span>
    </div>
  )
}
