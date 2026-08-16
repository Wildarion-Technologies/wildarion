'use client'

import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Mail, Phone, MapPin, Send, CheckCircle, Clock, Globe, Truck } from 'lucide-react'
import emailjs from '@emailjs/browser'
import TextReveal from '../components/TextReveal'

const stateDistricts: Record<string, string[]> = {
  'Tamil Nadu': ['Chennai', 'Coimbatore', 'Madurai', 'Trichy', 'Salem', 'Erode', 'Tiruppur', 'Vellore', 'Thanjavur', 'Hosur', 'Tirunelveli', 'Nagercoil', 'Kanyakumari', 'Dindigul', 'Karur'],
  'Karnataka': ['Bangalore', 'Mysore', 'Mangalore', 'Hubli', 'Belgaum', 'Dharwad', 'Shimoga', 'Tumkur', 'Davanagere', 'Bellary', 'Gulbarga'],
  'Kerala': ['Kochi', 'Thiruvananthapuram', 'Kozhikode', 'Thrissur', 'Kannur', 'Kollam', 'Alappuzha', 'Palakkad'],
  'Andhra Pradesh': ['Visakhapatnam', 'Vijayawada', 'Guntur', 'Nellore', 'Kurnool', 'Rajahmundry', 'Tirupati', 'Kakinada'],
  'Telangana': ['Hyderabad', 'Warangal', 'Nizamabad', 'Karimnagar', 'Khammam', 'Ramagundam', 'Mahbubnagar'],
  'Maharashtra': ['Mumbai', 'Pune', 'Nagpur', 'Nashik', 'Aurangabad', 'Solapur', 'Kolhapur', 'Thane'],
  'Puducherry': ['Puducherry', 'Karaikal', 'Mahe', 'Yanam'],
}

const allStates = Object.keys(stateDistricts)

export default function Contact() {
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>('idle')
  const [selectedState, setSelectedState] = useState('')
  const [selectedDistrict, setSelectedDistrict] = useState('')
  const formRef = useRef<HTMLFormElement>(null)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formRef.current) return
    setFormState('submitting')

    emailjs
      .sendForm(
        'service_1d5aczm',
        'template_lmd0at3',
        formRef.current,
        'QQK7hv6BImnRVG61o'
      )
      .then(
        () => {
          setFormState('success')
          formRef.current?.reset()
          setSelectedState('')
          setSelectedDistrict('')
        },
        (error) => {
          console.error('EmailJS Error:', error)
          alert('Something went wrong. Please try again or call us directly.')
          setFormState('idle')
        }
      )
  }

  return (
    <section id="contact" className="relative py-32 md:py-40 border-t border-neutral-900">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="max-w-3xl mb-20">
          <span className="label block mb-6">Get in touch</span>
          <TextReveal
            tag="h2"
            className="editorial-heading text-4xl md:text-5xl lg:text-6xl"
          >
            Ready to own the streets?
          </TextReveal>
        </div>

        <div ref={ref} className="grid lg:grid-cols-5 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="lg:col-span-2 space-y-10"
          >
            <div className="space-y-8">
              <div className="flex items-start gap-5">
                <MapPin size={20} className="text-gold-400 mt-1 shrink-0" strokeWidth={1.5} />
                <div>
                  <div className="text-sm text-neutral-300 mb-1">Headquarters</div>
                  <p className="text-neutral-500 text-sm leading-relaxed">
                    No 18 Varriyar Street,<br />
                    Indra Nagar Poonthotham,<br />
                    Velapadi, Vellore 632001
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <Phone size={20} className="text-gold-400 mt-1 shrink-0" strokeWidth={1.5} />
                <div>
                  <div className="text-sm text-neutral-300 mb-1">Phone</div>
                  <p className="text-neutral-500 text-sm">+91 94459 30434</p>
                  <p className="text-neutral-500 text-sm">+91 90159 30434</p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <Mail size={20} className="text-gold-400 mt-1 shrink-0" strokeWidth={1.5} />
                <div>
                  <div className="text-sm text-neutral-300 mb-1">Email</div>
                  <p className="text-neutral-500 text-sm">wildarion.team@gmail.com</p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <Clock size={20} className="text-gold-400 mt-1 shrink-0" strokeWidth={1.5} />
                <div>
                  <div className="text-sm text-neutral-300 mb-1">Business Hours</div>
                  <p className="text-neutral-500 text-sm">Mon - Sat: 9:00 AM - 7:00 PM</p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <Globe size={20} className="text-gold-400 mt-1 shrink-0" strokeWidth={1.5} />
                <div>
                  <div className="text-sm text-neutral-300 mb-1">Regional Offices</div>
                  <p className="text-neutral-500 text-sm">Bangalore | Coimbatore | Madurai | Trichy | Salem</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <div className="border border-neutral-800 bg-[#111] rounded-2xl p-8 md:p-10">
              {formState === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-16"
                >
                  <div className="w-16 h-16 mx-auto mb-6 rounded-full border border-green-900/50 bg-green-950/30 flex items-center justify-center">
                    <CheckCircle size={28} className="text-green-500" />
                  </div>
                  <h3 className="font-display text-2xl text-neutral-100 mb-3">Message Sent!</h3>
                  <p className="text-neutral-500 max-w-md mx-auto text-sm">
                    Our campaign strategists will contact you within 12 hours.
                  </p>
                </motion.div>
              ) : (
                <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-wider text-neutral-500">Full Name</label>
                      <input
                        required
                        name="name"
                        type="text"
                        placeholder="John Doe"
                        className="w-full px-4 py-3.5 rounded-lg bg-[#0a0a0a] border border-neutral-800 text-neutral-200 placeholder:text-neutral-700 focus:outline-none focus:border-gold-400/50 transition-colors text-sm"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-wider text-neutral-500">Company</label>
                      <input
                        name="company"
                        type="text"
                        placeholder="Your Company"
                        className="w-full px-4 py-3.5 rounded-lg bg-[#0a0a0a] border border-neutral-800 text-neutral-200 placeholder:text-neutral-700 focus:outline-none focus:border-gold-400/50 transition-colors text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-wider text-neutral-500">Email</label>
                      <input
                        required
                        name="email"
                        type="email"
                        placeholder="john@company.com"
                        className="w-full px-4 py-3.5 rounded-lg bg-[#0a0a0a] border border-neutral-800 text-neutral-200 placeholder:text-neutral-700 focus:outline-none focus:border-gold-400/50 transition-colors text-sm"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-wider text-neutral-500">Phone</label>
                      <input
                        required
                        name="phone"
                        type="tel"
                        placeholder="+91 98765 43210"
                        className="w-full px-4 py-3.5 rounded-lg bg-[#0a0a0a] border border-neutral-800 text-neutral-200 placeholder:text-neutral-700 focus:outline-none focus:border-gold-400/50 transition-colors text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-wider text-neutral-500">State</label>
                      <select
                        required
                        name="state"
                        value={selectedState}
                        onChange={(e) => {
                          setSelectedState(e.target.value)
                          setSelectedDistrict('')
                        }}
                        className="w-full px-4 py-3.5 rounded-lg bg-[#0a0a0a] border border-neutral-800 text-neutral-200 focus:outline-none focus:border-gold-400/50 transition-colors text-sm appearance-none"
                      >
                        <option value="" disabled>Select State</option>
                        {allStates.map((state) => (
                          <option key={state} value={state}>{state}</option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-wider text-neutral-500">District</label>
                      <select
                        required
                        name="district"
                        value={selectedDistrict}
                        onChange={(e) => setSelectedDistrict(e.target.value)}
                        disabled={!selectedState}
                        className="w-full px-4 py-3.5 rounded-lg bg-[#0a0a0a] border border-neutral-800 text-neutral-200 focus:outline-none focus:border-gold-400/50 transition-colors text-sm appearance-none disabled:opacity-50"
                      >
                        <option value="" disabled>{selectedState ? 'Select District' : 'Select State First'}</option>
                        {selectedState && stateDistricts[selectedState]?.map((district) => (
                          <option key={district} value={district}>{district}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-wider text-neutral-500">Pin Code</label>
                      <input
                        required
                        name="pinCode"
                        type="text"
                        inputMode="numeric"
                        pattern="[0-9]{6}"
                        maxLength={6}
                        placeholder="632001"
                        className="w-full px-4 py-3.5 rounded-lg bg-[#0a0a0a] border border-neutral-800 text-neutral-200 placeholder:text-neutral-700 focus:outline-none focus:border-gold-400/50 transition-colors text-sm"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-wider text-neutral-500 flex items-center gap-2">
                        <Truck size={12} className="text-gold-400" />
                        Number of Autos
                      </label>
                      <input
                        required
                        name="autoCount"
                        type="number"
                        min={1}
                        max={5000}
                        placeholder="e.g. 50"
                        className="w-full px-4 py-3.5 rounded-lg bg-[#0a0a0a] border border-neutral-800 text-neutral-200 placeholder:text-neutral-700 focus:outline-none focus:border-gold-400/50 transition-colors text-sm"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-wider text-neutral-500">Target Cities</label>
                    <select
                      name="targetCity"
                      className="w-full px-4 py-3.5 rounded-lg bg-[#0a0a0a] border border-neutral-800 text-neutral-200 focus:outline-none focus:border-gold-400/50 transition-colors text-sm appearance-none"
                    >
                      <option>Bangalore</option>
                      <option>Chennai</option>
                      <option>Coimbatore</option>
                      <option>Madurai</option>
                      <option>Multiple Cities</option>
                      <option>All Tamil Nadu</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-wider text-neutral-500">Campaign Details</label>
                    <textarea
                      required
                      name="campaignDetails"
                      rows={4}
                      placeholder="Tell us about your campaign goals, target audience, budget range, and preferred ad formats..."
                      className="w-full px-4 py-3.5 rounded-lg bg-[#0a0a0a] border border-neutral-800 text-neutral-200 placeholder:text-neutral-700 focus:outline-none focus:border-gold-400/50 transition-colors text-sm resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-neutral-100 text-[#0a0a0a] rounded-lg font-medium text-sm hover:bg-gold-400 transition-colors duration-500 flex items-center justify-center gap-2"
                  >
                    {formState === 'submitting' ? (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        className="w-4 h-4 border-2 border-[#0a0a0a] border-t-transparent rounded-full"
                      />
                    ) : (
                      <>
                        <Send size={16} />
                        Send Campaign Brief
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}