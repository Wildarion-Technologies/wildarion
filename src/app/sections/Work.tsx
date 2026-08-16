'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import Image from 'next/image'
import TextReveal from '../components/TextReveal'

const campaigns = [
  {
    city: 'Bangalore',
    format: 'Digital Screens',
    stat: '850K views/mo',
    image: '/Bangalore-City.png',
    areas: ['Koramangala', 'Whitefield', 'MG Road'],
  },
  {
    city: 'Chennai',
    format: 'Vinyl Wraps',
    stat: '1.2M views/mo',
    image: '/chennai.png',
    areas: ['T. Nagar', 'Anna Nagar', 'OMR'],
  },
  {
    city: 'Coimbatore',
    format: 'Fleet Takeover',
    stat: '420K views/mo',
    image: '/coim.png',
    areas: ['RS Puram', 'Gandhipuram', 'Peelamedu'],
  },
  {
    city: 'Madurai',
    format: 'Audio Campaigns',
    stat: '310K views/mo',
    image: '/madurai.png',
    areas: ['Anna Nagar', 'KK Nagar', 'Simmakkal'],
  },
]

export default function Work() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <section id="work" className="relative py-32 md:py-40 border-t border-neutral-900">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <span className="label block mb-6">Projects</span>
            <TextReveal
              tag="h2"
              className="editorial-heading text-4xl md:text-5xl lg:text-6xl"
            >
              Our studio has successfully assisted brands across South India
            </TextReveal>
          </div>
          <p className="text-neutral-500 max-w-sm text-lg leading-relaxed">
            Below are highlights of some of our recent campaigns and the results they delivered.
          </p>
        </div>

        <div ref={ref} className="grid md:grid-cols-2 gap-6">
          {campaigns.map((campaign, i) => (
            <motion.div
              key={campaign.city}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden border border-neutral-800 cursor-pointer"
            >
              {/* City Image Background */}
              <Image
                src={campaign.image}
                alt={`${campaign.city} campaign`}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              
              {/* Dark Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/70 to-[#0a0a0a]/30 group-hover:via-[#0a0a0a]/60 transition-colors duration-700" />
              
              <div className="relative z-10 h-full flex flex-col justify-between p-8 md:p-10">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="label text-neutral-400">{campaign.format}</span>
                    <h3 className="font-display text-3xl md:text-4xl text-neutral-100 mt-2">
                      {campaign.city}
                    </h3>
                  </div>
                  <div className="w-10 h-10 rounded-full border border-neutral-700 flex items-center justify-center group-hover:border-gold-400 group-hover:bg-gold-400 transition-all duration-500">
                    <ArrowUpRight size={18} className="text-neutral-400 group-hover:text-[#0a0a0a] transition-colors" />
                  </div>
                </div>

                <div>
                  <div className="font-display text-2xl text-gold-400 mb-3">{campaign.stat}</div>
                  <div className="flex flex-wrap gap-2">
                    {campaign.areas.map((area) => (
                      <span key={area} className="px-3 py-1 rounded-full border border-neutral-700/80 bg-[#0a0a0a]/40 backdrop-blur-sm text-neutral-400 text-xs">
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}