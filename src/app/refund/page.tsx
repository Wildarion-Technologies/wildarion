'use client'

import { motion } from 'framer-motion'
import { RefreshCcw } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../sections/Footer'
import ScrollProgress from '../components/ScrollProgress'

export default function RefundPage() {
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
              Cancellation & <span className="text-gradient-gold">Refund Policy</span>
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
              <h2 className="font-display text-xl text-neutral-200 mb-4">1. Overview</h2>
              <p>This policy outlines the terms for cancelling advertising campaigns and requesting refunds. By booking a campaign with WILDARION ADVERTISEMENTS, you agree to these terms.</p>
            </section>

            <section>
              <h2 className="font-display text-xl text-neutral-200 mb-4">2. Cancellation Timeframes</h2>
              <div className="space-y-4">
                <div className="p-4 rounded-lg bg-[#0a0a0a] border border-neutral-900">
                  <h3 className="text-neutral-300 mb-1">15+ Days Before Launch</h3>
                  <p>Full refund minus 10% administrative processing fee.</p>
                </div>
                <div className="p-4 rounded-lg bg-[#0a0a0a] border border-neutral-900">
                  <h3 className="text-neutral-300 mb-1">7–14 Days Before Launch</h3>
                  <p>50% refund of total campaign value.</p>
                </div>
                <div className="p-4 rounded-lg bg-[#0a0a0a] border border-neutral-900">
                  <h3 className="text-neutral-300 mb-1">Less Than 7 Days Before Launch</h3>
                  <p>No refund. Materials have been ordered and fleet slots reserved.</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl text-neutral-200 mb-4">3. Active Campaigns</h2>
              <p>Once a campaign is live, no refunds will be issued. In exceptional circumstances (force majeure, government restrictions), we may offer campaign credits for future bookings at our discretion.</p>
            </section>

            <section>
              <h2 className="font-display text-xl text-neutral-200 mb-4">4. Refund Process</h2>
              <p>Refund requests must be submitted in writing to wildarion.team@gmail.com with your campaign ID and reason for cancellation. Approved refunds are processed within 14 business days to the original payment method.</p>
            </section>

            <section>
              <h2 className="font-display text-xl text-neutral-200 mb-4">5. Non-Refundable Items</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>Custom design and creative development fees</li>
                <li>Third-party printing and material costs once ordered</li>
                <li>Rush order surcharges</li>
                <li>GST collected on the transaction</li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-xl text-neutral-200 mb-4">6. Force Majeure</h2>
              <p>WILDARION is not liable for delays or cancellations caused by events beyond our control including natural disasters, government orders, strikes, or pandemics.</p>
            </section>

            <section>
              <h2 className="font-display text-xl text-neutral-200 mb-4">7. Contact</h2>
              <p>For cancellation requests, contact wildarion.team@gmail.com or call +91 94459 30434 (Mon–Sat, 9 AM–7 PM).</p>
            </section>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}