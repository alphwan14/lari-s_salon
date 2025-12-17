import Link from 'next/link'

export function Footer() {
  const developerWhatsApp = "254769196669"

  return (
    <footer className="mt-16 border-t border-black/5 bg-white">
      <div className="section">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <h3 className="text-lg font-semibold">Lari's Salon</h3>
            <p className="mt-2 text-sm text-gray-600">Karibu Lari's Salon! Your trusted salon in Mombasa for modern styles.</p>
          </div>
          <div>
            <h4 className="text-sm font-medium text-gray-900">Quick Links</h4>
            <div className="mt-2 grid gap-1 text-sm">
              <Link href="/hairstyles" className="text-gray-600 hover:text-gray-900 transition-colors">Hairstyles</Link>
              <Link href="/shop" className="text-gray-600 hover:text-gray-900 transition-colors">Shop</Link>
              <Link href="/booking" className="text-gray-600 hover:text-gray-900 transition-colors">Book Appointment</Link>
              <Link href="/about" className="text-gray-600 hover:text-gray-900 transition-colors">About</Link>
            </div>
          </div>
          <div>
            <h4 className="text-sm font-medium text-gray-900">Contact</h4>
            <div className="mt-2 text-sm text-gray-600">
              <p>Mombasa, Kenya</p>
              <p>Email: hello@laris-salon.co.ke</p>
            </div>
          </div>
        </div>
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-black/5 pt-6 text-sm text-gray-600 md:flex-row">
          <p>© {new Date().getFullYear()} Lari's Salon. All rights reserved.</p>
          <a 
            href={`https://wa.me/${developerWhatsApp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-500 hover:text-gray-900 transition-colors underline-offset-2 hover:underline focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-2 rounded"
          >
            Built by Lincoln Dev
          </a>
        </div>
      </div>
    </footer>
  )
}