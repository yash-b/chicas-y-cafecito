import Image from 'next/image'
import { FaLinkedinIn } from 'react-icons/fa'

import Footer from '@/app/components/Footer/Footer'
import HomeVantaBackground from '@/app/components/HomeVantaBackground/HomeVantaBackground'

import './About.css'

const values = [
  {
    title: 'Intentionality',
    body: 'We lead with purpose and care in everything we do, from books to gatherings to team energy.',
  },
  {
    title: 'Belonging',
    body: 'We create welcoming, safe spaces where every Latina feels seen, celebrated, and included.',
  },
  {
    title: 'Cultura',
    body: 'We honor our roots through language, traditions, storytelling, and celebration.',
  },
  {
    title: 'Growth',
    body: 'We nurture personal and collective growth through conversation, connection, and future scholarship opportunities.',
  },
  {
    title: 'Joy',
    body: 'We center joy as an act of resistance through laughter, food, dancing, and community care.',
  },
]

const teamMembers = [
  {
    name: 'Name Placeholder',
    role: 'Role / Title',
    city: 'Orange County, CA',
    bio: 'This is placeholder copy for a team member bio. Use this space to share who they are, the kind of energy they bring to Chicas y Cafecito, and how they contribute to building community. Keep the final version warm, specific, and grounded in their voice and lived experience.',
    linkedinUrl: '#',
    funFact: 'Fun fact goes here.',
  },
  {
    name: 'Name Placeholder',
    role: 'Role / Title',
    city: 'Los Angeles, CA',
    bio: 'This is placeholder copy for a team member bio. You can include how they found the community, what they care about most, and the kind of spaces they love creating. The final version should feel personal, thoughtful, and aligned with the welcoming tone of the site.',
    linkedinUrl: '#',
    funFact: 'Fun fact goes here.',
  },
  {
    name: 'Name Placeholder',
    role: 'Role / Title',
    city: 'Inland Empire, CA',
    bio: 'This is placeholder copy for a team member bio. It can mention their background, community interests, and the lens they bring to events, books, or operations. The goal is to make each person feel real and memorable while keeping the overall grid polished and easy to scan.',
    linkedinUrl: '#',
    funFact: 'Fun fact goes here.',
  },
  {
    name: 'Name Placeholder',
    role: 'Role / Title',
    city: 'Costa Mesa, CA',
    bio: 'This is placeholder copy for a team member bio. Use it to highlight the heart behind their work, what excites them about building with other Latinas, and how they help the organization grow. Aim for copy that feels genuine, generous, and community-centered.',
    linkedinUrl: '#',
    funFact: 'Fun fact goes here.',
  },
]

export default function AboutPage() {
  return (
    <HomeVantaBackground>
      <main className="about-page">
        <section className="about-hero">
          <div className="about-hero-copy">
            <p className="about-eyebrow">About Chicas y Cafecito</p>
            <h1>Mission, roots, and the people building this community.</h1>
            <p className="about-hero-description">
              We create intentional spaces where Latinas feel seen, supported,
              and connected through book clubs, community events, and community care.
            </p>
          </div>

          <div className="about-hero-image">
            <Image
              src="/images/hero.jpg"
              alt="Chicas y Cafecito community gathering"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </section>

        <section className="about-section">
          <div className="about-section-header">
            <p>Our Why</p>
            <h2>Mission &amp; Values</h2>
          </div>

          <div className="about-mission">
            <p className="about-kicker">Mission</p>
            <p className="about-mission-statement">
              We create intentional spaces where Latinas feel seen, supported,
              and connected through book clubs, community events, and community care.
            </p>
          </div>

          <div className="about-values-grid">
            {values.map((value) => (
              <article className="about-value-card" key={value.title}>
                <h3>{value.title}</h3>
                <p>{value.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="about-section">
          <div className="about-section-header">
            <p>Our Story</p>
            <h2>How We Started</h2>
          </div>

          <div className="about-story-card">
            <p>
              Placeholder text for now. This section can tell the story of how the community began,
              what need it responded to, and the early moments that shaped its direction.
            </p>
            <p>
              It can also speak to how the vision evolved from a small idea into a growing space for
              friendship, culture, and intentional gathering.
            </p>
          </div>
        </section>

        <section className="about-section about-founder-section">
          <div className="about-section-header">
            <p>Leadership</p>
            <h2>Meet the Founder</h2>
          </div>

          <div className="about-founder-grid">
            <div className="about-founder-image">
              <Image
                src="/images/bookclub.jpg"
                alt="Stephanie Lezama placeholder portrait"
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
              />
            </div>

            <div className="about-founder-copy">
              <h3>Stephanie Lezama</h3>
              <p>
                Hola chica, I&apos;m Stephanie, founder of Chicas y Cafecito.
                We&apos;re building spaces where Latinas can show up, make
                friends, and feel seen. Come to an event, join the book club,
                and stay for the cafecito.
              </p>
              <p>
                This community grew from a desire for deeper connection,
                cultural grounding, and spaces where Latinas can feel genuinely
                welcomed. The vision is simple and heartfelt: build something
                warm, intentional, and lasting.
              </p>
            </div>
          </div>
        </section>

        <section className="about-section">
          <div className="about-section-header">
            <p>The People Behind It</p>
            <h2>Meet the Team</h2>
            <p className="about-team-intro">
              We&apos;re a volunteer-led crew who believe in community care and
              cute agendas. Meet the chicas behind the scenes.
            </p>
          </div>

          <div className="about-team-grid">
            {teamMembers.map((member, index) => (
              <article className="about-team-card" key={`${member.name}-${index}`}>
                <div className="about-team-headshot">
                  <div className="about-team-headshot-inner">
                    <span>Headshot Placeholder</span>
                  </div>
                </div>

                <div className="about-team-meta">
                  <div>
                    <h3>{member.name}</h3>
                    <p className="about-team-role">{member.role}</p>
                    <p className="about-team-city">{member.city}</p>
                  </div>

                  <a
                    href={member.linkedinUrl}
                    className="about-team-link"
                    aria-label={`${member.name} LinkedIn`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <FaLinkedinIn />
                  </a>
                </div>

                <p className="about-team-bio">{member.bio}</p>

                <p className="about-team-funfact">
                  <strong>Fun fact:</strong> {member.funFact}
                </p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </HomeVantaBackground>
  )
}
