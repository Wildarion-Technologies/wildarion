'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Monitor, Palette, Megaphone, Truck, Smartphone, BarChart3, ArrowUpRight } from 'lucide-react'
import TextReveal from '../components/TextReveal'

const services = [
  {
    icon: Monitor,
    title: 'Digital Screen Ads',
    slug: 'digital-screen-ads',
    desc: 'HD displays inside auto-rickshaws playing 15-30 second video loops. Maximum engagement during transit.',
    num: '01',
  },
  {
    icon: Palette,
    title: 'Vinyl Wrap Branding',
    slug: 'vinyl-wrap-branding',
    desc: 'Full-body auto wraps that turn every vehicle into a moving billboard. Weather-proof, UV-resistant materials.',
    num: '02',
  },
  {
    icon: Megaphone,
    title: 'Audio Campaigns',
    slug: 'audio-campaigns',
    desc: 'Targeted audio ads played during rides. Perfect for local businesses, events, and product launches.',
    num: '03',
  },
  {
    icon: Truck,
    title: 'Fleet Takeover',
    slug: 'fleet-takeover',
    desc: 'Exclusive branding of entire auto fleets for 30-90 days. Dominate specific routes or city zones.',
    num: '04',
  },
  {
    icon: Smartphone,
    title: 'QR + NFC Integration',
    slug: 'qr-nfc-integration',
    desc: 'Interactive ads with scannable QR codes and NFC taps. Drive traffic directly to your digital platforms.',
    num: '05',
  },
  {
    icon: BarChart3,
    title: 'Analytics Dashboard',
    slug: 'analytics-dashboard',
    desc: 'Real-time GPS tracking, impression counts, route heatmaps, and demographic insights for every campaign.',
    num: '06',
  },
]

export default function Services() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="services" className="relative py-32 md:py-40 border-t border-neutral-900">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="max-w-3xl mb-20">
          <span className="label block mb-6">What we offer</span>
          <TextReveal
            tag="h2"
            className="editorial-heading text-4xl md:text-5xl lg:text-6xl"
          >
            Every format, every route, every audience
          </TextReveal>
        </div>

        <div ref={ref} className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-neutral-900 border border-neutral-900">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <a
                href={`/services/${service.slug}`}
                className="group block bg-[#0a0a0a] p-10 md:p-12 hover:bg-[#111] transition-colors duration-500 h-full"
              >
                <div className="flex items-start justify-between mb-10">
                  <service.icon size={28} className="text-gold-400" strokeWidth={1.5} />
                  <span className="text-xs text-neutral-700 font-display">{service.num}</span>
                </div>
                <h3 className="font-display text-2xl text-neutral-100 mb-4 group-hover:text-gold-400 transition-colors duration-500">
                  {service.title}
                </h3>
                <p className="text-neutral-500 leading-relaxed text-sm mb-8">
                  {service.desc}
                </p>
                <div className="flex items-center gap-2 text-neutral-600 group-hover:text-neutral-400 transition-colors">
                  <span className="text-xs tracking-wide">Learn more</span>
                  <ArrowUpRight size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </div>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}