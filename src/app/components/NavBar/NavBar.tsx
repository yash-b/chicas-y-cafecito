'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { HiMenu, HiX } from 'react-icons/hi'
import { useJoinModal } from '@/app/components/Popup/JoinModalContext'

import './NavBar.css'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { openJoinModal } = useJoinModal()
  const pathname = usePathname()

  const handleJoinOpen = () => {
    setMenuOpen(false)
    openJoinModal()
  }

  const getNavLinkClass = (href: string) => {
    if (href === '/') {
      return undefined
    }

    const isActive = pathname === href || pathname.startsWith(`${href}/`)

    return isActive ? 'nav-link-active' : undefined
  }

  return (
    <nav className="navbar">

      <div className="logo">
        <Link href="/" className="logo-link" onClick={() => setMenuOpen(false)}>
          <img src="icons/logo.png" alt="Chicas y Cafecito" className="logo-img" />
        </Link>
      </div>

      <input
        id="mobile-menu-toggle"
        className="mobile-menu-toggle"
        type="checkbox"
        aria-label={menuOpen ? 'Close main menu' : 'Open main menu'}
        aria-expanded={menuOpen}
        aria-controls="main-menu"
        checked={menuOpen}
        onChange={(e) => setMenuOpen(e.target.checked)}
      />

      <label className="mobile-menu-btn" htmlFor="mobile-menu-toggle">
        <HiMenu className="menu-icon menu-icon-open" aria-hidden="true" />
        <HiX className="menu-icon menu-icon-close" aria-hidden="true" />
      </label>

      <div
        id="main-menu"
        className={`nav-links ${
          menuOpen ? 'active' : ''
        }`}
      >
        <Link href="/" className={getNavLinkClass('/')} onClick={() => setMenuOpen(false)}>HOME</Link>
        <Link href="/about" className={getNavLinkClass('/about')} onClick={() => setMenuOpen(false)}>ABOUT US</Link>
        <Link href="/events" className={getNavLinkClass('/events')} onClick={() => setMenuOpen(false)}>EVENTS</Link>
        <Link href="/bookclub" className={getNavLinkClass('/bookclub')} onClick={() => setMenuOpen(false)}>BOOK CLUB</Link>
        <Link href="/shop" className={getNavLinkClass('/shop')} onClick={() => setMenuOpen(false)}>SHOP</Link>
        <Link href="/donate" className={getNavLinkClass('/donate')} onClick={() => setMenuOpen(false)}>DONATE</Link>
        <Link href="/resources" className={getNavLinkClass('/resources')} onClick={() => setMenuOpen(false)}>RESOURCES</Link>
        <button
          type="button"
          className="nav-join-btn"
          data-open-join-modal
          onClick={handleJoinOpen}
          onTouchStart={handleJoinOpen}
          onPointerDown={handleJoinOpen}
        >
          JOIN US
        </button>
        <input
          type="checkbox"
          className="mobile-join-toggle"
          aria-label="Open join form"
          onChange={(e) => {
            if (!e.target.checked) return
            e.target.checked = false
            handleJoinOpen()
          }}
        />
      </div>

      {/* <div className="nav-spacer" /> */}

    </nav>
  )
}
