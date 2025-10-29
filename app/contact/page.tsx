"use client"
import { Section } from '@/components/Section'
import { useState } from 'react'
import { Phone, MessageCircle, Instagram, Facebook, Video } from 'lucide-react'

export default function ContactPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState(false)

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <main>
      <Section title="Contact Us" subtitle="We'd love to hear from you">
        <div className="grid gap-6 lg:grid-cols-2">
          <form onSubmit={submit} className="card p-5 space-y-3">
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" className="w-full rounded-2xl border border-black/10 px-4 py-2 text-sm" required />
            <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="w-full rounded-2xl border border-black/10 px-4 py-2 text-sm" />
            <textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Message" rows={5} className="w-full rounded-2xl border border-black/10 px-4 py-2 text-sm" required />
            <button type="submit" className="btn-primary">Send Message</button>
            {sent && <p className="text-sm text-emerald">Thanks! We'll get back to you shortly.</p>}
          </form>

          <div className="space-y-6">
            <div className="card p-5">
              <h3 className="font-semibold">Quick Links</h3>
              <div className="mt-3 grid gap-2 text-sm">
                <a href="tel:+254700000000" className="inline-flex items-center gap-2 text-gray-700 hover:text-gray-900"><Phone size={16}/> +254 700 000 000</a>
                <a href="https://wa.me/254700000000" target="_blank" className="inline-flex items-center gap-2 text-gray-700 hover:text-gray-900"><MessageCircle size={16}/> WhatsApp</a>
                <div className="flex items-center gap-3 pt-2">
                  <a href="#" className="text-gray-600 hover:text-gray-900" aria-label="Instagram"><Instagram/></a>
                  <a href="#" className="text-gray-600 hover:text-gray-900" aria-label="Facebook"><Facebook/></a>
                  <a href="#" className="text-gray-600 hover:text-gray-900" aria-label="TikTok"><Video/></a>
                </div>
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl shadow-soft ring-1 ring-black/5">
              <iframe
                title="Salon Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63822.47699618602!2d39.606!3d-4.0435!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x184013b630b3b2d1%3A0x8b7a6d8c1f8f0b6!2sMombasa!5e0!3m2!1sen!2ske!4v1695135600000"
                width="100%"
                height="360"
                loading="lazy"
                style={{ border: 0 }}
              />
            </div>
            <div className="card p-5 text-sm text-gray-700">
              <h3 className="font-semibold">Opening Hours</h3>
              <p className="mt-2">Mon–Sat: 8:30am – 7:00pm</p>
              <p>Sun: 10:00am – 5:00pm</p>
            </div>
          </div>
        </div>
      </Section>
    </main>
  )
}


