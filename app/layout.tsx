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
  metadataBase: new URL('https://rakshit.works'),
  title: 'Rakshit Kumar - Software Engineer',
  description:
    'Portfolio of Rakshit Kumar, a software engineer building enterprise dashboards, healthcare platforms, provider portals, and product-focused web experiences.',
  keywords: ['Rakshit Kumar', 'software engineer', 'frontend', 'React', 'Next.js', 'enterprise web apps'],
  authors: [{ name: 'Rakshit Kumar' }],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Rakshit Kumar - Software Engineer',
    description: 'Enterprise product work across healthcare, admin systems, fintech, and modern web experiences.',
    url: 'https://rakshit.works',
    siteName: 'Rakshit Kumar Portfolio',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rakshit Kumar - Software Engineer',
    description: 'Enterprise product work across healthcare, admin systems, fintech, and modern web experiences.',
  },
  category: 'technology',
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
