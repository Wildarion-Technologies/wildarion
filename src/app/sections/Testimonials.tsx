'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Quote } from 'lucide-react'
import TextReveal from '../components/TextReveal'

const testimonials = [
  {
    name: 'Rajesh Krishnan',
    role: 'CMO, Saravana Stores',
    content: 'WILDARION transformed our festival campaign. The auto digital screens in Chennai generated foot traffic we could literally measure. 40% increase in store visits.',
  },
  {
    name: 'Priya Venkatesh',
    role: 'Marketing Head, FreshToHome',
    content: 'The route-specific targeting is unmatched. We advertised on autos plying through IT corridors in Bangalore and saw direct app installs spike.',
  },
  {
    name: 'Karthik Subramanian',
    role: 'Founder, Zoho Kitchen',
    content: 'As a local restaurant chain, we needed hyper-local reach. WILDARION covered every neighborhood in Coimbatore. Our lunch rush increased by 60%.',
  },
]

export default function Testimonials() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  return (
    <section className="relative py-32 md:py-40 border-t border-neutral-900">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="max-w-3xl mb-20">
          <span className="label block mb-6">Experiences</span>
          <TextReveal
            tag="h2"
            className="editorial-heading text-4xl md:text-5xl"
          >
            Trusted by South India's biggest brands
          </TextReveal>
        </div>

        <div ref={ref} className="grid md:grid-cols-3 gap-px bg-neutral-900 border border-neutral-900">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.7 }}
              className="bg-[#0a0a0a] p-10 md:p-12"
            >
              <Quote size={28} className="text-neutral-800 mb-8" strokeWidth={1} />
              <p className="text-neutral-400 leading-[1.8] mb-10 text-sm">
                "{t.content}"
              </p>
              <div>
                <div className="font-display text-lg text-neutral-200">{t.name}</div>
                <div className="text-xs text-neutral-600 mt-1">{t.role}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}