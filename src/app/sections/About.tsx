'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion } from 'framer-motion'
import Image from 'next/image'
import TextReveal from '../components/TextReveal'

gsap.registerPlugin(ScrollTrigger)

export default function About() {
  const sectionRef = useRef<HTMLElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!sectionRef.current || !imageRef.current) return
    const ctx = gsap.context(() => {
      gsap.from(imageRef.current, {
        scale: 1.15,
        opacity: 0,
        duration: 1.5,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 60%',
        },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="about" ref={sectionRef} className="relative py-32 md:py-40 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div className="order-2 lg:order-1 space-y-10">
            <div>
              <span className="label block mb-6">About us</span>
              <TextReveal
                tag="h2"
                className="editorial-heading text-4xl md:text-5xl lg:text-6xl"
              >
                We engineer visibility across South India
              </TextReveal>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-6 text-neutral-400 leading-[1.8] text-lg"
            >
              <p>
                Founded in 2026, WILDARION ADVERTISEMENTS is the fresh force behind 
                successful brand campaigns across South India. We don't just place ads — 
                we engineer visibility.
              </p>
              <p>
                Our growing network of <span className="text-neutral-200">1000+ auto-rickshaws</span> operates 
                across Bangalore's tech corridors, Chennai's bustling streets, and 
                every major town in Tamil Nadu.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              viewport={{ once: true }}
              className="flex items-center gap-8 pt-4"
            >
              <div>
                <div className="font-display text-4xl text-neutral-100">1000+</div>
                <div className="text-sm text-neutral-500 mt-1">Active Autos</div>
              </div>
              <div className="w-px h-12 bg-neutral-800" />
              <div>
                <div className="font-display text-4xl text-neutral-100">50+</div>
                <div className="text-sm text-neutral-500 mt-1">Cities Covered</div>
              </div>
              <div className="w-px h-12 bg-neutral-800" />
              <div>
                <div className="font-display text-4xl text-neutral-100">100+</div>
                <div className="text-sm text-neutral-500 mt-1">Autos per District</div>
              </div>
            </motion.div>
          </div>

          <div ref={imageRef} className="order-1 lg:order-2 relative">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-neutral-800 bg-[#111]">
              <Image
                src="/india-map.png"
                alt="WILDARION Coverage Map"
                fill
                className="object-contain p-8 opacity-80"
                priority
              />
            </div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
              viewport={{ once: true }}
              className="absolute -bottom-6 -left-6 bg-[#111] border border-neutral-800 p-6 rounded-xl"
            >
              <div className="font-display text-3xl text-gold-400">100%</div>
              <div className="text-sm text-neutral-500 mt-1">Major TN Routes</div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}