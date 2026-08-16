'use client'

import { ReactNode } from 'react'

interface MarqueeProps {
  children: ReactNode
  reverse?: boolean
  speed?: number
  className?: string
}

export default function Marquee({ children, reverse = false, speed = 18, className = '' }: MarqueeProps) {
  return (
    <div className={`overflow-hidden group ${className}`}>
      <div
        className={`flex w-max group-hover:[animation-play-state:paused] ${reverse ? 'animate-marquee-reverse' : 'animate-marquee'}`}
        style={{ animationDuration: `${speed}s` }}
      >
        {children}
        {children}
      </div>
    </div>
  )
}