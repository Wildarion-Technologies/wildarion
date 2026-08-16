'use client'

import { motion } from 'framer-motion'
import { FileText } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../sections/Footer'
import ScrollProgress from '../components/ScrollProgress'

export default function TermsPage() {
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
              Terms & <span className="text-gradient-gold">Conditions</span>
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
              <h2 className="font-display text-xl text-neutral-200 mb-4">1. Acceptance of Terms</h2>
              <p>By accessing and using the WILDARION ADVERTISEMENTS website and services, you accept and agree to be bound by these Terms & Conditions. If you do not agree, please do not use our services.</p>
            </section>

            <section>
              <h2 className="font-display text-xl text-neutral-200 mb-4">2. Services Description</h2>
              <p>WILDARION ADVERTISEMENTS provides outdoor transit media solutions including auto-rickshaw vinyl wraps, digital screen advertising, audio campaigns, fleet takeovers, and analytics services.</p>
            </section>

            <section>
              <h2 className="font-display text-xl text-neutral-200 mb-4">3. Campaign Booking & Payment</h2>
              <p>All campaign bookings require a signed insertion order and 50% advance payment. The remaining 50% is due before campaign launch. GST at 18% is applicable on all services.</p>
            </section>

            <section>
              <h2 className="font-display text-xl text-neutral-200 mb-4">4. Creative Content Guidelines</h2>
              <p>All ad creatives must comply with Indian advertising standards and ASCI guidelines. WILDARION reserves the right to reject creatives that are obscene, defamatory, misleading, or violate intellectual property rights.</p>
            </section>

            <section>
              <h2 className="font-display text-xl text-neutral-200 mb-4">5. Campaign Duration & Modifications</h2>
              <p>Campaigns run for the booked duration only. Extensions require 7 days prior notice. Route modifications during an active campaign may incur additional charges.</p>
            </section>

            <section>
              <h2 className="font-display text-xl text-neutral-200 mb-4">6. Cancellation & Refund Policy</h2>
              <p>Cancellations made 15+ days before launch receive a full refund minus 10% processing fee. Cancellations 7-14 days before launch receive 50% refund. Cancellations within 7 days are non-refundable.</p>
            </section>

            <section>
              <h2 className="font-display text-xl text-neutral-200 mb-4">7. Intellectual Property</h2>
              <p>All website content, logos, trademarks, and campaign analytics systems are the property of WILDARION ADVERTISEMENTS. Clients retain ownership of their brand creatives but grant WILDARION a license to reproduce them for campaign execution.</p>
            </section>

            <section>
              <h2 className="font-display text-xl text-neutral-200 mb-4">8. Limitation of Liability</h2>
              <p>WILDARION's liability is limited to the value of the specific campaign fee paid. We are not liable for indirect, incidental, or consequential damages.</p>
            </section>

            <section>
              <h2 className="font-display text-xl text-neutral-200 mb-4">9. Governing Law</h2>
              <p>These terms are governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of the courts in Vellore, Tamil Nadu.</p>
            </section>

            <section>
              <h2 className="font-display text-xl text-neutral-200 mb-4">10. Contact</h2>
              <p>For legal inquiries, contact us at wildarion.team@gmail.com or write to: WILDARION ADVERTISEMENTS, No 18 Varriyar Street, Indra Nagar Poonthotham, Velapadi, Vellore 632001.</p>
            </section>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}