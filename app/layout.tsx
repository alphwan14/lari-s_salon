import type { Metadata } from 'next'
import './globals.css'
import { Inter } from 'next/font/google'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { WhatsAppFab } from '@/components/WhatsAppFab'
import { Providers } from '@/components/providers/Providers'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: "Lari's Salon | Mombasa",
  description: 'Karibu Lari\'s Salon – Book hairstyles, shop hair & accessories, and meet our team.',
  icons: { icon: '/favicon.svg' },
  openGraph: {
    title: "Lari's Salon | Mombasa",
    description: 'Professional stylists, affordable pricing, and modern trends. Book your appointment today.',
    url: 'https://laris-salon.demo',
    siteName: "Lari's Salon",
    type: 'website'
  }
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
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


