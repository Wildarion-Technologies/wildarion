'use client'

import { motion } from 'framer-motion'
import { Monitor, Eye, Clock, MapPin, Zap, BarChart3, CheckCircle, ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Navbar from '../../components/Navbar'
import Footer from '../../sections/Footer'
import ScrollProgress from '../../components/ScrollProgress'

const features = [
  { icon: Eye, title: 'Maximum Visibility', desc: 'Screens placed at eye-level inside autos ensure 100% passenger attention during every ride.' },
  { icon: Clock, title: '15-30 Second Loops', desc: 'Optimal ad length for retention. Your message repeats every 3-5 minutes across the journey.' },
  { icon: MapPin, title: 'Route Targeting', desc: 'Display different creatives based on GPS location — one ad for residential areas, another for commercial zones.' },
  { icon: Zap, title: 'HD Quality', desc: '1080p IPS displays with 500 nits brightness. Crisp visuals even in direct sunlight.' },
  { icon: BarChart3, title: 'Real-Time Analytics', desc: 'Track impressions, play counts, and engagement metrics live via our dashboard.' },
]

const pricing = [
  { plan: 'Starter', autos: '10 Autos', duration: '15 Days', price: '₹15,000', features: ['HD Display', 'Basic Analytics', '1 Creative'] },
  { plan: 'Growth', autos: '50 Autos', duration: '30 Days', price: '₹55,000', features: ['HD Display', 'Advanced Analytics', '3 Creatives', 'Route Targeting'] },
  { plan: 'Enterprise', autos: '200+ Autos', duration: '90 Days', price: 'Custom', features: ['Premium Placement', 'Full Analytics Suite', 'Unlimited Creatives', 'Dedicated Manager'] },
]

export default function DigitalScreenAdsPage() {
  return (
    <main className="relative min-h-screen bg-[#0a0a0a] overflow-x-hidden">
      <ScrollProgress />
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-20 px-6">
        <div className="max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="label block mb-6">Service 01</span>
            <h1 className="editorial-heading text-5xl md:text-7xl lg:text-8xl mb-8">
              Digital Screen <span className="text-gradient-gold">Ads</span>
            </h1>
            <p className="text-neutral-400 text-lg md:text-xl max-w-2xl leading-relaxed">
              HD displays inside auto-rickshaws playing 15-30 second video loops. 
              Maximum engagement during transit. Your brand in the palm of every commuter.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Overview with Image */}
      <section className="py-20 border-t border-neutral-900">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="label block mb-6">How it works</span>
              <h2 className="editorial-heading text-3xl md:text-4xl mb-8">
                Captive audience, guaranteed impressions
              </h2>
              <div className="space-y-6 text-neutral-400 leading-relaxed">
                <p>
                  Every auto-rickshaw in our network is equipped with a high-definition IPS display 
                  mounted at passenger eye-level. Unlike billboards that flash by in seconds, your ad 
                  plays on loop for the entire duration of the ride — typically 10 to 25 minutes.
                </p>
                <p>
                  Passengers cannot skip, mute, or ignore the content. This creates a forced attention 
                  environment where brand recall rates exceed 95%, far surpassing digital banners or social ads.
                </p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-neutral-800 bg-[#111]"
            >
              <Image
                src="/digital-screen-hero.jpg"
                alt="Digital screen ads inside auto-rickshaw"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/40 to-transparent" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 border-t border-neutral-900">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <span className="label block mb-6">Features</span>
          <h2 className="editorial-heading text-3xl md:text-4xl mb-16">
            Why digital screens outperform everything else
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-neutral-900 border border-neutral-900">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="bg-[#0a0a0a] p-10"
              >
                <f.icon size={24} className="text-gold-400 mb-6" strokeWidth={1.5} />
                <h3 className="font-display text-xl text-neutral-100 mb-3">{f.title}</h3>
                <p className="text-neutral-500 text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 border-t border-neutral-900">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <span className="label block mb-6">Pricing</span>
          <h2 className="editorial-heading text-3xl md:text-4xl mb-16">
            Transparent pricing for every budget
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {pricing.map((p, i) => (
              <motion.div
                key={p.plan}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15 }}
                viewport={{ once: true }}
                className={`border rounded-2xl p-8 ${p.plan === 'Growth' ? 'border-gold-400/30 bg-[#111]' : 'border-neutral-900 bg-[#0a0a0a]'}`}
              >
                <div className="text-xs uppercase tracking-wider text-neutral-500 mb-2">{p.plan}</div>
                <div className="font-display text-4xl text-neutral-100 mb-1">{p.price}</div>
                <div className="text-neutral-600 text-sm mb-8">{p.autos} · {p.duration}</div>
                <ul className="space-y-3 mb-10">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-sm text-neutral-400">
                      <CheckCircle size={14} className="text-gold-400 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href="/#contact"
                  className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-all ${p.plan === 'Growth' ? 'bg-gold-400 text-[#0a0a0a] hover:bg-gold-500' : 'border border-neutral-800 text-neutral-300 hover:border-gold-400 hover:text-gold-400'}`}
                >
                  Get Started <ArrowRight size={14} />
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 border-t border-neutral-900">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 text-center">
          <h2 className="editorial-heading text-4xl md:text-5xl mb-6">
            Ready to light up the streets?
          </h2>
          <p className="text-neutral-500 mb-10 max-w-lg mx-auto">
            Get a custom quote for your digital screen campaign across any city in South India.
          </p>
          <a
            href="/#contact"
            className="inline-flex items-center gap-3 px-8 py-4 bg-neutral-100 text-[#0a0a0a] rounded-full font-medium text-sm hover:bg-gold-400 transition-colors duration-500"
          >
            Start Your Campaign <ArrowRight size={16} />
          </a>
        </div>
      </section>

      <Footer />
    </main>
  )
}