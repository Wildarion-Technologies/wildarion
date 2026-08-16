'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { MessageSquare, PhoneCall, Palette, Truck, Rocket, BarChart2 } from 'lucide-react'
import TextReveal from '../components/TextReveal'

const steps = [
  {
    num: '01',
    icon: MessageSquare,
    title: 'Contact Us',
    desc: 'Fill out the campaign brief form or call us directly. Tell us your brand, goals, and target cities.',
  },
  {
    num: '02',
    icon: PhoneCall,
    title: 'We Call You Back',
    desc: 'Our team reaches out within 12 hours to discuss requirements, budget, and preferred ad formats.',
  },
  {
    num: '03',
    icon: Palette,
    title: 'Design & Approval',
    desc: 'Share your creative or let our team craft one. We send the design for your approval before printing.',
  },
  {
    num: '04',
    icon: Truck,
    title: 'Routes & Auto Count',
    desc: 'Choose target routes and number of autos. We have 100+ autos in every district ready for deployment.',
  },
  {
    num: '05',
    icon: Rocket,
    title: 'Deployment',
    desc: 'Once approved, we print, install, and deploy. Your ads hit the road within 100 hours.',
  },
  {
    num: '06',
    icon: BarChart2,
    title: 'Track & Optimize',
    desc: 'Access real-time GPS tracking and impression dashboards. We optimize routes mid-campaign.',
  },
]

export default function HowItWorks() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="process" className="relative py-32 md:py-40 border-t border-neutral-900">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="max-w-3xl mb-20">
          <span className="label block mb-6">Our work process</span>
          <TextReveal
            tag="h2"
            className="editorial-heading text-4xl md:text-5xl lg:text-6xl"
          >
            Fast & reliable, focused on premium client service
          </TextReveal>
        </div>

        <div ref={ref} className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-neutral-900 border border-neutral-900">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.7 }}
              className="bg-[#0a0a0a] p-10 md:p-12 group hover:bg-[#111] transition-colors duration-500"
            >
              <div className="flex items-start justify-between mb-8">
                <div className="w-12 h-12 rounded-full border border-neutral-800 flex items-center justify-center group-hover:border-gold-400/50 transition-colors">
                  <step.icon size={20} className="text-neutral-400 group-hover:text-gold-400 transition-colors" strokeWidth={1.5} />
                </div>
                <span className="text-xs text-neutral-700 font-display">{step.num}</span>
              </div>
              <h3 className="font-display text-xl text-neutral-100 mb-4">
                {step.title}
              </h3>
              <p className="text-neutral-500 leading-relaxed text-sm">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}