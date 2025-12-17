'use client'

import Link from 'next/link'
import { trackClick } from '@/utils/trackClick'
import { ReactNode, useEffect, useState } from 'react'

interface ClickableLinkProps {
  href: string
  children: ReactNode
  className?: string
  onClick?: () => void
  trackEvent?: string
  trackCurrentPage?: boolean
}

export function ClickableLink({
  href,
  children,
  className,
  onClick,
  trackEvent,
  trackCurrentPage = false,
  ...props
}: ClickableLinkProps) {
  const [currentPath, setCurrentPath] = useState<string>('')

  useEffect(() => {
    if (trackCurrentPage && typeof window !== 'undefined') {
      setCurrentPath(window.location.pathname)
    }
  }, [trackCurrentPage])

  const handleClick = () => {
    const eventToTrack = trackEvent || (trackCurrentPage ? currentPath : '')
    if (eventToTrack) {
      trackClick(eventToTrack)
    }
    if (onClick) {
      onClick()
    }
  }

  return (
    <Link
      href={href}
      className={className}
      onClick={handleClick}
      {...props}
    >
      {children}
    </Link>
  )
}
