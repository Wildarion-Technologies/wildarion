'use client'

import { motion } from 'framer-motion'
import { Megaphone, Volume2, Headphones, Radio, Music, Target, CheckCircle, ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Navbar from '../../components/Navbar'
import Footer from '../../sections/Footer'
import ScrollProgress from '../../components/ScrollProgress'

const features = [
  { icon: Volume2, title: 'Crystal Clear Audio', desc: 'High-fidelity speakers installed in every auto. Your message delivered with studio-quality clarity.' },
  { icon: Target, title: 'Geo-Targeted Playback', desc: 'Different audio ads play in different zones. Promote your restaurant near food streets, your store near markets.' },
  { icon: Radio, title: 'Non-Intrusive Format', desc: 'Short 10-15 second audio spots between music or radio. Passengers listen without irritation.' },
  { icon: Music, title: 'Jingle Production', desc: 'Our in-house audio team can compose catchy jingles in Tamil, Kannada, Telugu, or Hindi.' },
  { icon: Headphones, title: 'High Recall Rate', desc: 'Audio ads achieve 85% brand recall — higher than visual ads in congested traffic conditions.' },
]

const pricing = [
  { plan: 'Basic', spots: '5 Spots/Day', duration: '15 Days', price: '₹5,000', features: ['5 Daily Plays', '1 Audio Creative', '1 City', 'Basic Reporting'] },
  { plan: 'Standard', spots: '15 Spots/Day', duration: '30 Days', price: '₹18,000', features: ['15 Daily Plays', '3 Audio Creatives', '3 Cities', 'Route Analytics'] },
  { plan: 'Premium', spots: '30 Spots/Day', duration: '60 Days', price: '₹45,000', features: ['30 Daily Plays', 'Unlimited Creatives', 'All Cities', 'Full Analytics', 'Jingle Production'] },
]

export default function AudioCampaignsPage() {
  return (
    <main className="relative min-h-screen bg-[#0a0a0a] overflow-x-hidden">
      <ScrollProgress />
      <Navbar />

      <section className="relative pt-32 pb-20 px-6">
        <div className="max-w-[1400px] mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span className="label block mb-6">Service 03</span>
            <h1 className="editorial-heading text-5xl md:text-7xl lg:text-8xl mb-8">
              Audio <span className="text-gradient-gold">Campaigns</span>
            </h1>
            <p className="text-neutral-400 text-lg md:text-xl max-w-2xl leading-relaxed">
              Targeted audio ads played during rides. Perfect for local businesses, 
              events, and product launches. Your voice in every journey.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 border-t border-neutral-900">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <span className="label block mb-6">The sound of your brand</span>
              <h2 className="editorial-heading text-3xl md:text-4xl mb-8">
                Speak directly to your audience
              </h2>
              <div className="space-y-6 text-neutral-400 leading-relaxed">
                <p>
                  In the confined space of an auto-rickshaw, audio has unmatched power. 
                  Passengers are captive listeners — no headphones, no skipping, no escape. 
                  Your 10-15 second audio spot plays between music tracks or radio segments, 
                  creating a natural, non-intrusive advertising experience.
                </p>
                <p>
                  Whether it's a catchy jingle for a new restaurant, a store announcement 
                  for a sale, or an event reminder, audio campaigns drive immediate action. 
                  Our geo-targeting system ensures the right message plays in the right neighborhood.
                </p>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-neutral-800 bg-[#111]">
              <Image
                src="/audio-campaign-hero.jpg"
                alt="Audio speaker inside auto-rickshaw"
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
          <h2 className="editorial-heading text-3xl md:text-4xl mb-16">Why audio works</h2>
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
          <h2 className="editorial-heading text-3xl md:text-4xl mb-16">Packages</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {pricing.map((p, i) => (
              <motion.div key={p.plan} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.15 }} viewport={{ once: true }}
                className={`border rounded-2xl p-8 ${p.plan === 'Standard' ? 'border-gold-400/30 bg-[#111]' : 'border-neutral-900 bg-[#0a0a0a]'}`}>
                <div className="text-xs uppercase tracking-wider text-neutral-500 mb-2">{p.plan}</div>
                <div className="font-display text-4xl text-neutral-100 mb-1">{p.price}</div>
                <div className="text-neutral-600 text-sm mb-8">{p.spots} · {p.duration}</div>
                <ul className="space-y-3 mb-10">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-sm text-neutral-400">
                      <CheckCircle size={14} className="text-gold-400 shrink-0" />{f}
                    </li>
                  ))}
                </ul>
                <a href="/#contact" className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-all ${p.plan === 'Standard' ? 'bg-gold-400 text-[#0a0a0a] hover:bg-gold-500' : 'border border-neutral-800 text-neutral-300 hover:border-gold-400 hover:text-gold-400'}`}>
                  Get Started <ArrowRight size={14} />
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 border-t border-neutral-900">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 text-center">
          <h2 className="editorial-heading text-4xl md:text-5xl mb-6">Let your brand be heard</h2>
          <p className="text-neutral-500 mb-10 max-w-lg mx-auto">Launch an audio campaign that resonates across South India.</p>
          <a href="/#contact" className="inline-flex items-center gap-3 px-8 py-4 bg-neutral-100 text-[#0a0a0a] rounded-full font-medium text-sm hover:bg-gold-400 transition-colors duration-500">
            Start Your Campaign <ArrowRight size={16} />
          </a>
        </div>
      </section>

      <Footer />
    </main>
  )
}