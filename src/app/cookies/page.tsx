'use client'

import { motion } from 'framer-motion'
import { Cookie } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../sections/Footer'
import ScrollProgress from '../components/ScrollProgress'

export default function CookiesPage() {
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
            <span className="label block mb-6">Legal</span>
            <h1 className="editorial-heading text-5xl md:text-6xl mb-6">
              Cookie <span className="text-gradient-gold">Policy</span>
            </h1>
            <p className="text-neutral-600 text-sm">Last updated: August 15, 2026</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="border border-neutral-900 rounded-2xl p-8 md:p-12 bg-[#111] space-y-10 text-neutral-400 leading-relaxed text-sm"
          >
            <section>
              <h2 className="font-display text-xl text-neutral-200 mb-4">1. What Are Cookies</h2>
              <p>Cookies are small text files stored on your device when you visit a website. They help us recognize your device, remember preferences, and understand how you interact with our site.</p>
            </section>

            <section>
              <h2 className="font-display text-xl text-neutral-200 mb-4">2. Types of Cookies We Use</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-neutral-300 mb-1">Essential Cookies</h3>
                  <p>Required for the website to function properly. These cannot be disabled.</p>
                </div>
                <div>
                  <h3 className="text-neutral-300 mb-1">Analytics Cookies</h3>
                  <p>Help us understand visitor behavior through Google Analytics. All data is anonymized.</p>
                </div>
                <div>
                  <h3 className="text-neutral-300 mb-1">Functionality Cookies</h3>
                  <p>Remember your preferences like language selection and form inputs.</p>
                </div>
                <div>
                  <h3 className="text-neutral-300 mb-1">Marketing Cookies</h3>
                  <p>Used to deliver relevant advertisements and measure campaign performance.</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl text-neutral-200 mb-4">3. Managing Cookies</h2>
              <p>You can control cookies through your browser settings:</p>
              <ul className="list-disc pl-6 space-y-2 mt-2">
                <li>Chrome: Settings → Privacy and Security → Cookies</li>
                <li>Safari: Preferences → Privacy → Cookies</li>
                <li>Firefox: Options → Privacy & Security → Cookies</li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-xl text-neutral-200 mb-4">4. Contact</h2>
              <p>For cookie-related questions, email wildarion.team@gmail.com.</p>
            </section>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}