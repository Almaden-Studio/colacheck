import type { Metadata } from 'next'
import localFont from 'next/font/local'
import './globals.css'
import { Analytics } from '@vercel/analytics/next'

// The font files come from npm packages, not from Google at build time: Google
// sometimes answers with links that this Next.js version can't read, and the
// build then fails.
const outfit = localFont({
  src: '../node_modules/@fontsource-variable/outfit/files/outfit-latin-wght-normal.woff2',
  variable: '--font-display',
  display: 'swap',
  weight: '300 700',
})

const inter = localFont({
  src: '../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2',
  variable: '--font-body',
  display: 'swap',
  weight: '400 600',
})

const jetbrains = localFont({
  src: '../node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2',
  variable: '--font-mono',
  display: 'swap',
  weight: '400 500',
})

const cormorant = localFont({
  src: '../node_modules/@fontsource-variable/cormorant-garamond/files/cormorant-garamond-latin-wght-normal.woff2',
  variable: '--font-label',
  display: 'swap',
  weight: '400 600',
  adjustFontFallback: 'Times New Roman',
})

export const metadata: Metadata = {
  title: 'COLACheck — TTB Label Pre-Screening',
  description: 'Check your beverage alcohol label against federal TTB labeling requirements in 27 CFR before you file. Every finding cited to the regulation behind it.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable} ${jetbrains.variable} ${cormorant.variable}`}>
      <body className="bg-ground font-sans text-ink antialiased">
        {children}
        {/* Vercel's page counter only works on Vercel. */}
        {!process.env.CLOUDFLARE_BUILD && <Analytics />}
      </body>
    </html>
  )
}
