"use client"
import styles from '@/data/styles.json'
import team from '@/data/team.json'
import { Section } from '@/components/Section'
import { useBooking } from '@/lib/state/booking-context'
import { useMemo, useState } from 'react'
import { Button } from '@/components/ui/Button'

export default function BookingPage() {
  const { cart, removeFromCart, clearCart, setService, service, total } = useBooking()
  const [selectedServiceId, setSelectedServiceId] = useState(service?.id || styles[0]?.id)
  const [stylistId, setStylistId] = useState(team[0]?.id)
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [confirmed, setConfirmed] = useState(false)

  const selectedService = useMemo(() => styles.find(s => s.id === selectedServiceId), [selectedServiceId])
  const stylist = useMemo(() => team.find(s => s.id === stylistId), [stylistId])

  const serviceCost = selectedService?.price ?? 0
  const grandTotal = serviceCost + total

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedService) return
    setService({ id: selectedService.id, name: selectedService.name, price: selectedService.price, durationMinutes: selectedService.durationMinutes, image: selectedService.image })
    setConfirmed(true)
  }

  return (
    <main>
      <Section title="Book Appointment" subtitle="Schedule your service">
        <form onSubmit={submit} className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <div className="card p-5">
              <h3 className="text-lg font-semibold">Service Details</h3>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="text-sm">Hairstyle/Service</label>
                  <select value={selectedServiceId} onChange={(e) => setSelectedServiceId(e.target.value)} className="mt-1 w-full rounded-2xl border border-black/10 px-4 py-2 text-sm">
                    {styles.map(s => (
                      <option key={s.id} value={s.id}>{s.name} — KES {s.price.toLocaleString()}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-sm">Stylist</label>
                  <select value={stylistId} onChange={(e) => setStylistId(e.target.value)} className="mt-1 w-full rounded-2xl border border-black/10 px-4 py-2 text-sm">
                    {team.map(s => (
                      <option key={s.id} value={s.id}>{s.name} — {s.specialty}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-sm">Date</label>
                  <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="mt-1 w-full rounded-2xl border border-black/10 px-4 py-2 text-sm" required />
                </div>
                <div>
                  <label className="text-sm">Time</label>
                  <input type="time" value={time} onChange={(e) => setTime(e.target.value)} className="mt-1 w-full rounded-2xl border border-black/10 px-4 py-2 text-sm" required />
                </div>
              </div>
            </div>

            <div className="card p-5">
              <h3 className="text-lg font-semibold">Contact Info</h3>
              <div className="mt-3 grid gap-3 sm:grid-cols-3">
                <input placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} className="rounded-2xl border border-black/10 px-4 py-2 text-sm" required />
                <input placeholder="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} className="rounded-2xl border border-black/10 px-4 py-2 text-sm" required />
                <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="rounded-2xl border border-black/10 px-4 py-2 text-sm" />
              </div>
            </div>

            <div className="flex gap-3">
              <Button type="submit" className="bg-emerald">Confirm & Pay (M-Pesa)</Button>
              <a className="btn-secondary" href="https://wa.me/254700000000?text=Nataka%20ku-book%20appointment" target="_blank">WhatsApp</a>
            </div>
          </div>

          <aside className="space-y-6">
            <div className="card p-5">
              <h4 className="font-semibold">Selected Products</h4>
              {cart.length === 0 ? (
                <p className="mt-2 text-sm text-gray-600">No products added.</p>
              ) : (
                <div className="mt-2 space-y-2">
                  {cart.map(i => (
                    <div key={i.id} className="flex items-center justify-between text-sm">
                      <span>{i.name} × {i.quantity}</span>
                      <div className="flex items-center gap-2">
                        <span>KES {(i.price * i.quantity).toLocaleString()}</span>
                        <button onClick={() => removeFromCart(i.id)} className="text-red-600">Remove</button>
                      </div>
                    </div>
                  ))}
                  <button onClick={clearCart} className="mt-2 text-xs text-gray-600 underline">Clear</button>
                </div>
              )}
            </div>
            <div className="card p-5">
              <h4 className="font-semibold">Summary</h4>
              <div className="mt-2 space-y-1 text-sm">
                <div className="flex justify-between"><span>Service</span><span>KES {serviceCost.toLocaleString()}</span></div>
                <div className="flex justify-between"><span>Products</span><span>KES {total.toLocaleString()}</span></div>
                <div className="flex justify-between border-t pt-2 font-semibold"><span>Total</span><span>KES {grandTotal.toLocaleString()}</span></div>
              </div>
            </div>
          </aside>
        </form>

        {confirmed && (
          <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4">
            <div className="card max-w-md p-6 text-center">
              <h3 className="text-xl font-bold">Your appointment is confirmed!</h3>
              <p className="mt-2 text-sm text-gray-700">Asante! You will receive a confirmation SMS shortly.</p>
              <a href="/" className="btn-primary mt-5">Back to Home</a>
            </div>
          </div>
        )}
      </Section>
    </main>
  )
}


