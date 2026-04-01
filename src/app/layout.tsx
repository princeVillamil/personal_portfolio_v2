import type { Metadata } from 'next'
import { Bebas_Neue, DM_Sans } from 'next/font/google'
import { Providers } from '@/components/layout/Providers'
import { NavBar } from '@/components/layout/NavBar'
import { NavOverlay } from '@/components/layout/NavOverlay'

import './globals.css'

const display = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
})

const bodyFont = DM_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://yourname.dev'),
  title: {
    default: 'Jeffrey Villamil — Software Engineer',
    template: '%s | Jeffrey Villamil',
  },
  description:
    'Software engineer and CS student. Personal experiments, notes, and writing.',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://yourname.dev',
    siteName: 'Jeffrey Villamil',
    images: [{ url: '/og-default.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    creator: '@yourhandle',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${display.variable} ${bodyFont.variable}`}
    >
      <body className="bg-background text-foreground font-body antialiased">
        <Providers>
          <NavBar />
          <NavOverlay />
          <main className="">{children}</main>
        </Providers>
      </body>
    </html>
  )
}
