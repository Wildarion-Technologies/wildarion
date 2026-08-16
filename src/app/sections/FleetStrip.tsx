'use client'

import { motion } from 'framer-motion'
import InfiniteMarquee from '../components/InfiniteMarquee'
import { MapPin, ArrowUpRight } from 'lucide-react'

const cities = [
  'Bangalore', 'Chennai', 'Coimbatore', 'Madurai', 'Trichy',
  'Salem', 'Erode', 'Tiruppur', 'Vellore', 'Thanjavur',
  'Hosur', 'Mysore', 'Mangalore', 'Hubli', 'Belgaum',
]

function CityPill({ name }: { name: string }) {
  return (
    <div className="flex items-center gap-4 px-8 py-5 mx-3 border border-neutral-800 rounded-full group hover:border-gold-400/50 transition-all duration-500 cursor-pointer shrink-0 bg-[#111]">
      <MapPin size={16} className="text-gold-400 group-hover:scale-110 transition-transform" />
      <span className="font-body text-lg font-medium text-neutral-300 whitespace-nowrap">
        {name}
      </span>
      <ArrowUpRight
        size={14}
        className="text-neutral-600 opacity-0 group-hover:opacity-100 transition-opacity -translate-x-2 group-hover:translate-x-0"
      />
    </div>
  )
}

export default function FleetStrip() {
  return (
    <section className="relative py-20 overflow-hidden border-y border-neutral-900">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative z-10 text-center mb-12"
      >
        <span className="label">Live Coverage Network</span>
      </motion.div>

      <InfiniteMarquee speed={1.2} direction="left" className="mb-6">
        {cities.map((city) => (
          <CityPill key={`l-${city}`} name={city} />
        ))}
      </InfiniteMarquee>

      <InfiniteMarquee speed={1.8} direction="right">
        {[...cities].reverse().map((city) => (
          <CityPill key={`r-${city}`} name={city} />
        ))}
      </InfiniteMarquee>

      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#0a0a0a] to-transparent z-20 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#0a0a0a] to-transparent z-20 pointer-events-none" />
    </section>
  )
}