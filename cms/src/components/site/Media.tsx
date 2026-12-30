'use client'
import { useState } from 'react'

export function Photo({
  src,
  alt = '',
  className = '',
  priority = false,
}: {
  src: string
  alt?: string
  className?: string
  priority?: boolean
}) {
  const [error, setError] = useState(false)
  if (!src || error)
    return (
      <span aria-hidden className={`site-fallback ${className}`}>
        {alt.slice(0, 1) || 'W'}
      </span>
    )
  // The migration already generates size-bounded WebP files for the Workers runtime.
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      className={className}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setError(true)}
    />
  )
}
