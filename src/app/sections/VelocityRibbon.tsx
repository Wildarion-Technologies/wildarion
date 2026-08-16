'use client'

import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'

export default function VelocityRibbon() {
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    let skew = 0
    let currentSkew = 0
    let x = 0

    const setX = () => {
      x -= 1.2
      if (Math.abs(x) >= track.scrollWidth / 2) x = 0
      gsap.set(track, { x, skewX: currentSkew })
    }

    const handleScroll = () => {
      skew = gsap.utils.clamp(-20, 20, window.scrollY * 0.02)
    }

    const tick = () => {
      currentSkew += (skew - currentSkew) * 0.1
      skew *= 0.9
      setX()
      requestAnimationFrame(tick)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    const raf = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('scroll', handleScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  const words = ['WILDARION', 'BANGALORE', 'CHENNAI', 'COIMBATORE', 'MADURAI', 'AUTO ADS', 'DIGITAL SCREENS', 'VINYL WRAPS']
  const content = [...words, ...words, ...words, ...words]

  return (
    <section className="py-16 bg-dark-300 overflow-hidden border-y border-white/5">
      <div className="relative">
        <div ref={trackRef} className="flex gap-12 w-max will-change-transform">
          {content.map((word, i) => (
            <span
              key={i}
              className="font-display text-6xl md:text-8xl font-bold text-butter-100/10 whitespace-nowrap select-none"
            >
              {word}
              <span className="text-gold-400/30 mx-12">•</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}