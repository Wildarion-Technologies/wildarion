'use client'

import { motion } from 'framer-motion'
import { Smartphone, QrCode, Nfc, MousePointer, TrendingUp, Sparkles, CheckCircle, ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Navbar from '../../components/Navbar'
import Footer from '../../sections/Footer'
import ScrollProgress from '../../components/ScrollProgress'

const features = [
  { icon: QrCode, title: 'Dynamic QR Codes', desc: 'Each auto carries a unique QR code. Track scans by vehicle, route, and time of day with pixel-perfect accuracy.' },
  { icon: Nfc, title: 'NFC Tap-to-Connect', desc: 'Passengers tap their phone on the NFC sticker to open your website, app, or offer page instantly.' },
  { icon: MousePointer, title: 'High Conversion Rate', desc: 'QR + NFC campaigns see 12x higher engagement than traditional OOH. The path from ad to action is one second.' },
  { icon: TrendingUp, title: 'Attribution Tracking', desc: 'Know exactly which autos and routes drive the most traffic. Optimize spend in real time.' },
  { icon: Sparkles, title: 'Gamified Experiences', desc: 'Run spin-to-win, scratch cards, or discount codes triggered by scan. Turn passive viewers into active participants.' },
]

const pricing = [
  { plan: 'Starter', reach: '25 Autos', duration: '30 Days', price: '₹12,000', features: ['Static QR Codes', 'Basic Scan Analytics', '1 Landing Page', 'NFC Stickers'] },
  { plan: 'Growth', reach: '100 Autos', duration: '60 Days', price: '₹45,000', features: ['Dynamic QR Codes', 'Route Analytics', '3 Landing Pages', 'NFC + QR Combo', 'A/B Testing'] },
  { plan: 'Enterprise', reach: '500+ Autos', duration: '90 Days', price: 'Custom', features: ['Dynamic + Gamified', 'Full Attribution', 'Unlimited Pages', 'Custom NFC Design', 'CRM Integration'] },
]

export default function QrNfcPage() {
  return (
    <main className="relative min-h-screen bg-[#0a0a0a] overflow-x-hidden">
      <ScrollProgress />
      <Navbar />

      <section className="relative pt-32 pb-20 px-6">
        <div className="max-w-[1400px] mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span className="label block mb-6">Service 05</span>
            <h1 className="editorial-heading text-5xl md:text-7xl lg:text-8xl mb-8">
              QR + NFC <span className="text-gradient-gold">Integration</span>
            </h1>
            <p className="text-neutral-400 text-lg md:text-xl max-w-2xl leading-relaxed">
              Interactive ads with scannable QR codes and NFC taps. 
              Drive traffic directly to your digital platforms from every ride.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 border-t border-neutral-900">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <span className="label block mb-6">Bridge physical & digital</span>
              <h2 className="editorial-heading text-3xl md:text-4xl mb-8">
                One tap from street to store
              </h2>
              <div className="space-y-6 text-neutral-400 leading-relaxed">
                <p>
                  Every auto becomes a conversion funnel. A passenger spots your vinyl wrap, 
                  taps the NFC sticker or scans the QR code, and lands on your offer page — 
                  all within three seconds. No typing URLs. No searching. Zero friction.
                </p>
                <p>
                  Our dynamic QR system assigns a unique code to every vehicle, so you know 
                  exactly which routes and neighborhoods deliver the highest ROI. Pair this 
                  with retargeting pixels and you have a full-funnel marketing machine on wheels.
                </p>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-neutral-800 bg-[#111]">
              <Image
                src="/qr-nfc-hero.jpg"
                alt="Phone scanning QR code in auto-rickshaw"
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
          <h2 className="editorial-heading text-3xl md:text-4xl mb-16">The future of OOH is interactive</h2>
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
          <h2 className="editorial-heading text-3xl md:text-4xl mb-16">Interactive packages</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {pricing.map((p, i) => (
              <motion.div key={p.plan} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.15 }} viewport={{ once: true }}
                className={`border rounded-2xl p-8 ${p.plan === 'Growth' ? 'border-gold-400/30 bg-[#111]' : 'border-neutral-900 bg-[#0a0a0a]'}`}>
                <div className="text-xs uppercase tracking-wider text-neutral-500 mb-2">{p.plan}</div>
                <div className="font-display text-4xl text-neutral-100 mb-1">{p.price}</div>
                <div className="text-neutral-600 text-sm mb-8">{p.reach} · {p.duration}</div>
                <ul className="space-y-3 mb-10">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-sm text-neutral-400">
                      <CheckCircle size={14} className="text-gold-400 shrink-0" />{f}
                    </li>
                  ))}
                </ul>
                <a href="/#contact" className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-all ${p.plan === 'Growth' ? 'bg-gold-400 text-[#0a0a0a] hover:bg-gold-500' : 'border border-neutral-800 text-neutral-300 hover:border-gold-400 hover:text-gold-400'}`}>
                  Get Started <ArrowRight size={14} />
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 border-t border-neutral-900">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 text-center">
          <h2 className="editorial-heading text-4xl md:text-5xl mb-6">Turn every ride into a conversion</h2>
          <p className="text-neutral-500 mb-10 max-w-lg mx-auto">Launch a QR + NFC campaign and close the gap between outdoor and digital.</p>
          <a href="/#contact" className="inline-flex items-center gap-3 px-8 py-4 bg-neutral-100 text-[#0a0a0a] rounded-full font-medium text-sm hover:bg-gold-400 transition-colors duration-500">
            Start Your Campaign <ArrowRight size={16} />
          </a>
        </div>
      </section>

      <Footer />
    </main>
  )
}