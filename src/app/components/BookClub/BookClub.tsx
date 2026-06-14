'use client'

import { useJoinModal } from '@/app/components/Popup/JoinModalContext'

import './BookClub.css'

export default function BookClub() {
  const { openJoinModal } = useJoinModal()

  return (
    <section className="bookclub-section">

      <div className="bookclub-image">
        <img
          src="/images/bookclub.jpg"
          alt="Book Club"
        />
      </div>

      <div className="bookclub-content">

        <p className="bookclub-label">
          Monthly Reads
        </p>

        <h2>
          Our Book Club
        </h2>

        <p className="bookclub-description">
          A space for meaningful conversations,
          intentional connection, and stories that
          bring our community together.
        </p>

        <div className="bookclub-join-wrap">
          <button
            type="button"
            className="bookclub-join-btn"
            data-open-join-modal
            onClick={openJoinModal}
            onTouchStart={openJoinModal}
            onPointerDown={openJoinModal}
          >
            Join The Club
          </button>
          <input
            type="checkbox"
            className="bookclub-join-toggle"
            aria-label="Open join form"
            onChange={(e) => {
              if (!e.target.checked) return
              e.target.checked = false
              openJoinModal()
            }}
          />
        </div>

      </div>

    </section>
  )
}
