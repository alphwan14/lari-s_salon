"use client"
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, Scissors, X } from 'lucide-react'
import { useState } from 'react'
import clsx from 'clsx'
import { motion, AnimatePresence } from 'framer-motion'
import { ClickableLink } from '@/components/ui/ClickableLink'

const links = [
  { href: '/', label: 'Home' },
  { href: '/hairstyles', label: 'Hairstyles' },
  { href: '/shop', label: 'Shop' },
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
          <ClickableLink href="/booking" className="ml-2 btn-primary text-sm" trackCurrentPage>
            Book Now
          </ClickableLink>
        </nav>

        {/* Professional mobile hamburger button */}
        <button
          className="md:hidden flex items-center justify-center w-12 h-12 ml-2 rounded-lg hover:bg-gray-100 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-2"
          onClick={() => setOpen(o => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          <AnimatePresence mode="wait">
            {open ? (
              <motion.div
                key="close"
                initial={{ opacity: 0, rotate: -90 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: 90 }}
                transition={{ duration: 0.2 }}
              >
                <X size={24} />
              </motion.div>
            ) : (
              <motion.div
                key="menu"
                initial={{ opacity: 0, rotate: 90 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: -90 }}
                transition={{ duration: 0.2 }}
              >
                <Menu size={24} />
              </motion.div>
            )}
          </AnimatePresence>
        </button>
      </div>

      {/* Mobile menu with slide-in animation */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="md:hidden border-t border-black/5 bg-white overflow-hidden"
          >
            <div className="container-px mx-auto max-w-7xl py-2">
              <motion.nav
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.3 }}
                className="space-y-1"
              >
                {links.map((l, index) => (
                  <motion.div
                    key={l.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + index * 0.05, duration: 0.3 }}
                  >
                    <Link
                      href={l.href}
                      onClick={() => setOpen(false)}
                      className={clsx(
                        'block w-full py-3 px-4 text-left text-base font-medium rounded-xl transition-all duration-200 hover:bg-gray-50 focus:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-inset',
                        pathname === l.href
                          ? 'text-brand-primary bg-brand-primary/5'
                          : 'text-gray-700 hover:text-gray-900'
                      )}
                    >
                      {l.label}
                    </Link>
                  </motion.div>
                ))}

                {/* Book Now CTA in mobile menu */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + links.length * 0.05, duration: 0.3 }}
                  className="pt-2"
                >
                  <ClickableLink
                    href="/booking"
                    trackCurrentPage
                    onClick={() => setOpen(false)}
                    className="block w-full btn-primary text-center text-base py-3 px-4 rounded-xl transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-2"
                  >
                    Book Now
                  </ClickableLink>
                </motion.div>
              </motion.nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}


