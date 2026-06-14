'use client'

import { useEffect, useRef, useState } from 'react'
import { HiX } from 'react-icons/hi'
import { FaCalendarAlt, FaInstagram, FaTiktok } from 'react-icons/fa'
import { createPortal } from 'react-dom'

import './Popup.css'

type PopupModalProps = {
  isOpen: boolean
  onClose: () => void
}

const cities = ['Orange', 'Anaheim', 'Irvine', 'Costa Mesa', 'Tustin', 'Los Angeles', 'Placentia', 'Fullerton', 'Santa Ana', 'Long Beach', 'Newport', 'Riverside', 'Other']
const roots = ['Bolivia', 'Brazil', 'Chile', 'Colombia', 'Costa Rica', 'Cuba', 'Dominican Republic', 'Ecuador', 'El Salvador', 'Guatemala', 'Haiti', 'Honduras', 'Mexico', 'Nicaragua', 'Panama', 'Paraguay', 'Peru', 'Puerto Rico', 'Uruguay', 'Venezuela', 'Argentina', 'Other']
const zodiacSigns = ['Aries: March 21 - April 19', 'Taurus: April 20 - May 20', 'Gemini: May 21 - June 21', 'Cancer: June 22 - July 22', 'Leo: July 23 - August 22', 'Virgo: August 23 - September 22', 'Libra: September 23 - October 23', 'Scorpio: October 24 - November 21', 'Sagittarius: November 22 - December 21', 'Capricorn: December 22 - January 19', 'Aquarius: January 20 - February 18', 'Pisces: February 19 - March 20']
const politicalValues = ['Liberal - I believe in progressive change, social justice, and government support for communities.', 'Moderate - I see value in both progressive and conservative ideas and prefer a balanced approach.', 'Conservative - I believe in tradition, personal responsibility, and limited government intervention.', 'Libertarian - I value personal freedom, free markets, and minimal government involvement.', 'Not politically engaged - I do not strongly identify with any political stance.', 'Other:']
const ageRanges = ['20-29', '30-35', '36-40', '41-50', '51+']
const mostUsedChannels = ['Instagram', 'Email', 'Neither only text']
const preferredContacts = ['Email', 'Social Media', 'WhatsApp', 'Text Message']
const bestDays = ['Thursday', 'Friday', 'Saturday', 'Sunday']
const bestTimes = ['Morning (8am - 11am)', 'Afternoon (12pm - 4pm)', 'Evening (5pm - 9pm)']
const socialEnergy = ['Extroverted - I gain energy from being around people and love social interactions.', 'Introverted - I recharge best with alone time and prefer smaller, meaningful interactions.']
const socialSettings = ['I easily start conversations and enjoy meeting new people.', 'I prefer to join conversations rather than start them.', 'I wait for others to initiate conversations and prefer listening.', 'I usually keep to myself in social settings.']
const eventTypes = ['Movie Nights (Movie Theatre)', 'Dinner Nights (Restaurant)', 'Happy Hour (Bar)', 'Cooking Classes', 'Dancing', 'Book Club Small Group', 'Book Club Large Group', 'Other:']
const eventFees = ['25 $ and under', '30$ - 40 $', 'Will only attend free events', 'Other:']
const joiningPurposes = ['Friendships', 'Reading new Books', 'Building community', 'Events']
const discoverySources = ['Instagram', 'Tiktok', 'Other']

export default function PopupModal({ isOpen, onClose }: PopupModalProps) {
  const [step, setStep] = useState(0)
  const [submitted, setSubmitted] = useState(false)
  const formRef = useRef<HTMLFormElement>(null)
  const scrollAreaRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!isOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return
    scrollAreaRef.current?.scrollTo({ top: 0 })
  }, [isOpen, step, submitted])

  const closeModal = () => {
    setStep(0)
    setSubmitted(false)
    onClose()
  }

  const goToNextStep = () => {
    if (!formRef.current?.reportValidity()) return
    setStep(2)
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)
  }

  if (!isOpen) return null

  const modalContent = (
    <div className="popup-overlay">
      <div
        className={`popup-modal ${submitted ? 'popup-modal-success' : ''}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="popup-close" onClick={closeModal} role="button">
          <HiX aria-hidden="true" />
        </div>

        {submitted ? (
          <div className="popup-scroll-area popup-scroll-area-success" ref={scrollAreaRef}>
            <div className="popup-success">
            <p className="popup-label">Submitted</p>
            <h2>Gracias, amiga.</h2>
            <p>
              Your interest form has been submitted. We will reach out to you shortly.
              <br></br>
              <br></br>
              Please note that it can take up to a month for applications to be reviewed.
              <br></br>
              <br></br>
              Joining something new can
              feel a little intimidating, but we all start somewhere. No matter
              where you are or how you are feeling, we are so glad you took this
              step and we would love to welcome you in.
            </p>

            <button type="button" className="popup-button" onClick={closeModal}>
              Close
            </button>
            </div>
          </div>
        ) : (
          <div className="popup-scroll-area" ref={scrollAreaRef}>
            <h2>
              {step === 0 && 'Chicas y Cafecito Interest Form'}
              {step === 1 && 'Let\'s get to know each other Amiga!'}
              {step === 2 && 'Book Club + Events'}
            </h2>

        <form className="popup-form" ref={formRef} onSubmit={handleSubmit}>
          {step === 0 && (
            <div className="popup-step popup-intro-step active">
              <p className="popup-intro-tagline">
                Fostering a community where Latinas belong, build friendships,
                feel safe, and understood.
              </p>

              <div className="popup-intro-copy">
                <p>
                  Welcome to Chicas y Cafecito! Thank you for your interest in
                  joining our comunidad. Before we make things official, we need
                  to ensure that you align with our mission and goals. This
                  little survey is just to get to know you better and see what
                  you are interested in.
                </p>

                <p>
                  This community was born from my time in grad school when I
                  felt a strong need to connect with my roots and find other
                  amazing Latinas to build community with. It is so important to
                  have a place where we can come together, create friendships,
                  and know we are not alone.
                </p>

                <p>
                  Here, we focus on social events, our book club, and
                  conversations about the issues that matter most to us. For our
                  book club, we love reading books by POC authors and always do
                  our best to support small businesses.
                </p>

                <p>
                  If you are feeling shy or nervous, that is totally okay.
                  Joining something new can feel a little intimidating, but we
                  all start somewhere. No matter where you are or how you are
                  feeling, we would love for you to join us, amiga.
                </p>

                <p>
                  To be part of the group, just fill out the form below. Your
                  input means so much to us!
                </p>

                <p><i>
                  Quick note: Our community is open to all women and those who
                  identify as such.
                </i></p>

                <p>
                  With so much love,<br />
                  <strong>Stephanie</strong>
                </p>

                <p>
                  <strong>To Get Involved:</strong><br />
                  Please fill out the form to actively participate with us.
                </p>

                <div className="popup-socials-block">
                  <p><strong>Stay Connected:</strong></p>
                  <div className="popup-socials">
                    <a
                      href="https://www.instagram.com/chicasycafecito/"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Instagram"
                      title="Chicas y Cafecito Insta"
                    >
                      <FaInstagram />
                    </a>
                    <a
                      href="https://www.tiktok.com/@chicasycafecito"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="TikTok"
                      title="Chicas y Cafecito TikTok"
                    >
                      <FaTiktok />
                    </a>
                    <a
                      href="https://partiful.com/u/HCPPrVnrBaMSWOMOpKgn"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Partiful"
                      title="Chicas y Cafecito Partiful"
                    >
                      <FaCalendarAlt />
                    </a>
                  </div>
                </div>
              </div>

              <div className="popup-actions popup-actions-right">
                <button type="button" className="popup-button" onClick={() => setStep(1)}>
                  Begin
                </button>
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="popup-step active">
              <div className="popup-form-grid">
                <label>Hello Amiga! What is your Full Name? <span>*</span><input type="text" required /></label>
                <label>Where are you coming from? <span>*</span><select required defaultValue=""><option value="" disabled>Select a city</option>{cities.map((city) => <option key={city}>{city}</option>)}</select></label>
                <label>Email (Email we can contact) <span>*</span><input type="email" required /></label>
                <label>Phone Number (We can text) <span>*</span><input type="tel" required /></label>
                <label>What are your roots? <span>*</span><select required defaultValue=""><option value="" disabled>Select your roots</option>{roots.map((root) => <option key={root}>{root}</option>)}</select></label>
                <label>What is your Zodiac sign <span>*</span><select required defaultValue=""><option value="" disabled>Select your sign</option>{zodiacSigns.map((sign) => <option key={sign}>{sign}</option>)}</select></label>
                <label>Age Range <span>*</span><select required defaultValue=""><option value="" disabled>Select an age range</option>{ageRanges.map((range) => <option key={range}>{range}</option>)}</select></label>
                <label>Instagram Handle <span>*</span><input type="text" required placeholder="@chicasycafecito" /></label>
              </div>

              <label>Which of the following best describes your political values? <span>*</span><select required defaultValue=""><option value="" disabled>Choose the one that aligns most with your beliefs</option>{politicalValues.map((value) => <option key={value}>{value}</option>)}</select></label>

              <fieldset><legend>What do you use more? <span>*</span></legend><div className="popup-choice-grid">{mostUsedChannels.map((channel) => <label className="popup-choice" key={channel}><input type="radio" name="most-used-channel" required />{channel}</label>)}</div></fieldset>
              <fieldset><legend>Preferred method of contact? <span>*</span></legend><div className="popup-choice-grid">{preferredContacts.map((contact) => <label className="popup-choice" key={contact}><input type="radio" name="preferred-contact" required />{contact}</label>)}</div></fieldset>
              <fieldset><legend>Best Days that work for you <span>*</span></legend><div className="popup-choice-grid popup-choice-grid-compact">{bestDays.map((day) => <label className="popup-choice" key={day}><input type="checkbox" name="best-days" />{day}</label>)}</div></fieldset>
              <fieldset><legend>Best times that work for you <span>*</span></legend><div className="popup-choice-grid">{bestTimes.map((time) => <label className="popup-choice" key={time}><input type="checkbox" name="best-times" />{time}</label>)}</div></fieldset>
              <fieldset><legend>How would you describe your social energy? <span>*</span></legend><div className="popup-choice-stack">{socialEnergy.map((energy) => <label className="popup-choice" key={energy}><input type="radio" name="social-energy" required />{energy}</label>)}</div></fieldset>
              <fieldset><legend>How do you typically engage in social settings? <span>*</span></legend><div className="popup-choice-stack">{socialSettings.map((setting) => <label className="popup-choice" key={setting}><input type="radio" name="social-setting" required />{setting}</label>)}</div></fieldset>

              <div className="popup-actions">
                <button type="button" className="popup-button popup-button-secondary" onClick={() => setStep(0)}>
                  Back
                </button>

                <button type="button" className="popup-button" onClick={goToNextStep}>
                  Next
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="popup-step active">
              <label>Why are you interested in joining us? <span>*</span><textarea required rows={4} /></label>

              <fieldset><legend>Are you currently in school <span>*</span></legend><div className="popup-choice-grid popup-choice-grid-compact"><label className="popup-choice"><input type="radio" name="currently-in-school" required />Yes</label><label className="popup-choice"><input type="radio" name="currently-in-school" required />No</label></div></fieldset>
              <fieldset><legend>Events: What type of events are you looking for? <span>*</span></legend><div className="popup-choice-grid">{eventTypes.map((type) => <label className="popup-choice" key={type}><input type="checkbox" name="event-types" />{type}</label>)}</div></fieldset>
              <fieldset><legend>What is the maximum fee you would be comfortable paying to attend a social event? <span>*</span></legend><div className="popup-choice-grid">{eventFees.map((fee) => <label className="popup-choice" key={fee}><input type="radio" name="event-fee" required />{fee}</label>)}</div></fieldset>
              <fieldset><legend>What is your main purpose for joining Chicas y Cafecito? <span>*</span></legend><div className="popup-choice-grid">{joiningPurposes.map((purpose) => <label className="popup-choice" key={purpose}><input type="checkbox" name="joining-purpose" />{purpose}</label>)}</div></fieldset>
              <fieldset><legend>How did you find OC Chicas y Cafecito? <span>*</span></legend><div className="popup-choice-grid">{discoverySources.map((source) => <label className="popup-choice" key={source}><input type="radio" name="discovery-source" required />{source}</label>)}</div></fieldset>

              <label>What book themes are you interested in? <span>*</span><textarea required rows={3} /></label>
              <label>What are you looking for in book club?<textarea rows={3} /></label>
              <label>Any Questions or Comments? <span>*</span><textarea required rows={3} /></label>

              <label className="popup-consent">
                <input type="checkbox" name="consent" required />
                <span>
                  By checking this box, I confirm that I am 21 years or older and agree to receive email and text communications from Chicas y Cafecito regarding events, updates, and community information.
                  
                  I understand that photos and videos may be taken at events and consent to Chicas y Cafecito using my image, likeness, and/or voice for social media, marketing, website, and promotional purposes.
                  
                  I understand that Chicas y Cafecito may collect basic personal information for event registration, communication, and community safety. Chicas y Cafecito will make reasonable efforts to protect this information but is not responsible for third-party platforms, vendors, venues, or services used for event registration, communication, or participation.
                  
                  I acknowledge that my participation is voluntary and agree to these terms.
                </span>
              </label>

              <div className="popup-actions">
                <button type="button" className="popup-button popup-button-secondary" onClick={() => setStep(1)}>
                  Back
                </button>
                <button type="submit" className="popup-button">
                  Submit
                </button>
              </div>
            </div>
          )}
        </form>
          </div>
        )}
      </div>
    </div>
  )

  return createPortal(modalContent, document.body)
}
