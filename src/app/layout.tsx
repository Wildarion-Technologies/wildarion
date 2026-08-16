import type { Metadata } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'WILDARION ADVERTISEMENTS | Premium Transit Media',
  description: 'South India\'s fastest-growing auto-rickshaw advertising network. Premium digital & vinyl ad placements across 50+ cities.',
  keywords: 'auto advertising, auto rickshaw ads, Bangalore advertising, Chennai advertising, Tamil Nadu ads, transit media',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="antialiased bg-[#0a0a0a] text-neutral-100">{children}</body>
    </html>
  )
}