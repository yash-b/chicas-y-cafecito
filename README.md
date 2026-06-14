# Chicas y Cafecito

Chicas y Cafecito is a community website for Latinas in Orange County, focused on intentional connection through events, book club gatherings, cafecito meetups, and community care.

Live website: [www.chicasycafecito.com](https://www.chicasycafecito.com)

## Project Overview

This project is built with Next.js, React, and TypeScript using the App Router. The site presents the Chicas y Cafecito brand, mission, events, book club, interest form, donation information, and upcoming merch preview.

The current site includes:

- Home page with hero messaging, upcoming events, book club preview, and Instagram/gallery placeholder.
- About page with mission, values, founder section, team placeholders, and origin story placeholders.
- Events page with upcoming and past community events.
- Book Club page with past reads, upcoming book club events, and event detail modals.
- Shop page with coming-soon merch preview and interest form.
- Donate page with community support copy and placeholders for donation media/widget.
- Join flow that opens the Chicas y Cafecito interest form modal.
- Footer links for Instagram, TikTok, Partiful, and email.
- Temporary private review access gate for business-approved reviewers.

## Tech Stack

- Next.js 16
- React 19
- TypeScript
- CSS modules/files organized by route and component
- React Icons
- Next.js App Router

## Project Structure

```text
src/
  app/
    about/              About page content and styles
    bookclub/           Book club page, shelf component, and styles
    components/         Shared UI components
    data/               Centralized event data
    donate/             Donation page
    events/             Events page
    join/               Join modal launcher route
    review-access/      Temporary private review access page
    shop/               Shop coming-soon page
    globals.css         Global app styles
    layout.tsx          Root layout and metadata
    page.tsx            Home page
  lib/
    reviewAccess.ts     Temporary review access cookie/token helpers
  styles/
    reset.css           CSS reset
    utilities.css       Shared utility styles
    variables.css       Brand colors and shared tokens
```

## Key Components

- `ClientLayout` wraps the app with shared providers and navigation.
- `NavBar` provides desktop and mobile navigation.
- `Hero` contains the home page hero and mailing list modal trigger.
- `PopupModal` powers the multi-step interest form.
- `EventsSection` shows featured upcoming events on the home page.
- `EventDetailsModal` displays event details and RSVP guidance.
- `EventMetaBadges` displays event type and pricing tags.
- `BookClub` and `BookShelf` support the home and book club experiences.
- `Footer` contains brand copy and social/contact links.
- `HomeVantaBackground` wraps pages with the shared background treatment.

## Content Management

Event content currently lives in `src/app/data/eventData.ts`. The file centralizes event names, dates, images, locations, pricing labels, event types, descriptions, and RSVP URLs so the UI components can stay simple.

Several areas are intentionally prepared for final business content:

- About page team member bios and headshots
- About page origin story copy
- Donation image/widget
- Shop form integration
- RSVP URLs
- Instagram/gallery integration

## Temporary Review Lock

The site currently includes a temporary private access gate for business-approved reviewers.

Relevant files:

- `middleware.ts`
- `src/app/review-access/page.tsx`
- `src/app/review-access/ReviewAccess.css`
- `src/lib/reviewAccess.ts`

The access password should be configured in deployment as:

```env
REVIEW_ACCESS_PASSWORD=your-review-password
```

Once the site is approved, remove the review gate by deleting the files above and removing the `/review-access` navbar exception from `src/app/components/ClientLayout.tsx`.

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open the local site:

```text
http://localhost:3000
```

Build for production:

```bash
npm run build
```

Start the production server:

```bash
npm run start
```

## Available Scripts

- `npm run dev` starts the local development server.
- `npm run build` creates a production build.
- `npm run start` starts the production server.
- `npm run prod` builds and starts the app on port 3001.
- `npm run lint` runs ESLint.

## Notes

The app uses the Poppins font through `next/font/google`, so production builds need network access to fetch the font during build time unless the font setup is changed.
