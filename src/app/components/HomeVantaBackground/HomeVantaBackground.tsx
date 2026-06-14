'use client'

import { ReactNode, useEffect, useRef } from 'react'

import './HomeVantaBackground.css'

type HomeVantaBackgroundProps = {
  children: ReactNode
}

type VantaEffect = {
  destroy: () => void
  resize?: () => void
}

type VantaOptions = {
  el: HTMLElement
  mouseControls: boolean
  touchControls: boolean
  gyroControls: boolean
  minHeight: number
  minWidth: number
  highlightColor: number
  midtoneColor: number
  lowlightColor: number
  baseColor: number
  blurFactor: number
  speed: number
  zoom: number
}

declare global {
  interface Window {
    THREE?: unknown
    VANTA?: {
      FOG: (options: VantaOptions) => VantaEffect
    }
  }
}

const scripts = [
  {
    id: 'three-r134',
    src: 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r134/three.min.js',
  },
  {
    id: 'vanta-fog',
    src: 'https://cdn.jsdelivr.net/npm/vanta@0.5.24/dist/vanta.fog.min.js',
  },
]

function loadScript(id: string, src: string) {
  return new Promise<void>((resolve, reject) => {
    const existingScript = document.getElementById(id) as HTMLScriptElement | null

    if (existingScript?.dataset.loaded === 'true') {
      resolve()
      return
    }

    if (existingScript) {
      existingScript.addEventListener('load', () => resolve(), { once: true })
      existingScript.addEventListener('error', () => reject(), { once: true })
      return
    }

    const script = document.createElement('script')
    script.id = id
    script.src = src
    script.async = true
    script.onload = () => {
      script.dataset.loaded = 'true'
      resolve()
    }
    script.onerror = () => reject()

    document.body.appendChild(script)
  })
}

export default function HomeVantaBackground({ children }: HomeVantaBackgroundProps) {
  const backgroundRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let effect: VantaEffect | undefined
    let isMounted = true
    let resizeObserver: ResizeObserver | undefined

    const handleResize = () => {
      effect?.resize?.()
    }

    async function initVanta() {
      await loadScript(scripts[0].id, scripts[0].src)
      await loadScript(scripts[1].id, scripts[1].src)

      if (!isMounted || !backgroundRef.current || !window.VANTA?.FOG) return

      effect = window.VANTA.FOG({
        el: backgroundRef.current,
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        minHeight: 200.00,
        minWidth: 200.00,
        highlightColor: 0xfc93c8,
        midtoneColor: 0xf73400,
        lowlightColor: 0xf7f2dd,
        baseColor: 0xfc93c8,
        blurFactor: 0.49,
        speed: 1.10,
        zoom: 1.50,
      })

      handleResize()

      if (backgroundRef.current?.parentElement) {
        resizeObserver = new ResizeObserver(() => {
          handleResize()
        })

        resizeObserver.observe(backgroundRef.current.parentElement)
      }
    }

    initVanta()
    window.addEventListener('resize', handleResize)

    return () => {
      isMounted = false
      window.removeEventListener('resize', handleResize)
      resizeObserver?.disconnect()
      effect?.destroy()
    }
  }, [])

  return (
    <div className="home-vanta-shell">
      <div className="home-vanta-bg" ref={backgroundRef} aria-hidden="true" />
      <div className="home-vanta-content">
        {children}
      </div>
    </div>
  )
}
