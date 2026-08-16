'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const cursor = cursorRef.current
    if (!cursor) return

    const onMouseMove = (e: MouseEvent) => {
      gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.08,
        ease: 'power2.out',
      })
    }

    const onMouseEnterLink = () => {
      gsap.to(cursor, { scale: 2.5, opacity: 0.5, duration: 0.3 })
    }

    const onMouseLeaveLink = () => {
      gsap.to(cursor, { scale: 1, opacity: 1, duration: 0.3 })
    }

    window.addEventListener('mousemove', onMouseMove)
    const links = document.querySelectorAll('a, button, [data-cursor-hover]')
    links.forEach((link) => {
      link.addEventListener('mouseenter', onMouseEnterLink)
      link.addEventListener('mouseleave', onMouseLeaveLink)
    })

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      links.forEach((link) => {
        link.removeEventListener('mouseenter', onMouseEnterLink)
        link.removeEventListener('mouseleave', onMouseLeaveLink)
      })
    }
  }, [])

  return (
    <div
      ref={cursorRef}
      className="fixed top-0 left-0 w-3 h-3 pointer-events-none z-[9999] hidden md:block mix-blend-difference"
      style={{ transform: 'translate(-50%, -50%)' }}
    >
      <div className="w-full h-full rounded-full bg-white" />
    </div>
  )
}