'use client'

import { motion } from 'framer-motion'
import { Palette, Shield, Sun, Droplets, Ruler, Truck, CheckCircle, ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Navbar from '../../components/Navbar'
import Footer from '../../sections/Footer'
import ScrollProgress from '../../components/ScrollProgress'

const features = [
  { icon: Shield, title: '3M Certified Vinyl', desc: 'Premium cast vinyl with air-release technology for bubble-free application and clean removal.' },
  { icon: Sun, title: 'UV Resistant', desc: 'Laminated with UV-protective film that prevents fading for 12+ months under harsh Indian sun.' },
  { icon: Droplets, title: 'Weather Proof', desc: 'Waterproof, dustproof, and resistant to monsoon conditions. Your ad stays crisp year-round.' },
  { icon: Ruler, title: 'Full Body Coverage', desc: 'From roof to bumper, every panel of the auto becomes your canvas. Maximum street visibility.' },
  { icon: Truck, title: 'Mobile Billboard', desc: 'Each wrapped auto travels 80-120 km daily across high-traffic routes. Unmissable presence.' },
]

const pricing = [
  { plan: 'Panel Ads', coverage: 'Rear & Side Panels', duration: '30 Days', price: '₹8,000', features: ['2 Panels', '3M Vinyl', 'Basic Design', 'Installation'] },
  { plan: 'Half Wrap', coverage: '50% Body Coverage', duration: '60 Days', price: '₹25,000', features: ['Full Sides', 'Premium Vinyl', 'Custom Design', 'GPS Tracking'] },
  { plan: 'Full Wrap', coverage: '100% Body Coverage', duration: '90 Days', price: '₹45,000', features: ['Complete Body', '3M Premium', 'Creative Design', 'Analytics', 'Priority Routes'] },
]

export default function VinylWrapPage() {
  return (
    <main className="relative min-h-screen bg-[#0a0a0a] overflow-x-hidden">
      <ScrollProgress />
      <Navbar />

      <section className="relative pt-32 pb-20 px-6">
        <div className="max-w-[1400px] mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span className="label block mb-6">Service 02</span>
            <h1 className="editorial-heading text-5xl md:text-7xl lg:text-8xl mb-8">
              Vinyl Wrap <span className="text-gradient-gold">Branding</span>
            </h1>
            <p className="text-neutral-400 text-lg md:text-xl max-w-2xl leading-relaxed">
              Full-body auto wraps that turn every vehicle into a moving billboard. 
              Weather-proof, UV-resistant materials built for Indian roads.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 border-t border-neutral-900">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <span className="label block mb-6">The medium</span>
              <h2 className="editorial-heading text-3xl md:text-4xl mb-8">
                Your brand, wrapped around the city
              </h2>
              <div className="space-y-6 text-neutral-400 leading-relaxed">
                <p>
                  Vinyl wrap branding is the most impactful form of outdoor transit advertising. 
                  A fully wrapped auto-rickshaw generates 40,000+ daily impressions as it weaves 
                  through traffic, stands at signals, and parks in crowded market areas.
                </p>
                <p>
                  We use only 3M-certified cast vinyl with protective lamination. The material 
                  stretches to fit every curve of the auto body and peels off cleanly at campaign 
                  end without damaging the vehicle paint.
                </p>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-neutral-800 bg-[#111]">
              <Image
                src="/vinyl-wrap-hero.jpg"
                alt="Vinyl wrapped auto-rickshaw fleet"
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
          <h2 className="editorial-heading text-3xl md:text-4xl mb-16">Built for Indian conditions</h2>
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
          <h2 className="editorial-heading text-3xl md:text-4xl mb-16">Coverage options</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {pricing.map((p, i) => (
              <motion.div key={p.plan} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.15 }} viewport={{ once: true }}
                className={`border rounded-2xl p-8 ${p.plan === 'Full Wrap' ? 'border-gold-400/30 bg-[#111]' : 'border-neutral-900 bg-[#0a0a0a]'}`}>
                <div className="text-xs uppercase tracking-wider text-neutral-500 mb-2">{p.plan}</div>
                <div className="font-display text-4xl text-neutral-100 mb-1">{p.price}</div>
                <div className="text-neutral-600 text-sm mb-8">{p.coverage} · {p.duration}</div>
                <ul className="space-y-3 mb-10">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-sm text-neutral-400">
                      <CheckCircle size={14} className="text-gold-400 shrink-0" />{f}
                    </li>
                  ))}
                </ul>
                <a href="/#contact" className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-all ${p.plan === 'Full Wrap' ? 'bg-gold-400 text-[#0a0a0a] hover:bg-gold-500' : 'border border-neutral-800 text-neutral-300 hover:border-gold-400 hover:text-gold-400'}`}>
                  Get Started <ArrowRight size={14} />
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 border-t border-neutral-900">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 text-center">
          <h2 className="editorial-heading text-4xl md:text-5xl mb-6">Wrap the city in your brand</h2>
          <p className="text-neutral-500 mb-10 max-w-lg mx-auto">Get a custom vinyl wrap quote for your fleet campaign.</p>
          <a href="/#contact" className="inline-flex items-center gap-3 px-8 py-4 bg-neutral-100 text-[#0a0a0a] rounded-full font-medium text-sm hover:bg-gold-400 transition-colors duration-500">
            Start Your Campaign <ArrowRight size={16} />
          </a>
        </div>
      </section>

      <Footer />
    </main>
  )
}