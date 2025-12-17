import React from 'react'
import clsx from 'clsx'

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  asChild?: boolean
}

export function Button({ className, variant = 'primary', size = 'md', ...props }: Props) {
  const base = 'inline-flex items-center justify-center rounded-2xl font-medium shadow-soft transition active:scale-[0.99]'
  const sizes = {
    sm: 'px-3 py-2 text-xs',
    md: 'px-5 py-3 text-sm',
    lg: 'px-6 py-4 text-base'
  }
  const variants = {
    primary: 'bg-brand-primary text-white hover:brightness-95 focus:brightness-95',
    secondary: 'bg-brand-secondary text-white hover:brightness-95 focus:brightness-95',
    ghost: 'bg-transparent text-gray-800 hover:bg-gray-100 hover:text-gray-900 focus:bg-gray-100 focus:text-gray-900',
    // Outline variant: ensures text color is explicitly set to maintain contrast
    // Uses border color for background on hover, with white text for contrast
    outline: 'border-2 border-current bg-transparent text-current hover:bg-current hover:text-white focus:bg-current focus:text-white'
  }
  return <button className={clsx(base, sizes[size], variants[variant], className)} {...props} />
}
