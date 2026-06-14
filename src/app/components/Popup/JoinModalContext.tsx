'use client'

import { createContext, ReactNode, useContext, useState } from 'react'
import { useEffect } from 'react'

import PopupModal from './PopupModal'

type JoinModalContextValue = {
  openJoinModal: () => void
  closeJoinModal: () => void
  isJoinModalOpen: boolean
}

const JoinModalContext = createContext<JoinModalContextValue | null>(null)

type JoinModalProviderProps = {
  children: ReactNode
}

export function JoinModalProvider({ children }: JoinModalProviderProps) {
  const [joinOpen, setJoinOpen] = useState(false)
  
  const openJoinModal = () => {
    setJoinOpen(true)
  }

  const closeJoinModal = () => setJoinOpen(false)

  useEffect(() => {
    const handleNativeOpen = (event: Event) => {
      const target = event.target as HTMLElement | null
      if (!target) return

      const trigger = target.closest('[data-open-join-modal]')
      if (!trigger) return

      event.preventDefault()
      setJoinOpen(true)
    }

    document.addEventListener('click', handleNativeOpen, true)
    document.addEventListener('touchstart', handleNativeOpen, true)

    return () => {
      document.removeEventListener('click', handleNativeOpen, true)
      document.removeEventListener('touchstart', handleNativeOpen, true)
    }
  }, [])

  return (
    <JoinModalContext.Provider
      value={{
        openJoinModal,
        closeJoinModal,
        isJoinModalOpen: joinOpen,
      }}
    >
      {children}

      <PopupModal
        isOpen={joinOpen}
        onClose={closeJoinModal}
      />
    </JoinModalContext.Provider>
  )
}

export function useJoinModal() {
  const context = useContext(JoinModalContext)

  if (!context) {
    throw new Error('useJoinModal must be used inside JoinModalProvider')
  }

  return context
}
