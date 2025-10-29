"use client"
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, Scissors, X } from 'lucide-react'
import { useState } from 'react'
import clsx from 'clsx'

const links = [
  { href: '/', label: 'Home' },
  { href: '/hairstyles', label: 'Hairstyles' },
  { href: '/shop', label: 'Shop' },
  { href: '/booking', label: 'Booking' },
  { href: '/team', label: 'Team' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' }
]

export function Navbar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-black/5 bg-white/80 backdrop-blur">
      <div className="container-px mx-auto flex max-w-7xl items-center justify-between py-3">
        <Link href="/" className="flex items-center gap-2 text-lg font-semibold">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-brand-secondary/10 text-brand-secondary">
            <Scissors size={18} />
          </span>
          <span>Lari's Salon</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map(l => (
            <Link
              key={l.href}
              href={l.href}
              className={clsx(
                'rounded-xl px-3 py-2 text-sm font-medium transition',
                pathname === l.href ? 'text-brand-primary' : 'text-gray-600 hover:text-gray-900'
              )}
            >
              {l.label}
            </Link>
          ))}
          <Link href="/booking" className="ml-2 btn-primary text-sm">
            Book Now
          </Link>
        </nav>

        <button className="md:hidden" onClick={() => setOpen(o => !o)} aria-label="Open menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-black/5 bg-white">
          <div className="container-px mx-auto max-w-7xl py-2">
            <div className="grid gap-1">
              {links.map(l => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={clsx(
                    'block rounded-xl px-3 py-2 text-sm font-medium',
                    pathname === l.href ? 'text-brand-primary' : 'text-gray-700'
                  )}
                >
                  {l.label}
                </Link>
              ))}
              <Link href="/booking" onClick={() => setOpen(false)} className="btn-primary text-sm">
                Book Now
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}


