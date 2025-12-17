"use client"
import styles from '@/data/styles.json'
import team from '@/data/team.json'
import { Section } from '@/components/Section'
import { useBooking } from '@/lib/state/booking-context'
import { useMemo, useState } from 'react'
import { Button } from '@/components/ui/Button'
import { formatPrice } from '@/utils/formatPrice'

export default function BookingPage() {
  const { cart, removeFromCart, clearCart, setService, service, total } = useBooking()
  const [selectedServiceId, setSelectedServiceId] = useState(service?.id || styles[0]?.id)
  const [stylistId, setStylistId] = useState(team[0]?.id)
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [notes, setNotes] = useState('')
  const [confirmed, setConfirmed] = useState(false)

  const selectedService = useMemo(() => styles.find(s => s.id === selectedServiceId), [selectedServiceId])
  const stylist = useMemo(() => team.find(s => s.id === stylistId), [stylistId])

  const serviceCost = selectedService?.price ?? 0
  const grandTotal = serviceCost + total

  const formatDate = (dateString: string) => {
    if (!dateString) return ''
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
  }

  const formatTime = (timeString: string) => {
    if (!timeString) return ''
    const [hours, minutes] = timeString.split(':')
    const hour = parseInt(hours, 10)
    const ampm = hour >= 12 ? 'PM' : 'AM'
    const displayHour = hour % 12 || 12
    return `${displayHour}:${minutes} ${ampm}`
  }

  const generateWhatsAppMessage = () => {
    const messageParts = [
      '🌟 *Appointment Booking Request*',
      '',
      '*Client Information:*',
      `Name: ${name}`,
      `Phone: ${phone}`,
      email ? `Email: ${email}` : '',
      '',
      '*Service Details:*',
      `Service: ${selectedService?.name || 'N/A'}`,
      selectedService?.priceRange 
        ? `Price Range: ${formatPrice(selectedService)}`
        : `Price: KES ${selectedService?.price.toLocaleString() || '0'}`,
      `Stylist: ${stylist?.name || 'N/A'} (${stylist?.specialty || ''})`,
      '',
      '*Preferred Schedule:*',
      date ? `Date: ${formatDate(date)}` : '',
      time ? `Time: ${formatTime(time)}` : '',
      '',
      notes ? `*Additional Notes:*\n${notes}` : '',
      '',
      cart.length > 0 ? '*Selected Products:*' : '',
      ...cart.map(item => `• ${item.name} × ${item.quantity} - KES ${(item.price * item.quantity).toLocaleString()}`),
      cart.length > 0 ? '' : '',
      `*Estimated Total: KES ${grandTotal.toLocaleString()}*`,
      '',
      'Thank you! I look forward to serving you. 🙏'
    ]

    return messageParts.filter(part => part !== '').join('\n')
  }

  const handleWhatsAppBooking = (e: React.MouseEvent) => {
    e.preventDefault()
    
    // Validate required fields
    if (!name || !phone || !date || !time || !selectedService) {
      alert('Please fill in all required fields (Name, Phone, Date, Time, and Service) before booking.')
      return
    }

    const message = generateWhatsAppMessage()
    const encodedMessage = encodeURIComponent(message)
    const whatsappNumber = '254769196669' // Replace with actual WhatsApp number
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`
    
    window.open(whatsappUrl, '_blank')
  }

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
            <div className="card p-4 sm:p-5">
              <h3 className="text-lg font-semibold mb-3 sm:mb-4">Service Details</h3>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="text-sm font-medium block mb-1">Hairstyle/Service *</label>
                  <select 
                    value={selectedServiceId} 
                    onChange={(e) => setSelectedServiceId(e.target.value)} 
                    className="mt-1 w-full rounded-2xl border border-black/10 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent"
                  >
                    {styles.map(s => (
                      <option key={s.id} value={s.id}>
                        {s.name} — {formatPrice(s as any)}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium block mb-1">Stylist *</label>
                  <select 
                    value={stylistId} 
                    onChange={(e) => setStylistId(e.target.value)} 
                    className="mt-1 w-full rounded-2xl border border-black/10 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent"
                  >
                    {team.map(s => (
                      <option key={s.id} value={s.id}>{s.name} — {s.specialty}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium block mb-1">Date *</label>
                  <input 
                    type="date" 
                    value={date} 
                    onChange={(e) => setDate(e.target.value)} 
                    className="mt-1 w-full rounded-2xl border border-black/10 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent" 
                    required 
                  />
                </div>
                <div>
                  <label className="text-sm font-medium block mb-1">Time *</label>
                  <input 
                    type="time" 
                    value={time} 
                    onChange={(e) => setTime(e.target.value)} 
                    className="mt-1 w-full rounded-2xl border border-black/10 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent" 
                    required 
                  />
                </div>
              </div>
            </div>

            <div className="card p-4 sm:p-5">
              <h3 className="text-lg font-semibold mb-3 sm:mb-4">Contact Info</h3>
              <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                <div className="sm:col-span-2 lg:col-span-1">
                  <label className="text-sm font-medium block mb-1">Full Name *</label>
                  <input 
                    placeholder="Enter your full name" 
                    value={name} 
                    onChange={(e) => setName(e.target.value)} 
                    className="w-full rounded-2xl border border-black/10 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent" 
                    required 
                  />
                </div>
                <div>
                  <label className="text-sm font-medium block mb-1">Phone *</label>
                  <input 
                    type="tel"
                    placeholder="0712 345 678" 
                    value={phone} 
                    onChange={(e) => setPhone(e.target.value)} 
                    className="w-full rounded-2xl border border-black/10 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent" 
                    required 
                  />
                </div>
                <div>
                  <label className="text-sm font-medium block mb-1">Email</label>
                  <input 
                    type="email"
                    placeholder="your@email.com" 
                    value={email} 
                    onChange={(e) => setEmail(e.target.value)} 
                    className="w-full rounded-2xl border border-black/10 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent" 
                  />
                </div>
              </div>
            </div>

            <div className="card p-4 sm:p-5">
              <h3 className="text-lg font-semibold mb-3 sm:mb-4">Additional Notes</h3>
              <textarea 
                placeholder="Any special requests or additional information..." 
                value={notes} 
                onChange={(e) => setNotes(e.target.value)} 
                rows={4}
                className="w-full rounded-2xl border border-black/10 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent resize-none"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Button 
                type="submit" 
                className="w-full sm:w-auto bg-emerald hover:bg-emerald/90 text-white px-6 py-3 text-sm font-semibold rounded-xl transition-all"
              >
                Confirm & Pay (M-Pesa)
              </Button>
              <Button
                type="button"
                onClick={handleWhatsAppBooking}
                variant="outline"
                className="w-full sm:w-auto border-2 border-emerald text-emerald hover:bg-emerald hover:text-white px-6 py-3 text-sm font-semibold rounded-xl transition-all"
              >
                Book via WhatsApp
              </Button>
            </div>
          </div>

          <aside className="lg:col-span-1 space-y-6">
            <div className="card p-4 sm:p-5">
              <h4 className="font-semibold mb-3">Selected Products</h4>
              {cart.length === 0 ? (
                <p className="mt-2 text-sm text-gray-600">No products added.</p>
              ) : (
                <div className="mt-2 space-y-2">
                  {cart.map(i => (
                    <div key={i.id} className="flex items-center justify-between text-sm gap-2">
                      <span className="flex-1 truncate">{i.name} × {i.quantity}</span>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <span className="font-medium">KES {(i.price * i.quantity).toLocaleString()}</span>
                        <button 
                          onClick={() => removeFromCart(i.id)} 
                          className="text-red-600 hover:text-red-700 text-xs font-medium"
                          type="button"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                  <button 
                    onClick={clearCart} 
                    className="mt-2 text-xs text-gray-600 underline hover:text-gray-800"
                    type="button"
                  >
                    Clear All
                  </button>
                </div>
              )}
            </div>
            <div className="card p-4 sm:p-5">
              <h4 className="font-semibold mb-3">Summary</h4>
              <div className="mt-2 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Service</span>
                  <span className="font-medium">
                    {selectedService?.priceRange 
                      ? formatPrice(selectedService as any)
                      : `KES ${serviceCost.toLocaleString()}`
                    }
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Products</span>
                  <span className="font-medium">KES {total.toLocaleString()}</span>
                </div>
                <div className="flex justify-between border-t pt-2 mt-2 font-semibold text-base">
                  <span>Total</span>
                  <span>KES {grandTotal.toLocaleString()}</span>
                </div>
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
