'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import {
  Phone, ChevronRight, TreePine, Leaf, Shield, ArrowRight,
  CheckCircle2, MapPin, Users, Menu, X, Send, Mail,
  Truck, HardHat, Upload, ClipboardCheck, Recycle,
  Eye, MessageCircle, Bot, Sparkles, XCircle
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { useToast } from '@/hooks/use-toast'

/*
  ═══════════════════════════════════════════════════════
  DESIGN TOKENS — Warm Architectural Dark Mode
  ═══════════════════════════════════════════════════════
  Midnight Smoke:     #0F1110  (primary bg)
  Charcoal Earth:     #131514  (card/section bg)
  Forest Obsidian:    #1A1E1C  (elevated glass panels)
  Warm Muted Gray:    #A1A1A1  (subheaders)
  Soft Dim Gray:      #6B6B6B  (tertiary text)
  Electric Leaf:      #22C55E  (CTAs only)
  Organic Warm:       rgba(19,25,22,0.55) (glass cards)
*/

/* ══════════════════════════════════════════════
   ANIMATION VARIANTS
   ══════════════════════════════════════════════ */
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: [0.25, 0.4, 0.25, 1] },
  }),
}

const scaleIn = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: (i: number = 0) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, delay: i * 0.1, ease: [0.25, 0.4, 0.25, 1] },
  }),
}

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}

/* ══════════════════════════════════════════════
   ANIMATED SECTION WRAPPER
   ══════════════════════════════════════════════ */
function AnimatedSection({ children, className = '', id = '' }: { children: React.ReactNode; className?: string; id?: string }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.section
      ref={ref}
      id={id}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={staggerContainer}
      className={className}
    >
      {children}
    </motion.section>
  )
}

/* ══════════════════════════════════════════════
   UTILITY BAR — Top thin strip
   ══════════════════════════════════════════════ */
function UtilityBar() {
  return (
    <div className="fixed top-0 left-0 right-0 z-[60] bg-[#0F1110] border-b border-white/[0.04]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 h-8 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <MapPin className="w-3 h-3 text-[#22C55E]" />
            <span className="text-[10px] tracking-[0.25em] uppercase text-[#A1A1A1] font-medium">
              Serving OC and LA
            </span>
          </div>
          <div className="w-[1px] h-3 bg-white/[0.06]" />
          <div className="flex items-center gap-1.5">
            <Shield className="w-3 h-3 text-[#6B6B6B]" />
            <span className="text-[10px] tracking-[0.2em] uppercase text-[#6B6B6B] font-medium">
              CA LIC. #984427
            </span>
          </div>
        </div>
        <div className="hidden sm:flex items-center gap-2">
          <Phone className="w-3 h-3 text-[#6B6B6B]" />
          <a href="tel:7147239477" className="text-[10px] tracking-[0.15em] text-[#A1A1A1] hover:text-[#22C55E] transition-colors">
            (714) 723-9477
          </a>
        </div>
      </div>
    </div>
  )
}

/* ══════════════════════════════════════════════
   NAVIGATION — Glassmorphic sticky
   ══════════════════════════════════════════════ */
function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    setMobileOpen(false)
    const el = document.getElementById(id)
    el?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
        className={`fixed top-8 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'glass-dark border-b border-white/[0.04]'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-[72px]">
            {/* Logo */}
            <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex items-center gap-2.5">
              <div className="relative">
                <TreePine className="w-6 h-6 text-[#22C55E]" />
                <div className="absolute inset-0 w-6 h-6 text-[#22C55E] blur-sm opacity-30">
                  <TreePine className="w-6 h-6" />
                </div>
              </div>
              <span className="text-[17px] font-bold tracking-[0.2em] text-white">
                ROOTS<span className="text-[#22C55E]">.</span>LANDCARE
              </span>
            </button>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              <button onClick={() => scrollToSection('services')} className="text-[11px] tracking-[0.2em] uppercase text-[#A1A1A1] hover:text-white transition-colors duration-300">
                Services
              </button>
              <button onClick={() => scrollToSection('performance')} className="text-[11px] tracking-[0.2em] uppercase text-[#A1A1A1] hover:text-white transition-colors duration-300">
                Performance
              </button>
              <button onClick={() => scrollToSection('contact')} className="text-[11px] tracking-[0.2em] uppercase text-[#A1A1A1] hover:text-white transition-colors duration-300">
                Contact
              </button>
              <a href="tel:7147239477" className="text-[11px] tracking-[0.15em] uppercase text-[#6B6B6B] hover:text-[#A1A1A1] transition-colors flex items-center gap-1.5">
                <Phone className="w-3 h-3" />
                Call
              </a>
              <Button
                onClick={() => scrollToSection('contact')}
                className="bg-[#22C55E] hover:bg-[#16A34A] text-black text-[11px] font-semibold tracking-[0.12em] uppercase rounded-full px-6 h-10 shadow-[0_0_24px_rgba(34,197,94,0.25)] hover:shadow-[0_0_36px_rgba(34,197,94,0.35)] transition-all duration-300"
              >
                Book an Asset Review
              </Button>
            </div>

            {/* Mobile Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 text-[#A1A1A1]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-[#0F1110]/95 backdrop-blur-xl pt-28 px-8 md:hidden"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="flex flex-col gap-8"
            >
              <button onClick={() => scrollToSection('services')} className="text-left text-2xl font-light tracking-wide text-[#A1A1A1]">Services</button>
              <button onClick={() => scrollToSection('performance')} className="text-left text-2xl font-light tracking-wide text-[#A1A1A1]">Performance</button>
              <button onClick={() => scrollToSection('contact')} className="text-left text-2xl font-light tracking-wide text-[#A1A1A1]">Contact</button>
              <div className="accent-line w-12 my-2" />
              <Button
                onClick={() => scrollToSection('contact')}
                className="bg-[#22C55E] hover:bg-[#16A34A] text-black text-sm font-semibold tracking-[0.12em] uppercase rounded-full px-8 h-12 w-full"
              >
                Book an Asset Review
              </Button>
              <div className="flex items-center gap-3 mt-4 text-[#A1A1A1] text-sm">
                <Phone className="w-4 h-4" />
                <span>(714) 723-9477</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

/* ══════════════════════════════════════════════
   SECTION 1: CINEMATIC HERO — Warm Architectural
   ══════════════════════════════════════════════ */
function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#0F1110]">
      {/* Background Image — Twilight Architectural */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 hero-image"
          style={{ backgroundImage: 'url(/hero-architectural.png)' }}
        />
        {/* Warm vignette: bottom-left darkness for typography legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F1110]/95 via-[#0F1110]/70 to-[#0F1110]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F1110] via-[#0F1110]/30 to-[#0F1110]/50" />
        {/* Precise warm vignette overlay */}
        <div className="absolute inset-0 warm-vignette" />
      </div>

      {/* Subtle organic texture */}
      <div className="absolute inset-0 noise-overlay" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full pt-28">
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex items-center gap-3 mb-8"
          >
            <div className="w-10 h-[1px] bg-[#22C55E]" />
            <span className="text-[10px] tracking-[0.4em] uppercase text-[#22C55E] font-semibold">
              Commercial Landcare Infrastructure
            </span>
          </motion.div>

          {/* Primary Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.25, 0.4, 0.25, 1] }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-bold text-white leading-[0.95] tracking-tight"
          >
            Modern Landscapes.
            <br />
            <span className="text-gradient-green">Engineered for Commercial Assets.</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="mt-8 text-[15px] sm:text-base text-[#A1A1A1]/70 max-w-xl leading-[1.8] font-light"
          >
            High-efficiency property maintenance, dedicated day porting logistics, and sustainable water compliance engineered for developers, property managers, and elite commercial spaces across LA and Orange County.
          </motion.p>

          {/* Dual CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            className="mt-10 flex flex-col sm:flex-row items-start gap-4"
          >
            <Button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-[#22C55E] hover:bg-[#16A34A] text-black text-sm font-semibold tracking-[0.1em] uppercase rounded-full px-8 h-14 shadow-[0_0_40px_rgba(34,197,94,0.25)] hover:shadow-[0_0_60px_rgba(34,197,94,0.35)] transition-all duration-500 group"
            >
              Book an Asset Review
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <a href="tel:7147239477">
              <Button
                variant="outline"
                className="border-white/10 text-[#A1A1A1] hover:bg-white/[0.04] hover:text-white hover:border-white/20 text-sm tracking-[0.1em] uppercase rounded-full px-7 h-14 backdrop-blur-sm transition-all duration-300"
              >
                <Phone className="mr-2 w-4 h-4" />
                Call (714) 723-9477
              </Button>
            </a>
          </motion.div>

          {/* Under-Hero Authority Badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.5 }}
            className="mt-14 flex flex-wrap items-center gap-4"
          >
            <div className="flex items-center gap-2.5 border border-white/[0.08] rounded-full px-4 py-2 backdrop-blur-sm bg-white/[0.02]">
              <Shield className="w-3.5 h-3.5 text-[#A1A1A1]/50" />
              <span className="text-[10px] tracking-[0.2em] uppercase text-[#A1A1A1]/70 font-medium">
                CA LIC. #984427
              </span>
            </div>
            <div className="flex items-center gap-2.5 border border-white/[0.08] rounded-full px-4 py-2 backdrop-blur-sm bg-white/[0.02]">
              <MapPin className="w-3.5 h-3.5 text-[#A1A1A1]/50" />
              <span className="text-[10px] tracking-[0.2em] uppercase text-[#A1A1A1]/70 font-medium">
                LA & OC Coverage
              </span>
            </div>
            <div className="flex items-center gap-2.5 border border-white/[0.08] rounded-full px-4 py-2 backdrop-blur-sm bg-white/[0.02]">
              <ClipboardCheck className="w-3.5 h-3.5 text-[#A1A1A1]/50" />
              <span className="text-[10px] tracking-[0.2em] uppercase text-[#A1A1A1]/70 font-medium">
                Commercial Compliance Certified
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[8px] tracking-[0.4em] uppercase text-[#6B6B6B]">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-[1px] h-6 bg-gradient-to-b from-[#6B6B6B] to-transparent"
        />
      </motion.div>
    </section>
  )
}

/* ══════════════════════════════════════════════
   SECTION 2: COMMERCIAL ASSET INFRASTRUCTURE
   ══════════════════════════════════════════════ */
const services = [
  {
    icon: ClipboardCheck,
    number: '01',
    title: 'Commercial Landscape Maintenance',
    features: [
      'Precision Lawn, Turf, & Groundcover Care',
      'Advanced Field Rotation Mapping',
      'Irrigation Auditing, Water Conservation, & Recycled Water Compliance',
    ],
    image: '/service-maintenance.png',
  },
  {
    icon: Truck,
    number: '02',
    title: 'Day Porting & Logistics',
    features: [
      'Daily Litter & Graffiti Removal',
      'Bulk Trash Hauling',
      'Proactive Property Monitoring & Instant Issue Reporting',
    ],
    image: '/service-dayporting.png',
  },
  {
    icon: HardHat,
    number: '03',
    title: 'Landscape Construction & Architecture',
    features: [
      'High-End Design & Phase Planning',
      'Full-Scale Landscape/Irrigation Renovations',
      'Premium Hardscape Installation',
    ],
    image: '/service-construction.png',
  },
]

function ServicesSection() {
  return (
    <AnimatedSection id="services" className="py-24 lg:py-36 bg-[#0F1110] relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-20">
          <div className="max-w-xl">
            <motion.div variants={fadeUp} className="flex items-center gap-3 mb-6">
              <div className="w-8 h-[1px] bg-[#22C55E]" />
              <span className="text-[10px] tracking-[0.4em] uppercase text-[#22C55E] font-semibold">
                Commercial Asset Infrastructure
              </span>
            </motion.div>
            <motion.h2 variants={fadeUp} custom={1} className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.05] tracking-tight">
              Three divisions.
              <br />
              <span className="text-[#6B6B6B]">One operation.</span>
            </motion.h2>
          </div>
          <motion.p variants={fadeUp} custom={2} className="text-sm text-[#A1A1A1]/70 max-w-sm leading-relaxed lg:text-right">
            Every service line is engineered to protect, enhance, and appreciate your commercial property assets.
          </motion.p>
        </div>

        {/* Service Cards */}
        <div className="space-y-6 lg:space-y-0 lg:grid lg:grid-cols-3 lg:gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.number}
              variants={fadeUp}
              custom={i}
              className={`service-card group relative glass-card glass-card-hover rounded-2xl overflow-hidden ${
                i === 1 ? 'lg:mt-16' : ''
              }`}
            >
              {/* Image */}
              <div className="relative h-48 lg:h-56 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-50 group-hover:opacity-70"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#131514] via-[#131514]/60 to-transparent" />
                <div className="absolute top-5 left-5 flex items-center gap-3">
                  <span className="text-3xl font-bold text-white/[0.06]">{service.number}</span>
                </div>
                <div className="absolute top-5 right-5">
                  <div className="w-9 h-9 rounded-lg bg-[#22C55E]/10 flex items-center justify-center">
                    <service.icon className="w-4 h-4 text-[#22C55E]" />
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 lg:p-8">
                <h3 className="text-lg font-semibold text-white leading-snug">
                  {service.title}
                </h3>
                <div className="mt-5 space-y-3">
                  {service.features.map((feature, fi) => (
                    <div key={fi} className="flex items-start gap-3">
                      <div className="w-1 h-1 rounded-full bg-[#22C55E] mt-2 shrink-0" />
                      <span className="text-[13px] text-[#A1A1A1]/60 leading-relaxed">{feature}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-6 pt-5 border-t border-white/[0.04]">
                  <button
                    onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                    className="flex items-center gap-2 text-[10px] tracking-[0.2em] uppercase font-semibold text-[#6B6B6B] group-hover:text-[#22C55E] transition-all duration-300 group-hover:gap-3"
                  >
                    <span>Request Service</span>
                    <ChevronRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  )
}

/* ══════════════════════════════════════════════
   SECTION 3: PERFORMANCE & POSITIONING
   ══════════════════════════════════════════════ */
function PerformanceSection() {
  return (
    <AnimatedSection id="performance" className="py-24 lg:py-36 bg-[#131514] relative noise-overlay">
      <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-white/[0.02] hidden lg:block" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div variants={fadeUp} className="flex items-center justify-center gap-3 mb-16">
            <div className="w-8 h-[1px] bg-[#22C55E]" />
            <span className="text-[10px] tracking-[0.4em] uppercase text-[#22C55E] font-semibold">
              Performance Standard
            </span>
            <div className="w-8 h-[1px] bg-[#22C55E]" />
          </motion.div>

          <motion.div variants={fadeUp} custom={1} className="space-y-6">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-[1.1] tracking-tight">
              We don&apos;t just maintain landscapes—
            </h2>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold leading-[1.1] tracking-tight">
              <span className="text-gradient-green">we engineer appreciating assets.</span>
            </h2>
          </motion.div>

          <motion.p variants={fadeUp} custom={2} className="mt-10 text-base sm:text-lg text-[#A1A1A1]/60 leading-[1.9] max-w-2xl">
            Every property we service is treated as a commercial asset. Our performance-driven approach ensures measurable results in curb appeal, water efficiency, and long-term property valuation.
          </motion.p>

          <motion.p variants={fadeUp} custom={3} className="mt-6 text-base sm:text-lg text-[#A1A1A1]/40 leading-[1.9] max-w-2xl font-light italic">
            Great businesses start at the curb.
          </motion.p>

          <motion.div variants={fadeUp} custom={4} className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8">
            {[
              { icon: Users, label: 'Asset Partners', desc: 'Dedicated property management alliances' },
              { icon: Recycle, label: 'Sustainable Compliance', desc: 'Water & environmental regulation built in' },
              { icon: Eye, label: 'Performance Audit', desc: 'Measurable results, every season' },
            ].map((item, i) => (
              <div key={item.label} className={`flex flex-col items-start gap-3 ${i > 0 ? 'sm:border-l sm:border-white/[0.04] sm:pl-8' : ''}`}>
                <div className="w-8 h-8 rounded-lg bg-[#22C55E]/[0.08] flex items-center justify-center">
                  <item.icon className="w-4 h-4 text-[#22C55E]" />
                </div>
                <span className="text-[10px] tracking-[0.3em] uppercase text-[#A1A1A1] font-semibold">{item.label}</span>
                <span className="text-sm text-[#6B6B6B] leading-relaxed">{item.desc}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </AnimatedSection>
  )
}

/* ══════════════════════════════════════════════
   SECTION 4: B2B LEAD CAPTURE
   ══════════════════════════════════════════════ */
function ContactSection() {
  const { toast } = useToast()
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    scope: '',
  })
  const [attachedFile, setAttachedFile] = useState<File | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback(() => {
    setIsDragging(false)
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files[0]
    if (file) setAttachedFile(file)
  }, [])

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) setAttachedFile(file)
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          fileName: attachedFile?.name || null,
        }),
      })

      if (!res.ok) {
        const errorData = await res.json()
        throw new Error(errorData.error || 'Failed to submit')
      }

      setIsSuccess(true)
      toast({
        title: 'Evaluation Request Received',
        description: 'Andres will reach out within 24 hours.',
      })
      setFormData({ fullName: '', email: '', phone: '', address: '', scope: '' })
      setAttachedFile(null)
    } catch {
      toast({
        title: 'Submission Failed',
        description: 'Please try again or call (714) 723-9477.',
        variant: 'destructive',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <AnimatedSection id="contact" className="py-24 lg:py-36 bg-[#0F1110] relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#22C55E]/[0.015] rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <motion.div variants={fadeUp} className="flex items-center justify-center gap-3 mb-6">
              <div className="w-8 h-[1px] bg-[#22C55E]" />
              <span className="text-[10px] tracking-[0.4em] uppercase text-[#22C55E] font-semibold">
                Start Here
              </span>
              <div className="w-8 h-[1px] bg-[#22C55E]" />
            </motion.div>
            <motion.h2 variants={fadeUp} custom={1} className="text-4xl sm:text-5xl font-bold text-white leading-[1.05] tracking-tight">
              Initiate Property
              <br />
              <span className="text-gradient-green">Evaluation.</span>
            </motion.h2>
            <motion.p variants={fadeUp} custom={2} className="mt-4 text-sm text-[#6B6B6B]">
              Zero obligation. A conversation about what&apos;s possible for your property.
            </motion.p>
          </div>

          <motion.div variants={scaleIn} custom={2} className="glass-card rounded-2xl p-8 lg:p-10">
            {isSuccess ? (
              <div className="text-center py-10">
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 200 }}>
                  <CheckCircle2 className="w-16 h-16 text-[#22C55E] mx-auto mb-4" />
                </motion.div>
                <h3 className="text-2xl font-semibold text-white">Request Received.</h3>
                <p className="mt-3 text-sm text-[#A1A1A1]/60">Andres will reach out within 24 hours to discuss your property evaluation.</p>
                <Button
                  onClick={() => setIsSuccess(false)}
                  variant="outline"
                  className="mt-8 rounded-full text-[11px] tracking-[0.12em] uppercase border-white/[0.06] text-[#A1A1A1] hover:bg-white/[0.04] hover:text-white"
                >
                  Submit Another Request
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-[10px] tracking-[0.2em] uppercase text-[#6B6B6B] font-medium mb-2">Full Name</label>
                  <Input
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="John Smith"
                    className="h-12 bg-white/[0.02] border-white/[0.05] rounded-xl focus:border-[#22C55E]/30 focus:ring-[#22C55E]/10 text-sm text-white placeholder:text-white/[0.12]"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[10px] tracking-[0.2em] uppercase text-[#6B6B6B] font-medium mb-2">Corporate Email</label>
                    <Input
                      required
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="john@company.com"
                      className="h-12 bg-white/[0.02] border-white/[0.05] rounded-xl focus:border-[#22C55E]/30 focus:ring-[#22C55E]/10 text-sm text-white placeholder:text-white/[0.12]"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] tracking-[0.2em] uppercase text-[#6B6B6B] font-medium mb-2">Direct Phone</label>
                    <Input
                      required
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="(714) 555-0199"
                      className="h-12 bg-white/[0.02] border-white/[0.05] rounded-xl focus:border-[#22C55E]/30 focus:ring-[#22C55E]/10 text-sm text-white placeholder:text-white/[0.12]"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] tracking-[0.2em] uppercase text-[#6B6B6B] font-medium mb-2">Property Address</label>
                  <Input
                    required
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    placeholder="100 Business Park Dr, Irvine, CA 92618"
                    className="h-12 bg-white/[0.02] border-white/[0.05] rounded-xl focus:border-[#22C55E]/30 focus:ring-[#22C55E]/10 text-sm text-white placeholder:text-white/[0.12]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] tracking-[0.2em] uppercase text-[#6B6B6B] font-medium mb-2">Project Scope</label>
                  <Textarea
                    required
                    value={formData.scope}
                    onChange={(e) => setFormData({ ...formData, scope: e.target.value })}
                    placeholder="Describe your property, current challenges, and what you envision..."
                    className="min-h-[90px] bg-white/[0.02] border-white/[0.05] rounded-xl focus:border-[#22C55E]/30 focus:ring-[#22C55E]/10 text-sm text-white placeholder:text-white/[0.12] resize-none"
                  />
                </div>

                {/* File Drop Zone */}
                <div>
                  <label className="block text-[10px] tracking-[0.2em] uppercase text-[#6B6B6B] font-medium mb-2">Attach Documents</label>
                  <div
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                    className={`drop-zone rounded-xl p-6 cursor-pointer flex flex-col items-center justify-center gap-2 ${
                      isDragging ? 'active' : ''
                    }`}
                  >
                    <Upload className="w-5 h-5 text-[#6B6B6B]" />
                    <span className="text-[11px] text-[#A1A1A1]/40">
                      {attachedFile ? attachedFile.name : 'Drag & drop site plans or RFPs — or click to browse'}
                    </span>
                    <span className="text-[9px] text-[#6B6B6B]/50 mt-1">PDF, DOC, JPG up to 10MB</span>
                    <input
                      ref={fileInputRef}
                      type="file"
                      onChange={handleFileSelect}
                      className="hidden"
                      accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#22C55E] hover:bg-[#16A34A] text-black text-sm font-semibold tracking-[0.1em] uppercase rounded-xl h-14 shadow-[0_0_30px_rgba(34,197,94,0.15)] hover:shadow-[0_0_40px_rgba(34,197,94,0.25)] transition-all duration-300 group"
                >
                  {isSubmitting ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                      <span>Processing...</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <Send className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      <span>Submit Evaluation Request</span>
                    </div>
                  )}
                </Button>
              </form>
            )}

            <p className="mt-6 text-[9px] text-[#6B6B6B]/60 leading-relaxed">
              By submitting, you agree to receive text messages from ROOTS LANDCARE at the number provided for project estimates, scheduling, and follow-ups. Consent is not a condition of purchase. Msg &amp; data rates may apply. Reply STOP to cancel.
            </p>
          </motion.div>
        </div>
      </div>
    </AnimatedSection>
  )
}

/* ══════════════════════════════════════════════
   ROOTS ASSET AI — FLOATING ASSISTANT
   ══════════════════════════════════════════════ */
const aiResponses: Record<string, string> = {
  default: "I'm the ROOTS Asset AI assistant. I can help you understand our commercial landscape maintenance, day porting logistics, and construction services. What property challenge can I help with?",
  maintenance: "Our Commercial Landscape Maintenance includes precision turf care, advanced field rotation mapping, and full irrigation auditing with recycled water compliance. We maintain over 2M+ sq ft of commercial space across OC and LA.",
  water: "Smart Water Engineering is integrated into every maintenance plan. We conduct irrigation audits that typically save 30-40% on water utility costs, with full recycled water compliance for California regulations.",
  construction: "Our Landscape Construction division handles everything from high-end design and phase planning to full-scale irrigation renovations and premium hardscape installation. Every project is managed with architectural precision.",
  dayporting: "Day Porting & Logistics ensures your property makes a flawless first impression — daily. From litter and graffiti removal to bulk hauling and proactive monitoring with instant issue reporting.",
  contact: "The fastest way to get started is to fill out the Property Evaluation form above, or call Andres directly at (714) 723-9477. We typically respond within 2 business hours.",
}

function getAIResponse(message: string): string {
  const lower = message.toLowerCase()
  if (lower.includes('maintenance') || lower.includes('lawn') || lower.includes('turf')) return aiResponses.maintenance
  if (lower.includes('water') || lower.includes('irrigation')) return aiResponses.water
  if (lower.includes('construction') || lower.includes('build') || lower.includes('hardscape')) return aiResponses.construction
  if (lower.includes('day port') || lower.includes('litter') || lower.includes('trash') || lower.includes('graffiti')) return aiResponses.dayporting
  if (lower.includes('contact') || lower.includes('call') || lower.includes('phone') || lower.includes('book')) return aiResponses.contact
  return aiResponses.default
}

interface ChatMessage {
  id: string
  role: 'user' | 'ai'
  text: string
}

function RootsAssetAI() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: '1', role: 'ai', text: "Welcome to ROOTS Asset AI. I can answer questions about our commercial landcare services, water compliance, or help you initiate a property evaluation. How can I assist?" }
  ])
  const [inputValue, setInputValue] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const chatEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  const handleSend = () => {
    if (!inputValue.trim()) return

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: inputValue.trim(),
    }
    setMessages(prev => [...prev, userMsg])
    setInputValue('')
    setIsTyping(true)

    // Simulate AI response delay
    setTimeout(() => {
      const response = getAIResponse(userMsg.text)
      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'ai',
        text: response,
      }
      setIsTyping(false)
      setMessages(prev => [...prev, aiMsg])
    }, 1200 + Math.random() * 800)
  }

  const quickActions = [
    { label: 'Maintenance', icon: ClipboardCheck },
    { label: 'Water', icon: Leaf },
    { label: 'Construction', icon: HardHat },
    { label: 'Contact', icon: Phone },
  ]

  return (
    <>
      {/* Floating Side Tab Launcher */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.3 }}
            onClick={() => setIsOpen(true)}
            className="fixed right-0 top-1/2 -translate-y-1/2 z-50 group"
          >
            <div className="bg-[#131514] border border-[#22C55E]/20 border-r-0 rounded-l-xl px-3 py-4 flex flex-col items-center gap-2 shadow-[-4px_0_20px_rgba(0,0,0,0.3)] group-hover:border-[#22C55E]/40 transition-all duration-300">
              <div className="relative">
                <Bot className="w-5 h-5 text-[#22C55E]" />
                <div className="absolute inset-0 w-5 h-5 text-[#22C55E] blur-md opacity-40">
                  <Bot className="w-5 h-5" />
                </div>
              </div>
              <span className="text-[8px] tracking-[0.2em] uppercase text-[#A1A1A1]/60 font-medium [writing-mode:vertical-lr] rotate-180">
                Asset AI
              </span>
            </div>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: 40, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 40, scale: 0.95 }}
            transition={{ duration: 0.35, ease: [0.25, 0.4, 0.25, 1] }}
            className="fixed right-5 bottom-5 z-50 w-[380px] max-w-[calc(100vw-40px)] h-[560px] max-h-[calc(100vh-100px)] glass-chat rounded-2xl overflow-hidden shadow-[0_25px_60px_-12px_rgba(0,0,0,0.5)] flex flex-col"
          >
            {/* Chat Header */}
            <div className="shrink-0 px-5 py-4 border-b border-white/[0.04] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-8 h-8 rounded-lg bg-[#22C55E]/10 flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-[#22C55E]" />
                  </div>
                  <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#22C55E] border-2 border-[#0F1110]" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">Roots Asset AI</p>
                  <p className="text-[9px] tracking-[0.15em] uppercase text-[#22C55E]/60 font-medium">Online</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="w-7 h-7 rounded-lg flex items-center justify-center text-[#6B6B6B] hover:text-white hover:bg-white/[0.04] transition-all"
              >
                <XCircle className="w-4 h-4" />
              </button>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4" style={{ scrollbarWidth: 'thin', scrollbarColor: '#252825 transparent' }}>
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                    msg.role === 'user'
                      ? 'chat-bubble-user rounded-br-md'
                      : 'chat-bubble-ai rounded-bl-md'
                  }`}>
                    <p className="text-[13px] leading-relaxed text-[#A1A1A1]/80">{msg.text}</p>
                  </div>
                </div>
              ))}

              {/* Typing indicator */}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="chat-bubble-ai rounded-2xl rounded-bl-md px-4 py-3 flex items-center gap-1.5">
                    <div className="typing-dot w-1.5 h-1.5 rounded-full bg-[#22C55E]/60" />
                    <div className="typing-dot w-1.5 h-1.5 rounded-full bg-[#22C55E]/60" />
                    <div className="typing-dot w-1.5 h-1.5 rounded-full bg-[#22C55E]/60" />
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Quick Actions */}
            <div className="shrink-0 px-5 py-2 border-t border-white/[0.03]">
              <div className="flex gap-2 overflow-x-auto pb-1" style={{ scrollbarWidth: 'none' }}>
                {quickActions.map((action) => (
                  <button
                    key={action.label}
                    onClick={() => {
                      setInputValue(action.label)
                      setTimeout(() => {
                        const userMsg: ChatMessage = {
                          id: Date.now().toString(),
                          role: 'user',
                          text: `Tell me about ${action.label}`,
                        }
                        setMessages(prev => [...prev, userMsg])
                        setIsTyping(true)
                        setTimeout(() => {
                          const response = getAIResponse(action.label)
                          const aiMsg: ChatMessage = {
                            id: (Date.now() + 1).toString(),
                            role: 'ai',
                            text: response,
                          }
                          setIsTyping(false)
                          setMessages(prev => [...prev, aiMsg])
                        }, 1000 + Math.random() * 600)
                        setInputValue('')
                      }, 50)
                    }}
                    className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.05] text-[10px] tracking-[0.1em] uppercase text-[#6B6B6B] hover:text-[#22C55E] hover:border-[#22C55E]/20 transition-all duration-200"
                  >
                    <action.icon className="w-3 h-3" />
                    {action.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Chat Input */}
            <div className="shrink-0 px-4 py-3 border-t border-white/[0.04]">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask about our services..."
                  className="flex-1 h-10 bg-white/[0.02] border border-white/[0.05] rounded-xl px-4 text-sm text-white placeholder:text-[#6B6B6B] focus:outline-none focus:border-[#22C55E]/25 transition-colors"
                />
                <button
                  onClick={handleSend}
                  disabled={!inputValue.trim()}
                  className="w-10 h-10 rounded-xl bg-[#22C55E]/10 flex items-center justify-center text-[#22C55E] hover:bg-[#22C55E]/20 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

/* ══════════════════════════════════════════════
   SECTION 5: THE MONOLITHIC FOOTER
   ══════════════════════════════════════════════ */
function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const { toast } = useToast()

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault()
    if (newsletterEmail) {
      setSubscribed(true)
      setNewsletterEmail('')
      toast({
        title: 'Subscribed',
        description: 'You\'ll receive seasonal asset management intel.',
      })
    }
  }

  return (
    <footer className="bg-[#0A0C0B] border-t border-white/[0.03]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="py-16 lg:py-20 flex flex-col lg:flex-row items-start justify-between gap-12 lg:gap-16">
          {/* Left Anchor */}
          <div className="space-y-5 max-w-xs">
            <div className="flex items-center gap-2.5">
              <TreePine className="w-5 h-5 text-[#22C55E]" />
              <span className="text-[15px] font-bold tracking-[0.2em] text-white">
                ROOTS<span className="text-[#22C55E]">.</span>LANDCARE
              </span>
            </div>
            <div className="space-y-2.5">
              <p className="text-sm text-[#A1A1A1]/60">
                <span className="text-[#A1A1A1] font-medium">Andres</span>
              </p>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#6B6B6B]" />
                <a href="tel:7147239477" className="text-sm text-[#A1A1A1]/60 hover:text-[#22C55E] transition-colors">(714) 723-9477</a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#6B6B6B]" />
                <a href="mailto:info@rootslandcare.com" className="text-sm text-[#A1A1A1]/60 hover:text-[#22C55E] transition-colors">info@rootslandcare.com</a>
              </div>
              <div className="flex items-center gap-2 pt-1">
                <Shield className="w-3 h-3 text-[#6B6B6B]/50" />
                <span className="text-[9px] tracking-[0.2em] uppercase text-[#6B6B6B]/50 font-medium">CA LIC. #984427</span>
              </div>
            </div>
          </div>

          {/* Center Anchor */}
          <div className="flex flex-col sm:flex-row gap-10 sm:gap-16">
            <div className="space-y-4">
              <span className="text-[10px] tracking-[0.25em] uppercase text-[#6B6B6B] font-semibold">Services</span>
              <div className="space-y-3">
                <button onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })} className="block text-sm text-[#A1A1A1]/50 hover:text-[#A1A1A1] transition-colors">Maintenance</button>
                <button onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })} className="block text-sm text-[#A1A1A1]/50 hover:text-[#A1A1A1] transition-colors">Day Porting</button>
                <button onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })} className="block text-sm text-[#A1A1A1]/50 hover:text-[#A1A1A1] transition-colors">Construction</button>
              </div>
            </div>
            <div className="space-y-4">
              <span className="text-[10px] tracking-[0.25em] uppercase text-[#6B6B6B] font-semibold">Company</span>
              <div className="space-y-3">
                <button onClick={() => document.getElementById('performance')?.scrollIntoView({ behavior: 'smooth' })} className="block text-sm text-[#A1A1A1]/50 hover:text-[#A1A1A1] transition-colors">Performance</button>
                <button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })} className="block text-sm text-[#A1A1A1]/50 hover:text-[#A1A1A1] transition-colors">Contact</button>
                <a href="#" className="block text-sm text-[#A1A1A1]/50 hover:text-[#A1A1A1] transition-colors">Compliance</a>
              </div>
            </div>
            <div className="space-y-4">
              <span className="text-[10px] tracking-[0.25em] uppercase text-[#6B6B6B] font-semibold">Legal</span>
              <div className="space-y-3">
                <a href="#" className="block text-sm text-[#A1A1A1]/50 hover:text-[#A1A1A1] transition-colors">Privacy Policy</a>
              </div>
            </div>
          </div>

          {/* Right Anchor — Newsletter */}
          <div className="space-y-4 max-w-xs w-full lg:w-auto">
            <span className="text-[10px] tracking-[0.25em] uppercase text-[#6B6B6B] font-semibold">Seasonal Intel</span>
            <p className="text-sm text-[#A1A1A1]/40 leading-relaxed">
              Subscribe for Seasonal Asset Management Intel.
            </p>
            {subscribed ? (
              <div className="flex items-center gap-2 text-[#22C55E] text-sm">
                <CheckCircle2 className="w-4 h-4" />
                <span>Subscribed</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletter} className="flex gap-2">
                <Input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="h-10 bg-white/[0.02] border-white/[0.05] rounded-lg text-xs text-white placeholder:text-white/[0.12] focus:border-[#22C55E]/25 focus:ring-[#22C55E]/10"
                />
                <Button
                  type="submit"
                  className="shrink-0 bg-white/[0.04] hover:bg-white/[0.08] text-[#6B6B6B] hover:text-[#A1A1A1] text-[10px] tracking-[0.12em] uppercase rounded-lg h-10 px-4 border border-white/[0.05] transition-all"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </Button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/[0.03] py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[9px] tracking-[0.15em] uppercase text-[#6B6B6B]/40">
            Copyright &copy; 2026 Roots Landcare - All Rights Reserved.
          </p>
          <p className="text-[9px] tracking-[0.1em] text-[#6B6B6B]/25">
            Great businesses start at the curb.
          </p>
        </div>
      </div>
    </footer>
  )
}

/* ══════════════════════════════════════════════
   MAIN PAGE
   ══════════════════════════════════════════════ */
export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0F1110]">
      <UtilityBar />
      <Navigation />
      <main className="flex-1">
        <HeroSection />
        <ServicesSection />
        <PerformanceSection />
        <ContactSection />
      </main>
      <Footer />
      <RootsAssetAI />
    </div>
  )
}
