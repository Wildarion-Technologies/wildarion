'use client'

import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'

interface VelocityTextProps {
  items: string[]
  className?: string
  speed?: number
}

export default function VelocityText({ items, className = '', speed = 1 }: VelocityTextProps) {
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!trackRef.current) return

    const track = trackRef.current
    const totalWidth = track.scrollWidth / 2

    const ctx = gsap.context(() => {
      gsap.to(track, {
        x: -totalWidth,
        duration: totalWidth / (80 * speed),
        ease: 'none',
        repeat: -1,
        modifiers: {
          x: gsap.utils.unitize((x: string) => {
            const val = parseFloat(x)
            return val % totalWidth
          })
        }
      })
    })

    return () => ctx.revert()
  }, [speed])

  const duplicated = [...items, ...items, ...items, ...items]

  return (
    <div className={`overflow-hidden py-8 md:py-12 ${className}`}>
      <div ref={trackRef} className="flex whitespace-nowrap will-change-transform gpu-layer">
        {duplicated.map((item, i) => (
          <div key={i} className="flex-shrink-0 flex items-center">
            <span className="text-[12vw] md:text-[8vw] font-display font-bold uppercase tracking-tighter text-gradient-gold px-4 md:px-8">
              {item}
            </span>
            <span className="text-[8vw] md:text-[5vw] font-display font-bold text-butter-300/20 px-2 md:px-4">
              ✦
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}