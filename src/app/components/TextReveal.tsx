'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface TextRevealProps {
  children: string
  className?: string
  tag?: 'h1' | 'h2' | 'h3' | 'p' | 'span'
  delay?: number
}

export default function TextReveal({ children, className = '', tag = 'h2', delay = 0 }: TextRevealProps) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!ref.current) return

    const words = children.split(' ')
    ref.current.innerHTML = words
      .map((word) => `<span class="inline-block overflow-hidden mr-[0.25em]"><span class="inline-block translate-y-full">${word}</span></span>`)
      .join(' ')

    const spans = ref.current.querySelectorAll('span > span')

    gsap.to(spans, {
      y: 0,
      duration: 1.2,
      ease: 'power3.out',
      stagger: 0.04,
      delay,
      scrollTrigger: {
        trigger: ref.current,
        start: 'top 85%',
        toggleActions: 'play none none none',
      },
    })
  }, [children, delay])

  const Tag = tag
  return <Tag ref={ref as any} className={className} />
}