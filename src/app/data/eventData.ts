import type { EventType, PriceType } from '@/app/components/EventMetaBadges/EventMetaTypes'

export type EventEntry = {
  id: number
  slug: string
  name: string
  date: string
  image: string
  imageAlt: string
  location: string
  priceType: PriceType
  priceLabel: string
  eventType: EventType
  eventTypeLabel: string
  description: string
  rsvpUrl: string
}

// Centralized event content keeps the UI simple today and maps cleanly to a
// future CMS document shape later, including Sanity.

export const homeUpcomingEvents: EventEntry[] = [
  {
    id: 1,
    slug: 'coffee-connections',
    name: 'Coffee & Connections',
    date: 'June 12, 2026',
    image: '/images/event1.png',
    imageAlt: 'Chicas y Cafecito coffee meetup',
    location: 'Orange County, CA',
    priceType: 'free',
    priceLabel: 'Free',
    eventType: 'community',
    eventTypeLabel: 'Community Event',
    description:
      'A relaxed community meetup designed for easy conversation, new friendships, and a warm start for anyone joining us for the first time.',
    rsvpUrl: '#',
  },
  {
    id: 2,
    slug: 'sunset-beach-meetup',
    name: 'Sunset Beach Meetup',
    date: 'June 18, 2026',
    image: '/images/event2.png',
    imageAlt: 'Beach meetup at sunset',
    location: 'Newport Beach, CA',
    priceType: 'free',
    priceLabel: 'Free',
    eventType: 'community',
    eventTypeLabel: 'Community Event',
    description:
      'An evening by the water for connection, conversation, and a little joy at golden hour with the Chicas y Cafecito community.',
    rsvpUrl: '#',
  },
  {
    id: 3,
    slug: 'latina-founder-brunch',
    name: 'Latina Founder Brunch',
    date: 'June 25, 2026',
    image: '/images/event3.jpg',
    imageAlt: 'Latina founder brunch gathering',
    location: 'Costa Mesa, CA',
    priceType: 'paid',
    priceLabel: 'Paid',
    eventType: 'community',
    eventTypeLabel: 'Community Event',
    description:
      'A brunch gathering for thoughtful networking, honest conversation, and building relationships with other Latinas creating bold things.',
    rsvpUrl: '#',
  },
]

export const socialUpcomingEvents: EventEntry[] = [...homeUpcomingEvents]

export const socialPastEvents: EventEntry[] = [
  {
    id: 4,
    slug: 'book-club-social',
    name: 'Book Club Social',
    date: 'May 16, 2026',
    image: '/images/bookclub.jpg',
    imageAlt: 'Book club social gathering',
    location: 'Irvine, CA',
    priceType: 'free',
    priceLabel: 'Free',
    eventType: 'bookclub',
    eventTypeLabel: 'Book Club Event',
    description:
      'A community-centered book club social where members gathered for conversation, reflection, and a cozy check-in around the current read.',
    rsvpUrl: '#',
  },
  {
    id: 5,
    slug: 'cafecito-meetup',
    name: 'Cafecito Meetup',
    date: 'April 19, 2026',
    image: '/images/event1.png',
    imageAlt: 'Cafecito meetup with community members',
    location: 'Santa Ana, CA',
    priceType: 'free',
    priceLabel: 'Free',
    eventType: 'community',
    eventTypeLabel: 'Community Event',
    description:
      'A casual meetup that created space for familiar faces and new introductions over cafecito, laughter, and community care.',
    rsvpUrl: '#',
  },
  {
    id: 6,
    slug: 'community-brunch',
    name: 'Community Brunch',
    date: 'March 22, 2026',
    image: '/images/event3.jpg',
    imageAlt: 'Community brunch event',
    location: 'Long Beach, CA',
    priceType: 'paid',
    priceLabel: 'Paid',
    eventType: 'community',
    eventTypeLabel: 'Community Event',
    description:
      'A slower-paced brunch gathering focused on conversation, belonging, and making room for connection across different parts of the community.',
    rsvpUrl: '#',
  },
]

export const bookClubUpcomingEvents: EventEntry[] = [
  {
    id: 7,
    slug: 'june-book-club-meetup',
    name: 'June Book Club Meetup',
    date: 'June 20, 2026',
    image: '/images/bookclub.jpg',
    imageAlt: 'June book club meetup',
    location: 'Fullerton, CA',
    priceType: 'free',
    priceLabel: 'Free',
    eventType: 'bookclub',
    eventTypeLabel: 'Book Club Event',
    description:
      'A cozy discussion night centered on the current monthly read, thoughtful conversation, and space to connect with fellow readers.',
    rsvpUrl: '#',
  },
  {
    id: 8,
    slug: 'coffee-pages-conversation',
    name: 'Coffee, Pages & Conversation',
    date: 'July 18, 2026',
    image: '/images/event1.png',
    imageAlt: 'Coffee and conversation for book club',
    location: 'Anaheim, CA',
    priceType: 'paid',
    priceLabel: 'Paid',
    eventType: 'bookclub',
    eventTypeLabel: 'Book Club Event',
    description:
      'A smaller-format book club gathering for coffee, reflection, and deeper conversation around favorite lines and themes from the month.',
    rsvpUrl: '#',
  },
  {
    id: 9,
    slug: 'summer-reading-social',
    name: 'Summer Reading Social',
    date: 'August 15, 2026',
    image: '/images/event3.jpg',
    imageAlt: 'Summer reading social event',
    location: 'Orange, CA',
    priceType: 'free',
    priceLabel: 'Free',
    eventType: 'bookclub',
    eventTypeLabel: 'Book Club Event',
    description:
      'A celebratory reading social that blends book club energy with a more open community atmosphere for conversation and connection.',
    rsvpUrl: '#',
  },
]
