"use client"
import bookings from '@/data/bookings.json'
import styles from '@/data/styles.json'
import products from '@/data/products.json'
import { Section } from '@/components/Section'
import { useMemo, useState } from 'react'

type DraftStyle = { id?: string; name: string; price: number; durationMinutes: number; type: string }
type DraftProduct = { id?: string; name: string; brand: string; price: number; category: string }

export default function AdminPage() {
  const [styleDraft, setStyleDraft] = useState<DraftStyle>({ name: '', price: 0, durationMinutes: 60, type: 'Braids' })
  const [productDraft, setProductDraft] = useState<DraftProduct>({ name: '', brand: '', price: 0, category: 'Braids' })

  const totalRevenue = useMemo(() => 124000, []) // mock
  const totalBookings = useMemo(() => bookings.length || 28, []) // mock
  const topService = useMemo(() => styles[0]?.name || 'Box Braids', [])

  return (
    <main>
      <Section title="Admin Dashboard" subtitle="Demo Only">
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="card p-5">
            <h4 className="font-semibold">Stats</h4>
            <div className="mt-3 grid grid-cols-3 gap-3 text-sm">
              <div className="rounded-xl bg-emerald/10 p-3">
                <p className="text-gray-600">Total Bookings</p>
                <p className="text-xl font-bold">{totalBookings}</p>
              </div>
              <div className="rounded-xl bg-cyan/10 p-3">
                <p className="text-gray-600">Total Revenue</p>
                <p className="text-xl font-bold">KES {totalRevenue.toLocaleString()}</p>
              </div>
              <div className="rounded-xl bg-emerald/10 p-3">
                <p className="text-gray-600">Top Service</p>
                <p className="text-xl font-bold">{topService}</p>
              </div>
            </div>
            <div className="mt-5 rounded-xl bg-white p-3 text-sm">
              <p className="text-gray-600">Sales (Mock)</p>
              <div className="mt-2 h-28 w-full rounded-lg bg-gradient-to-r from-emerald/20 via-cyan/20 to-emerald/20"></div>
            </div>
          </div>

          <div className="card p-5">
            <h4 className="font-semibold">Add/Edit Hairstyle</h4>
            <div className="mt-3 grid gap-2 text-sm">
              <input placeholder="Name" value={styleDraft.name} onChange={(e) => setStyleDraft(v => ({ ...v, name: e.target.value }))} className="rounded-2xl border border-black/10 px-3 py-2" />
              <input type="number" placeholder="Price" value={styleDraft.price} onChange={(e) => setStyleDraft(v => ({ ...v, price: Number(e.target.value) }))} className="rounded-2xl border border-black/10 px-3 py-2" />
              <input type="number" placeholder="Duration (min)" value={styleDraft.durationMinutes} onChange={(e) => setStyleDraft(v => ({ ...v, durationMinutes: Number(e.target.value) }))} className="rounded-2xl border border-black/10 px-3 py-2" />
              <input placeholder="Type" value={styleDraft.type} onChange={(e) => setStyleDraft(v => ({ ...v, type: e.target.value }))} className="rounded-2xl border border-black/10 px-3 py-2" />
              <button className="btn-primary">Save (Mock)</button>
            </div>
          </div>

          <div className="card p-5">
            <h4 className="font-semibold">Add/Edit Product</h4>
            <div className="mt-3 grid gap-2 text-sm">
              <input placeholder="Name" value={productDraft.name} onChange={(e) => setProductDraft(v => ({ ...v, name: e.target.value }))} className="rounded-2xl border border-black/10 px-3 py-2" />
              <input placeholder="Brand" value={productDraft.brand} onChange={(e) => setProductDraft(v => ({ ...v, brand: e.target.value }))} className="rounded-2xl border border-black/10 px-3 py-2" />
              <input type="number" placeholder="Price" value={productDraft.price} onChange={(e) => setProductDraft(v => ({ ...v, price: Number(e.target.value) }))} className="rounded-2xl border border-black/10 px-3 py-2" />
              <input placeholder="Category" value={productDraft.category} onChange={(e) => setProductDraft(v => ({ ...v, category: e.target.value }))} className="rounded-2xl border border-black/10 px-3 py-2" />
              <button className="btn-primary">Save (Mock)</button>
            </div>
          </div>
        </div>

        <div className="mt-8 card p-5">
          <h4 className="font-semibold">Bookings (Demo)</h4>
          <div className="mt-3 overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead>
                <tr className="text-gray-600">
                  <th className="px-3 py-2">Client</th>
                  <th className="px-3 py-2">Service</th>
                  <th className="px-3 py-2">Date</th>
                </tr>
              </thead>
              <tbody>
                {(bookings as any[]).slice(0, 5).concat([{ client: 'Fatma', service: 'Box Braids', date: '2025-11-04' }]).map((b, i) => (
                  <tr key={i} className="border-t border-black/5">
                    <td className="px-3 py-2">{(b as any).client || 'Client ' + (i + 1)}</td>
                    <td className="px-3 py-2">{(b as any).service || 'Service'}</td>
                    <td className="px-3 py-2">{(b as any).date || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Section>
    </main>
  )
}


