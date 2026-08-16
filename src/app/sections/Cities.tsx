'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { MapPin, Navigation, Users, Clock } from 'lucide-react'
import GlowCard from '../components/GlowCard'
import TextReveal from '../components/TextReveal'

const cities = [
  {
    name: 'Bangalore',
    tagline: 'The Silicon Valley of India',
    autos: '100+',
    dailyReach: '35K',
    routes: '40+',
    image: 'bg-gradient-to-br from-amber-600/30 to-orange-700/30',
    features: ['Koramangala', 'MG Road', 'Whitefield', 'Electronic City', 'Indiranagar'],
  },
  {
    name: 'Chennai',
    tagline: 'The Cultural Capital',
    autos: '100+',
    dailyReach: '45K',
    routes: '50+',
    image: 'bg-gradient-to-br from-blue-600/30 to-cyan-700/30',
    features: ['T. Nagar', 'Anna Nagar', 'OMR', 'Mount Road', 'Adyar'],
  },
  {
    name: 'Coimbatore',
    tagline: 'The Manchester of South India',
    autos: '100+',
    dailyReach: '22K',
    routes: '25+',
    image: 'bg-gradient-to-br from-emerald-600/30 to-teal-700/30',
    features: ['RS Puram', 'Gandhipuram', 'Peelamedu', 'Saibaba Colony', 'Town Hall'],
  },
  {
    name: 'Madurai',
    tagline: 'The Temple City',
    autos: '100+',
    dailyReach: '18K',
    routes: '20+',
    image: 'bg-gradient-to-br from-rose-600/30 to-pink-700/30',
    features: ['Anna Nagar', 'KK Nagar', 'Simmakkal', 'Tallakulam', 'Goripalayam'],
  },
  {
    name: 'Salem',
    tagline: 'The Steel City',
    autos: '100+',
    dailyReach: '12K',
    routes: '15+',
    image: 'bg-gradient-to-br from-violet-600/30 to-purple-700/30',
    features: ['Fairlands', 'Gugai', 'Hasthampatti', 'Alagapuram', 'Suramangalam'],
  },
  {
    name: 'Trichy',
    tagline: 'The Rock Fort City',
    autos: '100+',
    dailyReach: '15K',
    routes: '18+',
    image: 'bg-gradient-to-br from-amber-700/30 to-yellow-800/30',
    features: ['Srirangam', 'Thillai Nagar', 'Woraiyur', 'K.K. Nagar', 'Main Guard Gate'],
  },
]

export default function Cities() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <section id="cities" className="relative py-32 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold-400/50 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 rounded-full glass text-sm font-medium text-dark-100 mb-6"
          >
            Coverage Network
          </motion.div>
          <TextReveal
            tag="h2"
            className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-dark-300 leading-tight mb-6"
          >
            Dominating South India&apos;s Streets
          </TextReveal>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
            className="text-lg text-dark-100"
          >
            From metro cities to tier-2 towns, our auto network ensures 
            your brand travels where your customers live, work, and shop.
          </motion.p>
        </div>

        <div ref={ref} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cities.map((city, i) => (
            <motion.div
              key={city.name}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <GlowCard className="h-full">
                <div className="neo-butter rounded-3xl overflow-hidden h-full group hover:shadow-glow transition-all duration-500">
                  <div className={`h-40 ${city.image} relative flex items-center justify-center`}>
                    <div className="absolute inset-0 bg-dark-300/40" />
                    <div className="relative z-10 text-center">
                      <MapPin size={32} className="text-butter-100 mx-auto mb-2" />
                      <h3 className="font-display text-3xl font-bold text-butter-100">{city.name}</h3>
                      <p className="text-butter-200 text-sm">{city.tagline}</p>
                    </div>
                  </div>
                  
                  <div className="p-6 space-y-4">
                    <div className="grid grid-cols-3 gap-3">
                      <div className="text-center">
                        <div className="flex items-center justify-center gap-1 text-gold-400 mb-1">
                          <Navigation size={14} />
                        </div>
                        <div className="font-bold text-dark-300 text-lg">{city.autos}</div>
                        <div className="text-xs text-dark-100">Autos</div>
                      </div>
                      <div className="text-center">
                        <div className="flex items-center justify-center gap-1 text-gold-400 mb-1">
                          <Users size={14} />
                        </div>
                        <div className="font-bold text-dark-300 text-lg">{city.dailyReach}</div>
                        <div className="text-xs text-dark-100">Daily Reach</div>
                      </div>
                      <div className="text-center">
                        <div className="flex items-center justify-center gap-1 text-gold-400 mb-1">
                          <Clock size={14} />
                        </div>
                        <div className="font-bold text-dark-300 text-lg">{city.routes}</div>
                        <div className="text-xs text-dark-100">Routes</div>
                      </div>
                    </div>
                    
                    <div className="pt-3 border-t border-butter-300/50">
                      <div className="text-xs text-dark-100 mb-2 font-medium">Key Areas:</div>
                      <div className="flex flex-wrap gap-2">
                        {city.features.map((area) => (
                          <span key={area} className="px-3 py-1 rounded-full bg-butter-300/50 text-dark-300 text-xs font-medium">
                            {area}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </GlowCard>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-3 neo-butter px-8 py-4 rounded-full">
            <span className="text-dark-100">And 45+ more cities across Tamil Nadu & Karnataka</span>
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}