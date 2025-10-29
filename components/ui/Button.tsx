import React from 'react'
import clsx from 'clsx'

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'ghost'
  asChild?: boolean
}

export function Button({ className, variant = 'primary', ...props }: Props) {
  const base = 'inline-flex items-center justify-center rounded-2xl px-5 py-3 text-sm font-medium shadow-soft transition active:scale-[0.99]'
  const variants = {
    primary: 'bg-brand-primary text-white hover:brightness-95',
    secondary: 'bg-brand-secondary text-white hover:brightness-95',
    ghost: 'bg-transparent text-gray-800 hover:bg-gray-100'
  }
  return <button className={clsx(base, variants[variant], className)} {...props} />
}


