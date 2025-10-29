"use client"
import products from '@/data/products.json'
import Image from 'next/image'
import { Section } from '@/components/Section'
import { Card, CardContent, CardHeader } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { useBooking } from '@/lib/state/booking-context'
import { useState } from 'react'

const categories = Array.from(new Set(products.map(p => p.category)))

export default function ShopPage() {
  const { addToCart, total } = useBooking()
  const [category, setCategory] = useState<string | 'All'>('All')

  const list = products.filter(p => category === 'All' || p.category === category)

  return (
    <main>
      <Section title="Hair & Accessories Shop" subtitle="Add products to your booking">
        <div className="mb-6 flex flex-wrap items-center gap-3">
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="rounded-2xl border border-black/10 px-4 py-2 text-sm">
            <option>All</option>
            {categories.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map(p => (
            <Card key={p.id} className="overflow-hidden">
              <CardHeader>
                <div className="relative h-48 w-full overflow-hidden rounded-xl">
                  <Image src={p.image} alt={p.name} fill className="object-cover" />
                </div>
              </CardHeader>
              <CardContent className="space-y-2">
                <h3 className="font-semibold">{p.name}</h3>
                <p className="text-sm text-gray-600">{p.brand}</p>
                <p className="text-sm font-medium">KES {p.price.toLocaleString()}</p>
                <Button onClick={() => addToCart({ id: p.id, name: p.name, price: p.price, quantity: 1, image: p.image })}>
                  Add to Booking
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="sticky bottom-4 mt-8 flex items-center justify-between rounded-2xl border border-black/10 bg-white px-4 py-3 shadow-soft">
          <p className="text-sm">Total: <span className="font-semibold">KES {total.toLocaleString()}</span></p>
          <a href="/booking" className="btn-primary">Proceed to Booking</a>
        </div>
      </Section>
    </main>
  )
}


