"use client"
import { AnimatePresence } from 'framer-motion'
import { BookingProvider } from '@/lib/state/booking-context'

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <BookingProvider>
      <AnimatePresence mode="wait" initial={true}>
        {children}
      </AnimatePresence>
    </BookingProvider>
  )
}


