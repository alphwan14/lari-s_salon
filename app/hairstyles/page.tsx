"use client"
import styles from '@/data/styles.json'
import { Section } from '@/components/Section'
import Image from 'next/image'
import { Card, CardContent, CardHeader, Badge } from '@/components/ui/Card'
import { useMemo, useState } from 'react'
import { formatPrice } from '@/utils/formatPrice'

const types = Array.from(new Set(styles.map(s => s.type)))

export default function HairstylesPage() {
  const [query, setQuery] = useState('')
  const [type, setType] = useState<string | 'All'>('All')
  const [maxPrice, setMaxPrice] = useState<number>(0)

  const maxAvailable = useMemo(() => Math.max(...styles.map(s => s.price)), [])

  const filtered = useMemo(() => {
    return styles.filter(s => {
      const matchesType = type === 'All' || s.type === type
      const matchesQuery = s.name.toLowerCase().includes(query.toLowerCase())
      const withinPrice = maxPrice === 0 || s.price <= maxPrice
      return matchesType && matchesQuery && withinPrice
    })
  }, [query, type, maxPrice])

  return (
    <main>
      <Section title="All Hairstyles" subtitle="Find your next look">
        <div className="mb-6 grid gap-3 md:grid-cols-4">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search styles"
            className="rounded-2xl border border-black/10 px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-brand-secondary"
          />
          <select value={type} onChange={(e) => setType(e.target.value)} className="rounded-2xl border border-black/10 px-4 py-2 text-sm">
            <option>All</option>
            {types.map(t => <option key={t}>{t}</option>)}
          </select>
          <div className="col-span-2 flex items-center gap-3">
            <input type="range" min={0} max={maxAvailable} value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} className="w-full" />
            <span className="text-sm text-gray-700">Max: {maxPrice === 0 ? '∞' : `KES ${maxPrice.toLocaleString()}`}</span>
          </div>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((s) => (
            <Card key={s.id} className="overflow-hidden">
              <CardHeader>
                <div className="relative h-48 w-full overflow-hidden rounded-xl">
                  <Image src={s.image} alt={s.name} fill className="object-cover" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold">{s.name}</h3>
                    <p className="mt-1 text-sm text-gray-600">{formatPrice(s as any)} • {Math.round(s.durationMinutes / 60)}h</p>
                  </div>
                  <Badge>{s.type}</Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>
    </main>
  )
}


