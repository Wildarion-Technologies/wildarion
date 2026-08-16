'use client'

import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import TextReveal from '../components/TextReveal'

const stats = [
  { value: 500, suffix: 'K+', label: 'Monthly Impressions' },
  { value: 50, suffix: '+', label: 'Cities Covered' },
  { value: 1000, suffix: '+', label: 'Auto Partners' },
  { value: 1, suffix: '+', label: 'Year Experience' },
  { value: 95, suffix: '%', label: 'Ad Recall Rate' },
  { value: 75, suffix: '+', label: 'Campaigns Delivered' },
]

function AnimatedCounter({ value, suffix, isInView }: { value: number; suffix: string; isInView: boolean }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!isInView) return
    let start = 0
    const duration = 2000
    const increment = value / (duration / 16)
    const timer = setInterval(() => {
      start += increment
      if (start >= value) {
        setCount(value)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)
    return () => clearInterval(timer)
  }, [isInView, value])

  return (
    <span className="font-display">
      {count.toLocaleString()}{suffix}
    </span>
  )
}

export default function Stats() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="relative py-32 md:py-40 border-t border-neutral-900">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 mb-20">
          <div>
            <span className="label block mb-6">Why choose us</span>
            <TextReveal
              tag="h2"
              className="editorial-heading text-4xl md:text-5xl"
            >
              Result driven campaigns with a focus on design and reach
            </TextReveal>
          </div>
          <div className="flex items-end">
            <p className="text-neutral-500 text-lg leading-relaxed max-w-md">
              We combine visual strategy, route planning, and real-time analytics 
              into one seamless, elevated advertising process.
            </p>
          </div>
        </div>

        <div ref={ref} className="grid grid-cols-2 md:grid-cols-3 gap-px bg-neutral-900 border border-neutral-900">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="bg-[#0a0a0a] p-10 md:p-12"
            >
              <div className="font-display text-4xl md:text-5xl text-neutral-100 mb-3">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} isInView={isInView} />
              </div>
              <div className="text-sm text-neutral-600">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}