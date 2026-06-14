'use client'

import { ReactNode } from 'react'
import Navbar from './NavBar/NavBar'
import { JoinModalProvider } from './Popup/JoinModalContext'
import { usePathname } from 'next/navigation'

type ClientLayoutProps = {
  children: ReactNode
}

function ClientLayoutContent({ children }: ClientLayoutProps) {
  const pathname = usePathname()
  const isReviewAccessPage = pathname === '/review-access'

  return (
    <>
      {!isReviewAccessPage && <Navbar />}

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
