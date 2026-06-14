'use client'

import { useEffect } from 'react'

import { useJoinModal } from '@/app/components/Popup/JoinModalContext'

export default function JoinPage() {
  const { openJoinModal } = useJoinModal()

  useEffect(() => {
    openJoinModal()
  }, [openJoinModal])

  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        padding: '2rem',
      }}
    >
      <p style={{ maxWidth: '32rem', textAlign: 'center' }}>
        Opening the Chicas y Cafecito interest form. If it does not appear,
        refresh this page and try again.
      </p>
    </main>
  )
}
