'use client'

import { useEffect } from 'react'
import Navbar from './components/Navbar'
import CustomCursor from './components/CustomCursor'
import ScrollProgress from './components/ScrollProgress'
import SecurityGuard from './components/SecurityGuard'
import Hero from './sections/Hero'
import FleetStrip from './sections/FleetStrip'
import About from './sections/About'
import Services from './sections/Services'
import Work from './sections/Work'
import Stats from './sections/Stats'
import HowItWorks from './sections/HowItWorks'
import Testimonials from './sections/Testimonials'
import Contact from './sections/Contact'
import Footer from './sections/Footer'
import useLenis from './hooks/useLenis'

export default function Home() {
  useLenis()

  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'auto'
  }, [])

  return (
    <main className="relative min-h-screen bg-[#0a0a0a] overflow-x-hidden">
      <SecurityGuard />
      <CustomCursor />
      <ScrollProgress />
      <Navbar />
      <Hero />
      <FleetStrip />
      <About />
      <Services />
      <Work />
      <Stats />
      <HowItWorks />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  )
}