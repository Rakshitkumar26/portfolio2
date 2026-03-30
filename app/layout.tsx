import type { Metadata } from 'next'
import { Playfair_Display, Space_Mono, DM_Sans } from 'next/font/google'
import './globals.css'
import MagneticCursor from '@/components/ui/MagneticCursor'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800', '900'],
  style: ['normal', 'italic'],
})

const spaceMono = Space_Mono({
  subsets: ['latin'],
  variable: '--font-space-mono',
  display: 'swap',
  weight: ['400', '700'],
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Jordan Vale — Design Engineer',
  description:
    'Design engineer crafting deliberate digital experiences. Specialising in motion, systems thinking, and the space between design and engineering.',
  keywords: ['design engineer', 'frontend', 'motion design', 'React', 'TypeScript'],
  authors: [{ name: 'Jordan Vale' }],
  openGraph: {
    title: 'Jordan Vale — Design Engineer',
    description: 'I craft digital things that feel inevitable.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${spaceMono.variable} ${dmSans.variable}`}>
      <body className="bg-cream text-ink font-sans antialiased overflow-x-hidden">
        <MagneticCursor />
        {children}
      </body>
    </html>
  )
}
