import './globals.css'
import { Poppins } from 'next/font/google'
import ClientLayout from '@/app/components/ClientLayout'
import type { Metadata, Viewport } from 'next'

export const metadata: Metadata = {
  title: 'Chicas y Cafecito',
  description: 'Intentional community for Latinas in OC',
  formatDetection: {
    telephone: false,
    date: false,
    email: false,
    address: false,
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-poppins',
})

export default function RootLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={poppins.variable}>
      <body>
        <ClientLayout>
          {children}
        </ClientLayout>
      </body>
    </html>
  )
}
