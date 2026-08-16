'use client'

import { motion } from 'framer-motion'
import { Shield } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../sections/Footer'
import ScrollProgress from '../components/ScrollProgress'

export default function PrivacyPage() {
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
              Privacy <span className="text-gradient-gold">Policy</span>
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
              <h2 className="font-display text-xl text-neutral-200 mb-4">1. Introduction</h2>
              <p>WILDARION ADVERTISEMENTS ("we", "our", "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information.</p>
            </section>

            <section>
              <h2 className="font-display text-xl text-neutral-200 mb-4">2. Information We Collect</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong className="text-neutral-300">Personal Information:</strong> Name, email address, phone number, company name, and billing details.</li>
                <li><strong className="text-neutral-300">Usage Data:</strong> IP address, browser type, pages visited, time spent on site via cookies and analytics tools.</li>
                <li><strong className="text-neutral-300">Campaign Data:</strong> Creative assets, target demographics, and performance metrics.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-xl text-neutral-200 mb-4">3. How We Use Your Information</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>To respond to inquiries and provide advertising services</li>
                <li>To process payments and send invoices</li>
                <li>To analyze website traffic and improve user experience</li>
                <li>To send promotional emails (with opt-out option)</li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-xl text-neutral-200 mb-4">4. Cookies & Tracking</h2>
              <p>We use cookies and similar tracking technologies to enhance your browsing experience. You can disable cookies through your browser settings.</p>
            </section>

            <section>
              <h2 className="font-display text-xl text-neutral-200 mb-4">5. Data Sharing & Disclosure</h2>
              <p>We do not sell your personal data. We may share information with service providers (payment gateways, cloud hosting) and legal authorities when required by law.</p>
            </section>

            <section>
              <h2 className="font-display text-xl text-neutral-200 mb-4">6. Data Security</h2>
              <p>We implement industry-standard security measures including SSL encryption, secure servers, and access controls.</p>
            </section>

            <section>
              <h2 className="font-display text-xl text-neutral-200 mb-4">7. Your Rights</h2>
              <p>You have the right to access, correct, or delete your personal data. To exercise these rights, email us at wildarion.team@gmail.com. We will respond within 30 days.</p>
            </section>

            <section>
              <h2 className="font-display text-xl text-neutral-200 mb-4">8. Data Retention</h2>
              <p>We retain personal data for as long as necessary to fulfill the purposes outlined in this policy. Campaign data is retained for 3 years for tax and legal compliance.</p>
            </section>

            <section>
              <h2 className="font-display text-xl text-neutral-200 mb-4">9. Contact Us</h2>
              <p>For privacy-related questions, contact our Data Protection Officer at wildarion.team@gmail.com or write to: No 18 Varriyar Street, Indra Nagar Poonthotham, Velapadi, Vellore 632001.</p>
            </section>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}