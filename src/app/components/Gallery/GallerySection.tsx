'use client'

import Script from 'next/script'

import './GallerySection.css'

const ELFSIGHT_WIDGET_ID = 'e95c399f-295a-4c5d-9344-d0142b36d95a'
const hasWidgetId = ELFSIGHT_WIDGET_ID.trim().length > 0

export default function GallerySection() {
  return (
    <section className="gallery-section">
      <div className="gallery-section-header">
        <p>From Instagram</p>
        <h2>Community Gallery</h2>
        <p className="gallery-section-description">
          A little window into our cafecitos, book club moments, and the
          community we are building together.
        </p>
      </div>

      <div className="gallery-embed-shell">
        {hasWidgetId ? (
          <>
            <Script
              src="https://static.elfsight.com/platform/platform.js"
              strategy="afterInteractive"
            />
            <div
              className={`elfsight-app-${ELFSIGHT_WIDGET_ID} gallery-elfsight-widget`}
              data-elfsight-app-lazy
            />
          </>
        ) : (
          <div className="gallery-placeholder">
            <h3>Instagram Grid Ready</h3>
            <p>
              Add your Elfsight widget ID in
              {' '}
              <code>GallerySection.tsx</code>
              {' '}
              and your Instagram post grid will appear here.
            </p>
            <ol className="gallery-placeholder-steps">
              <li>Create an Instagram Feed widget in Elfsight.</li>
              <li>Set the layout to a grid inside Elfsight.</li>
              <li>Paste the widget ID into this component.</li>
            </ol>
          </div>
        )}
      </div>
    </section>
  )
}
