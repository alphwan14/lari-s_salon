"use client"
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'

export type CartItem = {
  id: string
  name: string
  price: number
  quantity: number
  image?: string
}

export type SelectedService = {
  id: string
  name: string
  price: number
  durationMinutes: number
  image?: string
}

type BookingState = {
  cart: CartItem[]
  service?: SelectedService
  addToCart: (item: CartItem) => void
  removeFromCart: (id: string) => void
  clearCart: () => void
  setService: (service?: SelectedService) => void
  total: number
}

const BookingContext = createContext<BookingState | undefined>(undefined)

const STORAGE_KEY = 'laris_salon_booking_v1'

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([])
  const [service, setService] = useState<SelectedService | undefined>()

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw)
        setCart(parsed.cart ?? [])
        setService(parsed.service)
      }
    } catch {
      // ignore
    }
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ cart, service }))
    } catch {
      // ignore
    }
  }, [cart, service])

  const addToCart = (item: CartItem) => {
    setCart(prev => {
      const existing = prev.find(p => p.id === item.id)
      if (existing) {
        return prev.map(p => (p.id === item.id ? { ...p, quantity: p.quantity + item.quantity } : p))
      }
      return [...prev, item]
    })
  }

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(p => p.id !== id))
  }

  const clearCart = () => setCart([])

  const total = useMemo(() => cart.reduce((sum, i) => sum + i.price * i.quantity, 0), [cart])

  const value: BookingState = {
    cart,
    service,
    addToCart,
    removeFromCart,
    clearCart,
    setService,
    total
  }

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>
}

export function useBooking() {
  const ctx = useContext(BookingContext)
  if (!ctx) throw new Error('useBooking must be used within BookingProvider')
  return ctx
}


