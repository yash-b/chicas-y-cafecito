'use client'

import { ReactNode } from 'react'
import Navbar from './NavBar/NavBar'
import { JoinModalProvider } from './Popup/JoinModalContext'

type ClientLayoutProps = {
  children: ReactNode
}

function ClientLayoutContent({ children }: ClientLayoutProps) {
  return (
    <>
      <Navbar />

      {children}
    </>
  )
}

export default function ClientLayout({ children }: ClientLayoutProps) {
  return (
    <JoinModalProvider>
      <ClientLayoutContent>
        {children}
      </ClientLayoutContent>
    </JoinModalProvider>
  )
}
