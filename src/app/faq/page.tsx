'use client'

import { motion } from 'framer-motion'
import { ChevronDown, HelpCircle } from 'lucide-react'
import { useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../sections/Footer'
import ScrollProgress from '../components/ScrollProgress'

const faqs = [
  {
    q: 'What is auto-rickshaw advertising and how does it work?',
    a: 'Auto-rickshaw advertising places your brand on the exterior (vinyl wraps) or interior (digital screens) of auto-rickshaws. Our fleet of 1000+ autos operates across Bangalore, Chennai, and Tamil Nadu, ensuring your ad travels through high-traffic areas daily. We handle design, printing, installation, and campaign tracking end-to-end.',
  },
  {
    q: 'Which cities do you currently operate in?',
    a: 'We have active operations in Bangalore, Chennai, Coimbatore, Madurai, Trichy, Salem, Erode, Tiruppur, Vellore, Thanjavur, Hosur, Mysore, and 40+ other cities across South India.',
  },
  {
    q: 'What ad formats do you offer?',
    a: 'We offer six primary formats: (1) Full-body vinyl wraps, (2) HD digital screen ads inside autos, (3) Audio campaigns, (4) Fleet takeover, (5) QR + NFC interactive ads, and (6) Rear-panel branding. All formats are weather-proof and UV-resistant.',
  },
  {
    q: 'How much does a campaign cost?',
    a: 'Campaign pricing depends on city selection, fleet size, duration, and ad format. A starter campaign in one city begins at ₹15,000/month. Multi-city fleet takeovers are priced custom. Contact us for a detailed quote.',
  },
  {
    q: 'How long does it take to launch a campaign?',
    a: 'From first contact to ads on the road takes 100 hours. Step 1: Contact us. Step 2: Our team calls back within 12 hours. Step 3: Design approval. Step 4: Choose routes and auto count. Step 5: Deployment.',
  },
  {
    q: 'Do you provide campaign analytics and reporting?',
    a: 'Yes. Every campaign includes access to our real-time analytics dashboard showing GPS route tracking, estimated impression counts, route heatmaps, and demographic insights.',
  },
  {
    q: 'Can I choose specific routes or areas?',
    a: 'Absolutely. Our route-specific targeting allows you to select exact neighborhoods, commercial zones, or transit corridors.',
  },
  {
    q: 'What is the minimum campaign duration?',
    a: 'The minimum booking is 15 days for vinyl wraps and 7 days for digital screen ads. Fleet takeovers require a 30-day minimum.',
  },
  {
    q: 'Are the ads weather-proof?',
    a: 'Yes. All vinyl wraps use 3M-certified, weather-proof, UV-resistant materials with a lifespan of 12+ months. Digital screens are shock-proof and operate in all weather conditions.',
  },
  {
    q: 'How do I get started?',
    a: 'Fill out the contact form on our website or call +91 94459 30434. Our campaign strategists will contact you within 12 hours to discuss your auto advertising needs.',
  },
]

function FAQItem({ faq, index }: { faq: typeof faqs[0]; index: number }) {
  const [open, setOpen] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      viewport={{ once: true }}
      className="border-b border-neutral-900 last:border-0"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-8 text-left group"
      >
        <span className="font-display text-lg md:text-xl text-neutral-200 pr-8 group-hover:text-gold-400 transition-colors">
          {faq.q}
        </span>
        <ChevronDown
          size={20}
          className={`text-neutral-600 shrink-0 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
        />
      </button>
      <motion.div
        initial={false}
        animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="overflow-hidden"
      >
        <p className="pb-8 text-neutral-500 leading-relaxed max-w-3xl text-sm">{faq.a}</p>
      </motion.div>
    </motion.div>
  )
}

export default function FAQPage() {
  return (
    <main className="relative min-h-screen bg-[#0a0a0a] overflow-x-hidden">
      <ScrollProgress />
      <Navbar />
      
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-16"
          >
            <span className="label block mb-6">Help Center</span>
            <h1 className="editorial-heading text-5xl md:text-6xl mb-6">
              Frequently Asked <span className="text-gradient-gold">Questions</span>
            </h1>
            <p className="text-neutral-500 text-lg">
              Everything you need to know about auto advertising with WILDARION.
            </p>
          </motion.div>

          <div className="border border-neutral-900 rounded-2xl p-8 md:p-12 bg-[#111]">
            {faqs.map((faq, i) => (
              <FAQItem key={i} faq={faq} index={i} />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-16 text-center"
          >
            <p className="text-neutral-500 mb-6">Still have questions?</p>
            <a
              href="/#contact"
              className="inline-flex items-center gap-2 px-8 py-4 border border-neutral-800 text-neutral-300 rounded-full hover:border-gold-400 hover:text-gold-400 transition-all duration-500"
            >
              Contact Our Team →
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}