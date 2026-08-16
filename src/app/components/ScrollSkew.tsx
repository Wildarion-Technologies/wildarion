'use client'

import { useEffect, useRef, ReactNode } from 'react'
import { gsap } from 'gsap'

interface ScrollSkewProps {
  children: ReactNode
  maxSkew?: number
  className?: string
}

export default function ScrollSkew({ children, maxSkew = 1.5, className = '' }: ScrollSkewProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let lastScroll = window.scrollY
    let currentSkew = 0
    let rafId: number

    const update = () => {
      const scroll = window.scrollY
      const velocity = scroll - lastScroll
      lastScroll = scroll

      const targetSkew = gsap.utils.clamp(-maxSkew, maxSkew, velocity * 0.06)
      currentSkew += (targetSkew - currentSkew) * 0.12

      if (ref.current) {
        ref.current.style.transform = `skewY(${currentSkew}deg)`
      }

      rafId = requestAnimationFrame(update)
    }

    rafId = requestAnimationFrame(update)
    return () => cancelAnimationFrame(rafId)
  }, [maxSkew])

  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  )
}