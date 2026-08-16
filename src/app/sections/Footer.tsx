'use client'

import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Instagram, Linkedin, Twitter, ArrowUpRight } from 'lucide-react'
import Image from 'next/image'

const footerLinks = {
  Company: [
    { name: 'About Us', href: '/#about' },
    { name: 'Our Team', href: '/#about' },
    { name: 'Careers', href: '/#contact' },
    { name: 'Press & Media', href: '/#contact' },
  ],
  Services: [
    { name: 'Digital Screen Ads', href: '/#services' },
    { name: 'Vinyl Wraps', href: '/#services' },
    { name: 'Fleet Takeover', href: '/#services' },
    { name: 'Analytics', href: '/#services' },
  ],
  Cities: [
    { name: 'Bangalore', href: '/#work' },
    { name: 'Chennai', href: '/#work' },
    { name: 'Coimbatore', href: '/#work' },
    { name: 'Madurai', href: '/#work' },
    { name: 'View All', href: '/#work' },
  ],
  Resources: [
    { name: 'Case Studies', href: '/#work' },
    { name: 'Blog', href: '/#contact' },
    { name: 'Ad Specs', href: '/#services' },
    { name: 'FAQs', href: '/faq' },
  ],
  Legal: [
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Terms of Service', href: '/terms' },
    { name: 'Cookie Policy', href: '/cookies' },
    { name: 'Refund Policy', href: '/refund' },
  ],
}

export default function Footer() {
  return (
    <footer className="relative bg-[#0a0a0a] pt-24 pb-8 border-t border-neutral-900">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-12 mb-20">
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center gap-3">
              <div className="relative w-9 h-9 rounded-full overflow-hidden bg-white">
                <Image
                  src="/logo.png"
                  alt="WILDARION"
                  fill
                  className="object-contain p-0.5"
                />
              </div>
              <span className="font-display text-lg text-neutral-100">WILDARION</span>
            </div>
            <p className="text-neutral-600 text-sm leading-relaxed max-w-xs">
              South India's fastest-growing auto-rickshaw advertising network. 
              Connecting brands with millions of commuters since 2026.
            </p>
            <div className="flex items-center gap-4">
              {[Instagram, Linkedin, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-full border border-neutral-800 flex items-center justify-center text-neutral-500 hover:border-gold-400 hover:text-gold-400 transition-all duration-500"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-xs uppercase tracking-[0.2em] text-neutral-500 mb-6 font-medium">{title}</h4>
              <ul className="space-y-4">
                {links.map((link) => (
                  <li key={link.name}>
                    <a href={link.href} className="text-neutral-400 hover:text-neutral-200 text-sm transition-colors flex items-center gap-1 group">
                      {link.name}
                      <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-neutral-900 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-neutral-700 text-xs">
            © 2026 WILDARION ADVERTISEMENTS. All rights reserved.
          </p>
          <div className="flex items-center gap-8 text-xs text-neutral-700">
            <a href="/privacy" className="hover:text-neutral-400 transition-colors">Privacy</a>
            <a href="/terms" className="hover:text-neutral-400 transition-colors">Terms</a>
            <a href="/cookies" className="hover:text-neutral-400 transition-colors">Cookies</a>
            <a href="/refund" className="hover:text-neutral-400 transition-colors">Refund</a>
          </div>
        </div>
      </div>

      <motion.a
        href="#"
        whileHover={{ y: -4 }}
        className="fixed bottom-8 right-8 w-12 h-12 rounded-full bg-neutral-100 text-[#0a0a0a] flex items-center justify-center hover:bg-gold-400 transition-colors z-40"
      >
        <ArrowUpRight size={20} className="-rotate-45" />
      </motion.a>
    </footer>
  )
}