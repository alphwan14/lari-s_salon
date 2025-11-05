import type { Metadata } from 'next'
import './globals.css'
import { Inter } from 'next/font/google'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { WhatsAppFab } from '@/components/WhatsAppFab'
import { Providers } from '@/components/providers/Providers'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: "Lari's Salon | Premium Hair Salon in Mombasa, Kenya",
  description: 'Professional hair styling, braiding, treatments & beauty services at Lari\'s Salon Mombasa. Book online for hairstyles, haircuts, coloring, and hair care.',
  keywords: 'hair salon Mombasa, hairstyles Kenya, hair braiding, hair treatments, beauty salon, hair styling, Lari Salon Mombasa',
  metadataBase: new URL('https://lari-s-salon.vercel.app'),
  openGraph: {
    title: "Lari's Salon | Premium Hair Salon in Mombasa",
    description: 'Professional hair styling, braiding, treatments & beauty services. Book your appointment online today.',
    url: 'https://lari-s-salon.vercel.app',
    siteName: "Lari's Salon",
    type: 'website',
    images: [
      {
        url: '/web-app-manifest-512x512.png',
        width: 512,
        height: 512,
        alt: "Lari's Salon - Professional Hair Styling",
      },
    ],
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    apple: [
      { url: '/apple-touch-icon.png' },
    ],
    other: [
      {
        rel: 'apple-touch-icon-precomposed',
        url: '/apple-touch-icon.png',
      },
    ],
  },
  manifest: '/site.webmanifest',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="google-site-verification" content="D9h8qRAfBDA-dhJpE62MgpcCPE4_zqwb3daEgi5VQB0" />
      </head>
      <body className={inter.className}>
        <Providers>
          <Navbar />
          {children}
          <Footer />
          <WhatsAppFab />
        </Providers>
      </body>
    </html>
  )
}