'use client'

import { motion } from 'framer-motion'
import { Truck, Crown, Map, Shield, Clock, Users, CheckCircle, ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Navbar from '../../components/Navbar'
import Footer from '../../sections/Footer'
import ScrollProgress from '../../components/ScrollProgress'

const features = [
  { icon: Crown, title: 'Exclusive Dominance', desc: 'Your brand owns every auto in the fleet. No competitor ads. 100% share of voice across selected routes.' },
  { icon: Map, title: 'Route Lock-In', desc: 'Reserve specific high-traffic corridors, commercial zones, or residential clusters for the entire campaign duration.' },
  { icon: Shield, title: 'Brand Safety', desc: 'Strict content guidelines ensure your brand never appears alongside conflicting or inappropriate messaging.' },
  { icon: Clock, title: '30–90 Day Runs', desc: 'Longer durations build unshakeable brand recognition. Commuters see your ad multiple times daily.' },
  { icon: Users, title: 'Dedicated Fleet Manager', desc: 'A single point of contact handles route optimization, creative rotations, and daily reporting.' },
]

const pricing = [
  { plan: 'Zone Domination', fleet: '25 Autos', duration: '30 Days', price: '₹75,000', features: ['25 Autos', '1 City Zone', 'Basic Wrap', 'GPS Tracking', 'Weekly Reports'] },
  { plan: 'City Takeover', fleet: '100 Autos', duration: '60 Days', price: '₹2,50,000', features: ['100 Autos', 'Full City', 'Premium Wrap', 'Digital Screens', 'Daily Reports', 'Route Optimization'] },
  { plan: 'Metro Blitz', fleet: '500+ Autos', duration: '90 Days', price: 'Custom', features: ['500+ Autos', 'Multi-City', 'Full Wrap + Screens', 'Real-Time Analytics', 'Dedicated Manager', 'Creative Rotation'] },
]

export default function FleetTakeoverPage() {
  return (
    <main className="relative min-h-screen bg-[#0a0a0a] overflow-x-hidden">
      <ScrollProgress />
      <Navbar />

      <section className="relative pt-32 pb-20 px-6">
        <div className="max-w-[1400px] mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span className="label block mb-6">Service 04</span>
            <h1 className="editorial-heading text-5xl md:text-7xl lg:text-8xl mb-8">
              Fleet <span className="text-gradient-gold">Takeover</span>
            </h1>
            <p className="text-neutral-400 text-lg md:text-xl max-w-2xl leading-relaxed">
              Exclusive branding of entire auto fleets for 30–90 days. 
              Dominate specific routes or city zones with zero competition.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 border-t border-neutral-900">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <span className="label block mb-6">Total ownership</span>
              <h2 className="editorial-heading text-3xl md:text-4xl mb-8">
                Own the streets, own the mindshare
              </h2>
              <div className="space-y-6 text-neutral-400 leading-relaxed">
                <p>
                  A fleet takeover is the nuclear option of transit advertising. Instead of sharing 
                  space with competitors, your brand commands every auto in a designated zone. 
                  Commuters see nothing but your colors, your logo, your message — morning, noon, and night.
                </p>
                <p>
                  This is how market leaders are made. When 100 autos wrapped in your brand ply the 
                  same routes daily, you stop being an ad and start becoming part of the city's visual 
                  fabric. Recall rates exceed 98% within the first two weeks.
                </p>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-neutral-800 bg-[#111]">
              <Image
                src="/fleet-takeover-hero.jpg"
                alt="Fleet of branded auto-rickshaws"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/40 to-transparent" />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 border-t border-neutral-900">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <span className="label block mb-6">Features</span>
          <h2 className="editorial-heading text-3xl md:text-4xl mb-16">Why fleet takeover wins</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-neutral-900 border border-neutral-900">
            {features.map((f, i) => (
              <motion.div key={f.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} viewport={{ once: true }}
                className="bg-[#0a0a0a] p-10">
                <f.icon size={24} className="text-gold-400 mb-6" strokeWidth={1.5} />
                <h3 className="font-display text-xl text-neutral-100 mb-3">{f.title}</h3>
                <p className="text-neutral-500 text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 border-t border-neutral-900">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <span className="label block mb-6">Pricing</span>
          <h2 className="editorial-heading text-3xl md:text-4xl mb-16">Scale of dominance</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {pricing.map((p, i) => (
              <motion.div key={p.plan} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.15 }} viewport={{ once: true }}
                className={`border rounded-2xl p-8 ${p.plan === 'City Takeover' ? 'border-gold-400/30 bg-[#111]' : 'border-neutral-900 bg-[#0a0a0a]'}`}>
                <div className="text-xs uppercase tracking-wider text-neutral-500 mb-2">{p.plan}</div>
                <div className="font-display text-4xl text-neutral-100 mb-1">{p.price}</div>
                <div className="text-neutral-600 text-sm mb-8">{p.fleet} · {p.duration}</div>
                <ul className="space-y-3 mb-10">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-sm text-neutral-400">
                      <CheckCircle size={14} className="text-gold-400 shrink-0" />{f}
                    </li>
                  ))}
                </ul>
                <a href="/#contact" className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-all ${p.plan === 'City Takeover' ? 'bg-gold-400 text-[#0a0a0a] hover:bg-gold-500' : 'border border-neutral-800 text-neutral-300 hover:border-gold-400 hover:text-gold-400'}`}>
                  Get Started <ArrowRight size={14} />
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 border-t border-neutral-900">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 text-center">
          <h2 className="editorial-heading text-4xl md:text-5xl mb-6">Take over. Take charge.</h2>
          <p className="text-neutral-500 mb-10 max-w-lg mx-auto">Book a fleet takeover and make your brand impossible to ignore.</p>
          <a href="/#contact" className="inline-flex items-center gap-3 px-8 py-4 bg-neutral-100 text-[#0a0a0a] rounded-full font-medium text-sm hover:bg-gold-400 transition-colors duration-500">
            Start Your Campaign <ArrowRight size={16} />
          </a>
        </div>
      </section>

      <Footer />
    </main>
  )
}