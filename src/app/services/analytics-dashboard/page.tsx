'use client'

import { motion } from 'framer-motion'
import { BarChart3, MapPin, Eye, Activity, Calendar, Download, CheckCircle, ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Navbar from '../../components/Navbar'
import Footer from '../../sections/Footer'
import ScrollProgress from '../../components/ScrollProgress'

const features = [
  { icon: MapPin, title: 'Live GPS Tracking', desc: 'Watch every auto move in real time on an interactive map. Verify routes, stops, and coverage areas instantly.' },
  { icon: Eye, title: 'Impression Estimates', desc: 'AI-powered impression counts based on traffic density, route length, and time of day. No guesswork.' },
  { icon: Activity, title: 'Route Heatmaps', desc: 'Visual heatmaps show where your ads get the most eyeballs. Double down on high-performing zones.' },
  { icon: Calendar, title: 'Campaign Calendar', desc: 'Schedule creative rotations, route changes, and special event boosts from a single timeline view.' },
  { icon: Download, title: 'White-Label Reports', desc: 'Export branded PDF reports with your logo for stakeholder meetings and investor decks.' },
]

const pricing = [
  { plan: 'Basic', campaigns: '1 Campaign', duration: 'Per Month', price: '₹3,000', features: ['GPS Tracking', 'Basic Heatmap', 'Weekly CSV Export', 'Email Reports'] },
  { plan: 'Professional', campaigns: '5 Campaigns', duration: 'Per Month', price: '₹10,000', features: ['Live GPS', 'Advanced Heatmaps', 'Real-Time Dashboard', 'PDF Reports', 'API Access'] },
  { plan: 'Agency', campaigns: 'Unlimited', duration: 'Per Month', price: '₹25,000', features: ['White-Label Reports', 'Multi-User Access', 'Custom Integrations', 'Dedicated Support', 'SLA Guarantee'] },
]

export default function AnalyticsPage() {
  return (
    <main className="relative min-h-screen bg-[#0a0a0a] overflow-x-hidden">
      <ScrollProgress />
      <Navbar />

      <section className="relative pt-32 pb-20 px-6">
        <div className="max-w-[1400px] mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span className="label block mb-6">Service 06</span>
            <h1 className="editorial-heading text-5xl md:text-7xl lg:text-8xl mb-8">
              Analytics <span className="text-gradient-gold">Dashboard</span>
            </h1>
            <p className="text-neutral-400 text-lg md:text-xl max-w-2xl leading-relaxed">
              Real-time GPS tracking, impression counts, route heatmaps, and demographic 
              insights for every campaign. Data that drives decisions.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 border-t border-neutral-900">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <span className="label block mb-6">Transparency first</span>
              <h2 className="editorial-heading text-3xl md:text-4xl mb-8">
                See exactly where your money goes
              </h2>
              <div className="space-y-6 text-neutral-400 leading-relaxed">
                <p>
                  Outdoor advertising has always been a black box. Not anymore. Our analytics 
                  dashboard pulls live GPS data from every auto in your campaign, cross-references 
                  it with traffic patterns, and gives you precise impression estimates — not vague promises.
                </p>
                <p>
                  Know which routes overperform, which times of day deliver peak visibility, and 
                  where to reallocate budget mid-campaign. Every decision is backed by data, not hunches.
                </p>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-neutral-800 bg-[#111]">
              <Image
                src="/analytics-hero.jpg"
                alt="Analytics dashboard with GPS tracking"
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
          <h2 className="editorial-heading text-3xl md:text-4xl mb-16">Intelligence at every mile</h2>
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
          <h2 className="editorial-heading text-3xl md:text-4xl mb-16">Dashboard tiers</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {pricing.map((p, i) => (
              <motion.div key={p.plan} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.15 }} viewport={{ once: true }}
                className={`border rounded-2xl p-8 ${p.plan === 'Professional' ? 'border-gold-400/30 bg-[#111]' : 'border-neutral-900 bg-[#0a0a0a]'}`}>
                <div className="text-xs uppercase tracking-wider text-neutral-500 mb-2">{p.plan}</div>
                <div className="font-display text-4xl text-neutral-100 mb-1">{p.price}</div>
                <div className="text-neutral-600 text-sm mb-8">{p.campaigns} · {p.duration}</div>
                <ul className="space-y-3 mb-10">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-sm text-neutral-400">
                      <CheckCircle size={14} className="text-gold-400 shrink-0" />{f}
                    </li>
                  ))}
                </ul>
                <a href="/#contact" className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-all ${p.plan === 'Professional' ? 'bg-gold-400 text-[#0a0a0a] hover:bg-gold-500' : 'border border-neutral-800 text-neutral-300 hover:border-gold-400 hover:text-gold-400'}`}>
                  Get Started <ArrowRight size={14} />
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 border-t border-neutral-900">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 text-center">
          <h2 className="editorial-heading text-4xl md:text-5xl mb-6">Measure what matters</h2>
          <p className="text-neutral-500 mb-10 max-w-lg mx-auto">Get full visibility into every campaign with our real-time analytics suite.</p>
          <a href="/#contact" className="inline-flex items-center gap-3 px-8 py-4 bg-neutral-100 text-[#0a0a0a] rounded-full font-medium text-sm hover:bg-gold-400 transition-colors duration-500">
            Request Dashboard Access <ArrowRight size={16} />
          </a>
        </div>
      </section>

      <Footer />
    </main>
  )
}