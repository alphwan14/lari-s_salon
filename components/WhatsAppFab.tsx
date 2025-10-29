"use client"
import { MessageCircle } from 'lucide-react'

export function WhatsAppFab() {
  return (
    <a
      href="https://wa.me/254700000000?text=Habari!%20Nataka%20kufanya%20booking%20kwa%20salon."
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-50 inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald text-white shadow-soft transition hover:brightness-95"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle />
    </a>
  )
}


