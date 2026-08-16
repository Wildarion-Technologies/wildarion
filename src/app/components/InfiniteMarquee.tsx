'use client'

import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'

interface InfiniteMarqueeProps {
  children: React.ReactNode
  speed?: number
  direction?: 'left' | 'right'
  className?: string
  pauseOnHover?: boolean
}

export default function InfiniteMarquee({
  children,
  speed = 1,
  direction = 'left',
  className = '',
  pauseOnHover = true,
}: InfiniteMarqueeProps) {
  const trackRef = useRef<HTMLDivElement>(null)
  const wrapperRef = useRef<HTMLDivElement>(null)
  const xRef = useRef(direction === 'left' ? 0 : 0)
  const velocityRef = useRef(0)
  const lastScrollRef = useRef(0)
  const rafRef = useRef<number>(0)
  const isPausedRef = useRef(false)

  useEffect(() => {
    const track = trackRef.current
    const wrapper = wrapperRef.current
    if (!track || !wrapper) return

    const original = Array.from(track.children)
    original.forEach((item) => {
      const clone = item.cloneNode(true) as HTMLElement
      clone.setAttribute('aria-hidden', 'true')
      track.appendChild(clone)
    })

    const totalWidth = track.scrollWidth / 2

    if (direction === 'right') {
      xRef.current = -totalWidth
      gsap.set(track, { x: xRef.current })
    }

    const handleScroll = () => {
      const currentScroll = window.scrollY
      const delta = currentScroll - lastScrollRef.current
      velocityRef.current = delta * 0.4
      lastScrollRef.current = currentScroll
    }

    const handleMouseEnter = () => {
      if (pauseOnHover) isPausedRef.current = true
    }
    const handleMouseLeave = () => {
      isPausedRef.current = false
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    if (pauseOnHover) {
      wrapper.addEventListener('mouseenter', handleMouseEnter)
      wrapper.addEventListener('mouseleave', handleMouseLeave)
    }

    const animate = () => {
      const baseSpeed = speed * 0.6
      const scrollBoost = 1 + Math.abs(velocityRef.current) * 0.15
      const move = baseSpeed * scrollBoost

      if (!isPausedRef.current) {
        if (direction === 'left') {
          xRef.current -= move
          if (Math.abs(xRef.current) >= totalWidth) xRef.current = 0
        } else {
          xRef.current += move
          if (xRef.current >= 0) xRef.current = -totalWidth
        }
      }

      gsap.set(track, {
        x: xRef.current,
        skewX: velocityRef.current * 0.3,
      })

      velocityRef.current *= 0.92
      rafRef.current = requestAnimationFrame(animate)
    }

    rafRef.current = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(rafRef.current)
      window.removeEventListener('scroll', handleScroll)
      wrapper.removeEventListener('mouseenter', handleMouseEnter)
      wrapper.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [speed, direction, pauseOnHover])

  return (
    <div ref={wrapperRef} className={`overflow-hidden ${className}`}>
      <div
        ref={trackRef}
        className="flex w-max will-change-transform"
        style={{ backfaceVisibility: 'hidden' }}
      >
        {children}
      </div>
    </div>
  )
}