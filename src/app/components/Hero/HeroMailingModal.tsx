'use client'

import { FormEvent, useEffect, useState } from 'react'
import { HiX } from 'react-icons/hi'
import { createPortal } from 'react-dom'

import '../Popup/Popup.css'
import './HeroMailingModal.css'

type HeroMailingModalProps = {
  isOpen: boolean
  onClose: () => void
}

export default function HeroMailingModal({ isOpen, onClose }: HeroMailingModalProps) {
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (!isOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [isOpen])

  useEffect(() => {
    if (isOpen) return
    setSubmitted(false)
  }, [isOpen])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)
  }

  if (!isOpen) return null

  return createPortal(
    <div className="popup-overlay">
      <div className={`popup-modal hero-mailing-modal ${submitted ? 'hero-mailing-modal-success' : ''}`}>
        <div className="popup-close" onClick={onClose}>
          <HiX aria-hidden="true" />
        </div>

        {submitted ? (
          <div className="hero-mailing-success">
            <p className="popup-label">You&apos;re In</p>
            <h2>Thanks for joining the list.</h2>
            <p>
              We&apos;ll send updates on events, book club gatherings, and what&apos;s coming up next for Chicas y Cafecito.
            </p>
            <button type="button" className="popup-button" onClick={onClose}>
              Close
            </button>
          </div>
        ) : (
          <>
            <p className="popup-label">Stay Connected</p>
            <h2>Join the mailing list</h2>
            <p className="hero-mailing-copy">
              Get first dibs on upcoming events, book club updates, and community news.
            </p>

            <form className="popup-form hero-mailing-form" onSubmit={handleSubmit}>
              <div className="hero-mailing-fields">
                <label>
                  Name
                  <input type="text" name="name" />
                </label>
                <label>
                  Email <span>*</span>
                  <input type="email" name="email" required />
                </label>
              </div>

              <div className="hero-mailing-actions">
                <button type="submit" className="popup-button">
                  Join List
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>,
    document.body
  )
}
