import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Manrope, Geist_Mono } from 'next/font/google'
import './globals.css'

const cormorant = Cormorant_Garamond({
  variable: '--font-cormorant',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
})
const manrope = Manrope({
  variable: '--font-manrope',
  subsets: ['latin'],
})
const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Pink Dream Spa & Nails | Nail Salon in Tyler, TX',
  description:
    'Pink Dream Spa & Nails in Tyler, TX offers nails, pedicures, waxing, lashes, facials, and beauty services. Visit 4601 S Broadway Ave Ste A04A or call 430-435-7515.',
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#FFF8FC',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${manrope.variable} ${geistMono.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
