'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import {
  Phone, ChevronRight, TreePine, Droplets, Leaf, Shield, ArrowRight,
  CheckCircle2, MapPin, Users, Menu, X, Send, Mail, Building2,
  Truck, HardHat, Upload, FileText, ClipboardCheck, Recycle,
  Eye, Sparkles
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { useToast } from '@/hooks/use-toast'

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

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.8, ease: 'easeOut' } },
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

const slideInLeft = {
  hidden: { opacity: 0, x: -40 },
  visible: (i: number = 0) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, delay: i * 0.15, ease: [0.25, 0.4, 0.25, 1] },
  }),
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
    <div className="fixed top-0 left-0 right-0 z-[60] bg-[#0B0B0B] border-b border-white/[0.04]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 h-8 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <MapPin className="w-3 h-3 text-[#22C55E]" />
            <span className="text-[10px] tracking-[0.25em] uppercase text-white/40 font-medium">
              Serving OC and LA
            </span>
          </div>
          <div className="w-[1px] h-3 bg-white/10" />
          <div className="flex items-center gap-1.5">
            <Shield className="w-3 h-3 text-white/25" />
            <span className="text-[10px] tracking-[0.2em] uppercase text-white/25 font-medium">
              CA LIC. #984427
            </span>
          </div>
        </div>
        <div className="hidden sm:flex items-center gap-2">
          <Phone className="w-3 h-3 text-white/30" />
          <a href="tel:7147239477" className="text-[10px] tracking-[0.15em] text-white/40 hover:text-[#22C55E] transition-colors">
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
                <div className="absolute inset-0 w-6 h-6 text-[#22C55E] blur-sm opacity-40">
                  <TreePine className="w-6 h-6" />
                </div>
              </div>
              <span className="text-[17px] font-bold tracking-[0.2em] text-white">
                ROOTS<span className="text-[#22C55E]">.</span>LANDCARE
              </span>
            </button>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              <button onClick={() => scrollToSection('services')} className="text-[11px] tracking-[0.2em] uppercase text-white/40 hover:text-white transition-colors duration-300">
                Services
              </button>
              <button onClick={() => scrollToSection('mission')} className="text-[11px] tracking-[0.2em] uppercase text-white/40 hover:text-white transition-colors duration-300">
                Mission
              </button>
              <button onClick={() => scrollToSection('contact')} className="text-[11px] tracking-[0.2em] uppercase text-white/40 hover:text-white transition-colors duration-300">
                Contact
              </button>
              <a href="tel:7147239477" className="text-[11px] tracking-[0.15em] uppercase text-white/30 hover:text-white/60 transition-colors flex items-center gap-1.5">
                <Phone className="w-3 h-3" />
                Call
              </a>
              <Button
                onClick={() => scrollToSection('contact')}
                className="bg-[#22C55E] hover:bg-[#16A34A] text-black text-[11px] font-semibold tracking-[0.12em] uppercase rounded-full px-6 h-10 shadow-[0_0_24px_rgba(34,197,94,0.25)] hover:shadow-[0_0_36px_rgba(34,197,94,0.35)] transition-all duration-300"
              >
                Book a Consultation
              </Button>
            </div>

            {/* Mobile Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 text-white/70"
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
            className="fixed inset-0 z-40 bg-black/95 backdrop-blur-xl pt-28 px-8 md:hidden"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="flex flex-col gap-8"
            >
              <button onClick={() => scrollToSection('services')} className="text-left text-2xl font-light tracking-wide text-white/80">Services</button>
              <button onClick={() => scrollToSection('mission')} className="text-left text-2xl font-light tracking-wide text-white/80">Mission</button>
              <button onClick={() => scrollToSection('contact')} className="text-left text-2xl font-light tracking-wide text-white/80">Contact</button>
              <div className="accent-line w-12 my-2" />
              <Button
                onClick={() => scrollToSection('contact')}
                className="bg-[#22C55E] hover:bg-[#16A34A] text-black text-sm font-semibold tracking-[0.12em] uppercase rounded-full px-8 h-12 w-full"
              >
                Book a Consultation
              </Button>
              <div className="flex items-center gap-3 mt-4 text-white/40 text-sm">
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
   SECTION 1: CINEMATIC HERO
   ══════════════════════════════════════════════ */
function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#000000] noise-overlay">
      {/* Background Image */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 hero-image"
          style={{ backgroundImage: 'url(/hero-commercial.png)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-black/40" />
      </div>

      {/* Grid overlay */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: 'linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)',
        backgroundSize: '80px 80px',
      }} />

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
            Modern landscapes,
            <br />
            <span className="text-gradient-green">rooted in care.</span>
            <br />
            <span className="text-white/30 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light">
              We elevate first impressions.
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="mt-8 text-[15px] sm:text-base text-white/40 max-w-xl leading-[1.8] font-light"
          >
            High-efficiency outdoor solutions, infrastructure maintenance, and sustainable landcare engineered specifically for commercial spaces, developers, and property managers.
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
              className="bg-[#22C55E] hover:bg-[#16A34A] text-black text-sm font-semibold tracking-[0.1em] uppercase rounded-full px-8 h-14 shadow-[0_0_40px_rgba(34,197,94,0.3)] hover:shadow-[0_0_60px_rgba(34,197,94,0.4)] transition-all duration-500 group"
            >
              Book a Consultation
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <a href="tel:7147239477">
              <Button
                variant="outline"
                className="border-white/15 text-white/70 hover:bg-white/5 hover:text-white hover:border-white/25 text-sm tracking-[0.1em] uppercase rounded-full px-7 h-14 backdrop-blur-sm transition-all duration-300"
              >
                <Phone className="mr-2 w-4 h-4" />
                Call (714) 723-9477
              </Button>
            </a>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.5 }}
            className="mt-12 flex items-center gap-6"
          >
            <div className="float-badge flex items-center gap-2 bg-white/[0.04] backdrop-blur-md border border-white/[0.06] rounded-full px-4 py-2">
              <Shield className="w-3 h-3 text-white/30" />
              <span className="text-[9px] tracking-[0.25em] uppercase text-white/40 font-medium">
                CA LIC. #984427
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-[#22C55E] pulse-ring" />
              <span className="text-[10px] tracking-[0.2em] uppercase text-white/25">OC & LA Coverage</span>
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
        <span className="text-[8px] tracking-[0.4em] uppercase text-white/20">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-[1px] h-6 bg-gradient-to-b from-white/20 to-transparent"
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
    <AnimatedSection id="services" className="py-24 lg:py-36 bg-[#000000] relative">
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
              <span className="text-white/20">One operation.</span>
            </motion.h2>
          </div>
          <motion.p variants={fadeUp} custom={2} className="text-sm text-white/30 max-w-sm leading-relaxed lg:text-right">
            Every service line is engineered to protect, enhance, and appreciate your commercial property assets.
          </motion.p>
        </div>

        {/* Service Cards — Asymmetric Layout */}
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
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-60 group-hover:opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/60 to-transparent" />
                {/* Number + Icon overlay */}
                <div className="absolute top-5 left-5 flex items-center gap-3">
                  <span className="text-3xl font-bold text-white/10">{service.number}</span>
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
                      <span className="text-[13px] text-white/40 leading-relaxed">{feature}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-6 pt-5 border-t border-white/[0.04]">
                  <button
                    onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                    className="flex items-center gap-2 text-[10px] tracking-[0.2em] uppercase font-semibold text-white/30 group-hover:text-[#22C55E] transition-all duration-300 group-hover:gap-3"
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
   SECTION 3: THE MISSION & NARRATIVE
   ══════════════════════════════════════════════ */
function MissionSection() {
  return (
    <AnimatedSection id="mission" className="py-24 lg:py-36 bg-[#0B0B0B] relative noise-overlay">
      {/* Subtle vertical accent */}
      <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-white/[0.02] hidden lg:block" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Section Marker */}
          <motion.div variants={fadeUp} className="flex items-center justify-center gap-3 mb-16">
            <div className="w-8 h-[1px] bg-[#22C55E]" />
            <span className="text-[10px] tracking-[0.4em] uppercase text-[#22C55E] font-semibold">
              Our Mission
            </span>
            <div className="w-8 h-[1px] bg-[#22C55E]" />
          </motion.div>

          {/* Core Statement — Massive typography */}
          <motion.div variants={fadeUp} custom={1} className="space-y-6">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-[1.1] tracking-tight">
              We don&apos;t just manage landscapes—
            </h2>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold leading-[1.1] tracking-tight">
              <span className="text-gradient-green">we preserve commercial assets.</span>
            </h2>
          </motion.div>

          {/* Narrative body */}
          <motion.p variants={fadeUp} custom={2} className="mt-10 text-base sm:text-lg text-white/30 leading-[1.9] max-w-2xl">
            We partner with you to deliver clean, consistent, and sustainable outdoor environments that make a lasting impression on your tenants, clients, and assets.
          </motion.p>

          <motion.p variants={fadeUp} custom={3} className="mt-6 text-base sm:text-lg text-white/30 leading-[1.9] max-w-2xl">
            Great businesses grow from the ground up.
          </motion.p>

          {/* Three value props */}
          <motion.div variants={fadeUp} custom={4} className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8">
            {[
              { icon: Users, label: 'People First', desc: 'Trust-driven property partnerships' },
              { icon: Recycle, label: 'Sustainable Ops', desc: 'Environmental compliance built in' },
              { icon: Eye, label: 'Continuous Audit', desc: 'Iterative improvement, every season' },
            ].map((item, i) => (
              <div key={item.label} className={`flex flex-col items-start gap-3 ${i > 0 ? 'sm:border-l sm:border-white/[0.04] sm:pl-8' : ''}`}>
                <div className="w-8 h-8 rounded-lg bg-[#22C55E]/10 flex items-center justify-center">
                  <item.icon className="w-4 h-4 text-[#22C55E]" />
                </div>
                <span className="text-[10px] tracking-[0.3em] uppercase text-white/50 font-semibold">{item.label}</span>
                <span className="text-sm text-white/20 leading-relaxed">{item.desc}</span>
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
    <AnimatedSection id="contact" className="py-24 lg:py-36 bg-[#000000] relative">
      {/* Subtle glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#22C55E]/[0.02] rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          {/* Section Header */}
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
            <motion.p variants={fadeUp} custom={2} className="mt-4 text-sm text-white/25">
              Zero obligation. A conversation about what&apos;s possible for your property.
            </motion.p>
          </div>

          {/* Form Card */}
          <motion.div variants={scaleIn} custom={2} className="glass-card rounded-2xl p-8 lg:p-10">
            {isSuccess ? (
              <div className="text-center py-10">
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 200 }}>
                  <CheckCircle2 className="w-16 h-16 text-[#22C55E] mx-auto mb-4" />
                </motion.div>
                <h3 className="text-2xl font-semibold text-white">Request Received.</h3>
                <p className="mt-3 text-sm text-white/30">Andres will reach out within 24 hours to discuss your property evaluation.</p>
                <Button
                  onClick={() => setIsSuccess(false)}
                  variant="outline"
                  className="mt-8 rounded-full text-[11px] tracking-[0.12em] uppercase border-white/10 text-white/50 hover:bg-white/5 hover:text-white"
                >
                  Submit Another Request
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-[10px] tracking-[0.2em] uppercase text-white/25 font-medium mb-2">Full Name</label>
                  <Input
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="John Smith"
                    className="h-12 bg-white/[0.03] border-white/[0.06] rounded-xl focus:border-[#22C55E]/40 focus:ring-[#22C55E]/10 text-sm text-white placeholder:text-white/15"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[10px] tracking-[0.2em] uppercase text-white/25 font-medium mb-2">Corporate Email</label>
                    <Input
                      required
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="john@company.com"
                      className="h-12 bg-white/[0.03] border-white/[0.06] rounded-xl focus:border-[#22C55E]/40 focus:ring-[#22C55E]/10 text-sm text-white placeholder:text-white/15"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] tracking-[0.2em] uppercase text-white/25 font-medium mb-2">Direct Phone</label>
                    <Input
                      required
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="(714) 555-0199"
                      className="h-12 bg-white/[0.03] border-white/[0.06] rounded-xl focus:border-[#22C55E]/40 focus:ring-[#22C55E]/10 text-sm text-white placeholder:text-white/15"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] tracking-[0.2em] uppercase text-white/25 font-medium mb-2">Property Address</label>
                  <Input
                    required
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    placeholder="100 Business Park Dr, Irvine, CA 92618"
                    className="h-12 bg-white/[0.03] border-white/[0.06] rounded-xl focus:border-[#22C55E]/40 focus:ring-[#22C55E]/10 text-sm text-white placeholder:text-white/15"
                  />
                </div>
                <div>
                  <label className="block text-[10px] tracking-[0.2em] uppercase text-white/25 font-medium mb-2">Project Scope</label>
                  <Textarea
                    required
                    value={formData.scope}
                    onChange={(e) => setFormData({ ...formData, scope: e.target.value })}
                    placeholder="Describe your property, current challenges, and what you envision..."
                    className="min-h-[90px] bg-white/[0.03] border-white/[0.06] rounded-xl focus:border-[#22C55E]/40 focus:ring-[#22C55E]/10 text-sm text-white placeholder:text-white/15 resize-none"
                  />
                </div>

                {/* File Drop Zone */}
                <div>
                  <label className="block text-[10px] tracking-[0.2em] uppercase text-white/25 font-medium mb-2">Attach Documents</label>
                  <div
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                    className={`drop-zone rounded-xl p-6 cursor-pointer flex flex-col items-center justify-center gap-2 ${
                      isDragging ? 'active' : ''
                    }`}
                  >
                    <Upload className="w-5 h-5 text-white/15" />
                    <span className="text-[11px] text-white/20">
                      {attachedFile ? attachedFile.name : 'Drag & drop site plans or RFPs — or click to browse'}
                    </span>
                    <span className="text-[9px] text-white/10 mt-1">PDF, DOC, JPG up to 10MB</span>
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
                  className="w-full bg-[#22C55E] hover:bg-[#16A34A] text-black text-sm font-semibold tracking-[0.1em] uppercase rounded-xl h-14 shadow-[0_0_30px_rgba(34,197,94,0.2)] hover:shadow-[0_0_40px_rgba(34,197,94,0.3)] transition-all duration-300 group"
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

            {/* Legal Footer */}
            <p className="mt-6 text-[9px] text-white/15 leading-relaxed">
              By submitting, you agree to receive text messages from ROOTS LANDCARE at the number provided for project estimates, scheduling, and follow-ups. Consent is not a condition of purchase. Msg &amp; data rates may apply. Reply STOP to cancel.
            </p>
          </motion.div>
        </div>
      </div>
    </AnimatedSection>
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
    <footer className="bg-[#050505] border-t border-white/[0.03]">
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
              <p className="text-sm text-white/40">
                <span className="text-white/70 font-medium">Andres</span>
              </p>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-white/20" />
                <a href="tel:7147239477" className="text-sm text-white/40 hover:text-[#22C55E] transition-colors">(714) 723-9477</a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-white/20" />
                <a href="mailto:info@rootslandcare.com" className="text-sm text-white/40 hover:text-[#22C55E] transition-colors">info@rootslandcare.com</a>
              </div>
              <div className="flex items-center gap-2 pt-1">
                <Shield className="w-3 h-3 text-white/15" />
                <span className="text-[9px] tracking-[0.2em] uppercase text-white/15 font-medium">CA LIC. #984427</span>
              </div>
            </div>
          </div>

          {/* Center Anchor — Quick Links */}
          <div className="flex flex-col sm:flex-row gap-10 sm:gap-16">
            <div className="space-y-4">
              <span className="text-[10px] tracking-[0.25em] uppercase text-white/20 font-semibold">Services</span>
              <div className="space-y-3">
                <button onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })} className="block text-sm text-white/35 hover:text-white/70 transition-colors">Maintenance</button>
                <button onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })} className="block text-sm text-white/35 hover:text-white/70 transition-colors">Day Porting</button>
                <button onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })} className="block text-sm text-white/35 hover:text-white/70 transition-colors">Construction</button>
              </div>
            </div>
            <div className="space-y-4">
              <span className="text-[10px] tracking-[0.25em] uppercase text-white/20 font-semibold">Company</span>
              <div className="space-y-3">
                <button onClick={() => document.getElementById('mission')?.scrollIntoView({ behavior: 'smooth' })} className="block text-sm text-white/35 hover:text-white/70 transition-colors">Mission</button>
                <button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })} className="block text-sm text-white/35 hover:text-white/70 transition-colors">Contact</button>
                <a href="#" className="block text-sm text-white/35 hover:text-white/70 transition-colors">Compliance</a>
              </div>
            </div>
            <div className="space-y-4">
              <span className="text-[10px] tracking-[0.25em] uppercase text-white/20 font-semibold">Legal</span>
              <div className="space-y-3">
                <a href="#" className="block text-sm text-white/35 hover:text-white/70 transition-colors">Privacy Policy</a>
              </div>
            </div>
          </div>

          {/* Right Anchor — Newsletter */}
          <div className="space-y-4 max-w-xs w-full lg:w-auto">
            <span className="text-[10px] tracking-[0.25em] uppercase text-white/20 font-semibold">Seasonal Intel</span>
            <p className="text-sm text-white/25 leading-relaxed">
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
                  className="h-10 bg-white/[0.03] border-white/[0.06] rounded-lg text-xs text-white placeholder:text-white/15 focus:border-[#22C55E]/30 focus:ring-[#22C55E]/10"
                />
                <Button
                  type="submit"
                  className="shrink-0 bg-white/[0.06] hover:bg-white/[0.1] text-white/50 hover:text-white text-[10px] tracking-[0.12em] uppercase rounded-lg h-10 px-4 border border-white/[0.06] transition-all"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </Button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/[0.03] py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[9px] tracking-[0.15em] uppercase text-white/10">
            Copyright &copy; 2026 Roots Landcare - All Rights Reserved.
          </p>
          <p className="text-[9px] tracking-[0.1em] text-white/[0.06]">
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
    <div className="min-h-screen flex flex-col bg-[#000000]">
      <UtilityBar />
      <Navigation />
      <main className="flex-1">
        <HeroSection />
        <ServicesSection />
        <MissionSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}
