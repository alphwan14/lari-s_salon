import React from 'react'
import clsx from 'clsx'

export function Badge({ 
  children, 
  className = "",
  ...props 
}: { 
  children: React.ReactNode;
  className?: string;
} & React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span 
      className={clsx(
        'inline-flex items-center rounded-full bg-brand-100 px-2.5 py-1 text-xs font-medium text-brand-700',
        className
      )} 
      {...props}
    >
      {children}
    </span>
  )
}