'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import {
  Phone, ChevronRight, TreePine, Leaf, Shield, ArrowRight,
  CheckCircle2, MapPin, Users, Menu, X, Send, Mail,
  Truck, HardHat, Upload, ClipboardCheck, Recycle,
  Eye, Bot, Sparkles, XCircle
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { useToast } from '@/hooks/use-toast'

/*
  ═══════════════════════════════════════════════════════
  DESIGN TOKENS — Apple Light Mode B2B
  ═══════════════════════════════════════════════════════
  Pure White:         #FFFFFF   (primary canvas)
  Architectural Gray: #F5F5F7   (subtle section bg)
  Off-Black:          #1D1D1F   (headers, high contrast)
  Muted Gray:         #6E6E73   (secondary text)
  Light Border:       rgba(0,0,0,0.06) (dividers)
  Leaf Green:         #00875A   (CTAs only — sparingly)
  Green Light:        #34C759   (gradient accent)
*/

/* ══════════════════════════════════════════════
   ANIMATION VARIANTS
   ══════════════════════════════════════════════ */
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.25, 0.4, 0.25, 1] },
  }),
}

const scaleIn = {
  hidden: { opacity: 0, scale: 0.97 },
  visible: (i: number = 0) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, delay: i * 0.1, ease: [0.25, 0.4, 0.25, 1] },
  }),
}

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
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
    <div className="fixed top-0 left-0 right-0 z-[60] utility-bar-light">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 h-9 flex items-center justify-between">
        <div className="flex items-center gap-5">
          <div className="flex items-center gap-2">
            <MapPin className="w-3 h-3 text-[#00875A]" />
            <span className="text-[10px] tracking-[0.2em] uppercase text-[#6E6E73] font-medium">
              LA & Orange County
            </span>
          </div>
          <div className="w-[1px] h-3 bg-black/[0.06]" />
          <div className="flex items-center gap-1.5">
            <Shield className="w-3 h-3 text-[#6E6E73]" />
            <span className="text-[10px] tracking-[0.15em] uppercase text-[#6E6E73] font-medium">
              CA LIC. #984427
            </span>
          </div>
        </div>
        <div className="hidden sm:flex items-center gap-2">
          <Phone className="w-3 h-3 text-[#6E6E73]" />
          <a href="tel:7147239477" className="text-[10px] tracking-[0.1em] text-[#6E6E73] hover:text-[#00875A] transition-colors">
            (714) 723-9477
          </a>
        </div>
      </div>
    </div>
  )
}

/* ══════════════════════════════════════════════
   NAVIGATION — Clean white glassmorphic sticky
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
        className={`fixed top-9 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'glass-light-nav'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-[72px]">
            {/* Logo — Left Anchor */}
            <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex items-center gap-2">
              <TreePine className="w-5 h-5 text-[#00875A]" />
              <span className="text-[16px] font-bold tracking-[0.18em] text-[#1D1D1F]">
                ROOTS<span className="text-[#00875A]">.</span>LANDCARE
              </span>
            </button>

            {/* Center Links — Minimal */}
            <div className="hidden md:flex items-center gap-10">
              <button onClick={() => scrollToSection('services')} className="text-[12px] tracking-[0.15em] uppercase text-[#6E6E73] hover:text-[#1D1D1F] transition-colors duration-200">
                Services
              </button>
              <button onClick={() => scrollToSection('performance')} className="text-[12px] tracking-[0.15em] uppercase text-[#6E6E73] hover:text-[#1D1D1F] transition-colors duration-200">
                Performance
              </button>
              <button onClick={() => scrollToSection('contact')} className="text-[12px] tracking-[0.15em] uppercase text-[#6E6E73] hover:text-[#1D1D1F] transition-colors duration-200">
                Contact
              </button>
            </div>

            {/* Right Action — Crisp Green CTA */}
            <div className="hidden md:flex items-center gap-4">
              <a href="tel:7147239477" className="text-[11px] tracking-[0.1em] uppercase text-[#6E6E73] hover:text-[#1D1D1F] transition-colors flex items-center gap-1.5">
                <Phone className="w-3 h-3" />
                Call
              </a>
              <Button
                onClick={() => scrollToSection('contact')}
                className="bg-[#00875A] hover:bg-[#00734D] text-white text-[11px] font-semibold tracking-[0.1em] uppercase rounded-full px-6 h-10 shadow-sm hover:shadow-md transition-all duration-300"
              >
                Book an Asset Review
              </Button>
            </div>

            {/* Mobile Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 text-[#1D1D1F]"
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
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-white/95 backdrop-blur-2xl pt-28 px-8 md:hidden"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="flex flex-col gap-8"
            >
              <button onClick={() => scrollToSection('services')} className="text-left text-2xl font-light tracking-wide text-[#1D1D1F]">Services</button>
              <button onClick={() => scrollToSection('performance')} className="text-left text-2xl font-light tracking-wide text-[#1D1D1F]">Performance</button>
              <button onClick={() => scrollToSection('contact')} className="text-left text-2xl font-light tracking-wide text-[#1D1D1F]">Contact</button>
              <div className="w-12 h-[1px] bg-black/[0.06] my-2" />
              <Button
                onClick={() => scrollToSection('contact')}
                className="bg-[#00875A] hover:bg-[#00734D] text-white text-sm font-semibold tracking-[0.1em] uppercase rounded-full px-8 h-12 w-full"
              >
                Book an Asset Review
              </Button>
              <div className="flex items-center gap-3 mt-4 text-[#6E6E73] text-sm">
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
   SECTION 1: IMMERSIVE HIGH-CONTRAST HERO
   ══════════════════════════════════════════════ */
function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-white">
      {/* Background Image — Bright, Sun-Drenched */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 hero-image-light"
          style={{ backgroundImage: 'url(/hero-light.png)' }}
        />
        {/* Light gradient overlay — soft white from left for text legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/60 to-white/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-white/40 via-transparent to-white/20" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full pt-28">
        <div className="max-w-2xl">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex items-center gap-3 mb-8"
          >
            <div className="w-8 h-[1.5px] bg-[#00875A]" />
            <span className="text-[10px] tracking-[0.35em] uppercase text-[#00875A] font-semibold">
              Commercial Landcare Infrastructure
            </span>
          </motion.div>

          {/* Primary Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.25, 0.4, 0.25, 1] }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-[4.5rem] font-bold text-[#1D1D1F] leading-[1.0] tracking-tight"
          >
            Modern landscapes,
            <br />
            <span className="text-gradient-green">rooted in care.</span>
            <br />
            <span className="text-[#6E6E73] text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] font-normal">
              We elevate first impressions.
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.9 }}
            className="mt-8 text-[15px] sm:text-base text-[#6E6E73] max-w-xl leading-[1.75]"
          >
            High-efficiency property maintenance, day porting logistics, and sustainable water compliance engineered specifically for developers, property managers, and elite commercial spaces in LA and Orange County.
          </motion.p>

          {/* Dual CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.1 }}
            className="mt-10 flex flex-col sm:flex-row items-start gap-4"
          >
            <Button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-[#00875A] hover:bg-[#00734D] text-white text-sm font-semibold tracking-[0.08em] uppercase rounded-full px-8 h-14 shadow-sm hover:shadow-lg transition-all duration-300 group"
            >
              Book an Asset Review
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <a href="tel:7147239477">
              <Button
                variant="outline"
                className="border-black/[0.12] text-[#1D1D1F] hover:bg-black/[0.03] hover:border-black/20 text-sm tracking-[0.08em] uppercase rounded-full px-7 h-14 transition-all duration-300"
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
            transition={{ duration: 0.8, delay: 1.5 }}
            className="mt-14 flex flex-wrap items-center gap-3"
          >
            <div className="flex items-center gap-2 border border-black/[0.06] rounded-full px-4 py-2 bg-white/80 backdrop-blur-sm">
              <Shield className="w-3.5 h-3.5 text-[#6E6E73]" />
              <span className="text-[10px] tracking-[0.18em] uppercase text-[#6E6E73] font-medium">
                CA LIC. #984427
              </span>
            </div>
            <div className="flex items-center gap-2 border border-black/[0.06] rounded-full px-4 py-2 bg-white/80 backdrop-blur-sm">
              <MapPin className="w-3.5 h-3.5 text-[#6E6E73]" />
              <span className="text-[10px] tracking-[0.18em] uppercase text-[#6E6E73] font-medium">
                LA & OC Coverage
              </span>
            </div>
            <div className="flex items-center gap-2 border border-black/[0.06] rounded-full px-4 py-2 bg-white/80 backdrop-blur-sm">
              <ClipboardCheck className="w-3.5 h-3.5 text-[#6E6E73]" />
              <span className="text-[10px] tracking-[0.18em] uppercase text-[#6E6E73] font-medium">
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
        transition={{ delay: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[8px] tracking-[0.35em] uppercase text-[#6E6E73]">Scroll</span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-[1px] h-5 bg-gradient-to-b from-[#6E6E73] to-transparent"
        />
      </motion.div>
    </section>
  )
}

/* ══════════════════════════════════════════════
   SECTION 2: COMMERCIAL SERVICES — Clean White Cards
   ══════════════════════════════════════════════ */
const services = [
  {
    icon: ClipboardCheck,
    number: '01',
    title: 'Commercial Landscape Maintenance',
    features: [
      'Precision Turf Care',
      'Field Rotation Mapping',
      'Recycled Water Compliance',
    ],
    description: 'Full-spectrum commercial landscape maintenance with irrigation auditing, water conservation, and sustainable field management.',
  },
  {
    icon: Truck,
    number: '02',
    title: 'Day Porting Logistics',
    features: [
      'Daily Litter & Graffiti Removal',
      'Bulk Trash Hauling',
      'Real-Time Property Monitoring',
    ],
    description: 'Proactive daily property management with instant issue reporting and complete logistical support for commercial facilities.',
  },
  {
    icon: HardHat,
    number: '03',
    title: 'Landscape Construction',
    features: [
      'Design & Phase Planning',
      'Irrigation Renovations',
      'Hardscape Installation',
    ],
    description: 'High-end landscape architecture and construction—from design concept to full-scale installation with architectural precision.',
  },
]

function ServicesSection() {
  return (
    <AnimatedSection id="services" className="py-24 lg:py-36 bg-[#F5F5F7]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16 lg:mb-20">
          <div className="max-w-xl">
            <motion.div variants={fadeUp} className="flex items-center gap-3 mb-5">
              <div className="w-6 h-[1.5px] bg-[#00875A]" />
              <span className="text-[10px] tracking-[0.35em] uppercase text-[#00875A] font-semibold">
                Commercial Asset Infrastructure
              </span>
            </motion.div>
            <motion.h2 variants={fadeUp} custom={1} className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#1D1D1F] leading-[1.05] tracking-tight">
              Three divisions.
              <br />
              <span className="text-[#6E6E73]">One operation.</span>
            </motion.h2>
          </div>
          <motion.p variants={fadeUp} custom={2} className="text-sm text-[#6E6E73] max-w-sm leading-relaxed lg:text-right">
            Every service line is engineered to protect, enhance, and appreciate your commercial property assets.
          </motion.p>
        </div>

        {/* Service Cards — White Floating with Shadow */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.number}
              variants={fadeUp}
              custom={i}
              className="service-card-light glass-card-light rounded-2xl overflow-hidden"
            >
              {/* Card Header */}
              <div className="p-8 pb-0">
                <div className="flex items-center justify-between mb-6">
                  <span className="text-4xl font-bold text-black/[0.04]">{service.number}</span>
                  <div className="w-10 h-10 rounded-xl bg-[#00875A]/[0.06] flex items-center justify-center">
                    <service.icon className="w-5 h-5 text-[#00875A]" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-[#1D1D1F] leading-snug">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm text-[#6E6E73] leading-relaxed">
                  {service.description}
                </p>
              </div>

              {/* Feature List */}
              <div className="p-8 pt-5">
                <div className="space-y-3">
                  {service.features.map((feature, fi) => (
                    <div key={fi} className="flex items-center gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#00875A] shrink-0" />
                      <span className="text-[13px] text-[#1D1D1F] leading-relaxed">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* CTA Link */}
                <div className="mt-8 pt-5 border-t border-black/[0.04]">
                  <button
                    onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                    className="flex items-center gap-2 text-[11px] tracking-[0.15em] uppercase font-semibold text-[#6E6E73] hover:text-[#00875A] transition-all duration-200 group-hover:gap-3"
                  >
                    <span>Request Service</span>
                    <ChevronRight className="w-3.5 h-3.5" />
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
   SECTION 3: PERFORMANCE STANDARD
   ══════════════════════════════════════════════ */
function PerformanceSection() {
  return (
    <AnimatedSection id="performance" className="py-24 lg:py-36 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div variants={fadeUp} className="flex items-center justify-center gap-3 mb-16">
            <div className="w-6 h-[1.5px] bg-[#00875A]" />
            <span className="text-[10px] tracking-[0.35em] uppercase text-[#00875A] font-semibold">
              Performance Standard
            </span>
            <div className="w-6 h-[1.5px] bg-[#00875A]" />
          </motion.div>

          <motion.div variants={fadeUp} custom={1} className="space-y-4">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-[#1D1D1F] leading-[1.1] tracking-tight">
              We don&apos;t just maintain landscapes—
            </h2>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold leading-[1.1] tracking-tight">
              <span className="text-gradient-green">we engineer appreciating assets.</span>
            </h2>
          </motion.div>

          <motion.p variants={fadeUp} custom={2} className="mt-10 text-base sm:text-lg text-[#6E6E73] leading-[1.8] max-w-2xl mx-auto">
            Every property we service is treated as a commercial asset. Our performance-driven approach ensures measurable results in curb appeal, water efficiency, and long-term property valuation.
          </motion.p>

          <motion.p variants={fadeUp} custom={3} className="mt-6 text-base sm:text-lg text-[#6E6E73]/60 leading-[1.8] max-w-xl mx-auto italic">
            Great businesses start at the curb.
          </motion.p>

          <motion.div variants={fadeUp} custom={4} className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-10">
            {[
              { icon: Users, label: 'Asset Partners', desc: 'Dedicated property management alliances' },
              { icon: Recycle, label: 'Sustainable Compliance', desc: 'Water & environmental regulation built in' },
              { icon: Eye, label: 'Performance Audit', desc: 'Measurable results, every season' },
            ].map((item, i) => (
              <div key={item.label} className={`flex flex-col items-center gap-3 text-center ${i > 0 ? 'sm:border-l sm:border-black/[0.04] sm:pl-10' : ''}`}>
                <div className="w-10 h-10 rounded-xl bg-[#00875A]/[0.06] flex items-center justify-center">
                  <item.icon className="w-5 h-5 text-[#00875A]" />
                </div>
                <span className="text-[10px] tracking-[0.25em] uppercase text-[#1D1D1F] font-semibold">{item.label}</span>
                <span className="text-sm text-[#6E6E73] leading-relaxed">{item.desc}</span>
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
    <AnimatedSection id="contact" className="py-24 lg:py-36 bg-[#F5F5F7]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <motion.div variants={fadeUp} className="flex items-center justify-center gap-3 mb-6">
              <div className="w-6 h-[1.5px] bg-[#00875A]" />
              <span className="text-[10px] tracking-[0.35em] uppercase text-[#00875A] font-semibold">
                Start Here
              </span>
              <div className="w-6 h-[1.5px] bg-[#00875A]" />
            </motion.div>
            <motion.h2 variants={fadeUp} custom={1} className="text-4xl sm:text-5xl font-bold text-[#1D1D1F] leading-[1.05] tracking-tight">
              Initiate Property
              <br />
              <span className="text-gradient-green">Evaluation.</span>
            </motion.h2>
            <motion.p variants={fadeUp} custom={2} className="mt-4 text-sm text-[#6E6E73]">
              Zero obligation. A conversation about what&apos;s possible for your property.
            </motion.p>
          </div>

          <motion.div variants={scaleIn} custom={2} className="glass-card-light rounded-2xl p-8 lg:p-10">
            {isSuccess ? (
              <div className="text-center py-10">
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 200 }}>
                  <CheckCircle2 className="w-16 h-16 text-[#00875A] mx-auto mb-4" />
                </motion.div>
                <h3 className="text-2xl font-semibold text-[#1D1D1F]">Request Received.</h3>
                <p className="mt-3 text-sm text-[#6E6E73]">Andres will reach out within 24 hours to discuss your property evaluation.</p>
                <Button
                  onClick={() => setIsSuccess(false)}
                  variant="outline"
                  className="mt-8 rounded-full text-[11px] tracking-[0.1em] uppercase border-black/[0.08] text-[#6E6E73] hover:bg-black/[0.03] hover:text-[#1D1D1F]"
                >
                  Submit Another Request
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-[10px] tracking-[0.15em] uppercase text-[#6E6E73] font-medium mb-2">Full Name</label>
                  <Input
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="John Smith"
                    className="h-12 bg-white border-black/[0.06] rounded-xl focus:border-[#00875A]/40 focus:ring-[#00875A]/10 text-sm text-[#1D1D1F] placeholder:text-black/[0.18]"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[10px] tracking-[0.15em] uppercase text-[#6E6E73] font-medium mb-2">Corporate Email</label>
                    <Input
                      required
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="john@company.com"
                      className="h-12 bg-white border-black/[0.06] rounded-xl focus:border-[#00875A]/40 focus:ring-[#00875A]/10 text-sm text-[#1D1D1F] placeholder:text-black/[0.18]"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] tracking-[0.15em] uppercase text-[#6E6E73] font-medium mb-2">Direct Phone</label>
                    <Input
                      required
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="(714) 555-0199"
                      className="h-12 bg-white border-black/[0.06] rounded-xl focus:border-[#00875A]/40 focus:ring-[#00875A]/10 text-sm text-[#1D1D1F] placeholder:text-black/[0.18]"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] tracking-[0.15em] uppercase text-[#6E6E73] font-medium mb-2">Property Address</label>
                  <Input
                    required
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    placeholder="100 Business Park Dr, Irvine, CA 92618"
                    className="h-12 bg-white border-black/[0.06] rounded-xl focus:border-[#00875A]/40 focus:ring-[#00875A]/10 text-sm text-[#1D1D1F] placeholder:text-black/[0.18]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] tracking-[0.15em] uppercase text-[#6E6E73] font-medium mb-2">Project Scope</label>
                  <Textarea
                    required
                    value={formData.scope}
                    onChange={(e) => setFormData({ ...formData, scope: e.target.value })}
                    placeholder="Describe your property, current challenges, and what you envision..."
                    className="min-h-[90px] bg-white border-black/[0.06] rounded-xl focus:border-[#00875A]/40 focus:ring-[#00875A]/10 text-sm text-[#1D1D1F] placeholder:text-black/[0.18] resize-none"
                  />
                </div>

                {/* File Drop Zone */}
                <div>
                  <label className="block text-[10px] tracking-[0.15em] uppercase text-[#6E6E73] font-medium mb-2">Attach Documents</label>
                  <div
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                    className={`drop-zone-light rounded-xl p-6 cursor-pointer flex flex-col items-center justify-center gap-2 ${
                      isDragging ? 'active' : ''
                    }`}
                  >
                    <Upload className="w-5 h-5 text-[#6E6E73]" />
                    <span className="text-[12px] text-[#6E6E73]">
                      {attachedFile ? attachedFile.name : 'Drag & drop site plans or RFPs — or click to browse'}
                    </span>
                    <span className="text-[10px] text-[#6E6E73]/50 mt-1">PDF, DOC, JPG up to 10MB</span>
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
                  className="w-full bg-[#00875A] hover:bg-[#00734D] text-white text-sm font-semibold tracking-[0.08em] uppercase rounded-xl h-14 shadow-sm hover:shadow-md transition-all duration-300 group"
                >
                  {isSubmitting ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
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

            <p className="mt-6 text-[9px] text-[#6E6E73]/50 leading-relaxed">
              By submitting, you agree to receive text messages from ROOTS LANDCARE at the number provided for project estimates, scheduling, and follow-ups. Consent is not a condition of purchase. Msg &amp; data rates may apply. Reply STOP to cancel.
            </p>
          </motion.div>
        </div>
      </div>
    </AnimatedSection>
  )
}

/* ══════════════════════════════════════════════
   ROOTS ASSET AI — LIGHT-MODE FLOATING ASSISTANT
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
      {/* Floating Side Tab Launcher — Clean White */}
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
            <div className="bg-white border border-[#00875A]/20 border-r-0 rounded-l-xl px-3 py-4 flex flex-col items-center gap-2 shadow-md group-hover:border-[#00875A]/40 transition-all duration-300">
              <div className="relative">
                <Bot className="w-5 h-5 text-[#00875A]" />
              </div>
              <span className="text-[7px] tracking-[0.15em] uppercase text-[#6E6E73] font-medium [writing-mode:vertical-lr] rotate-180">
                Ask Roots Asset AI
              </span>
            </div>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Panel — Light Glassmorphic */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: 40, scale: 0.97 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 40, scale: 0.97 }}
            transition={{ duration: 0.35, ease: [0.25, 0.4, 0.25, 1] }}
            className="fixed right-5 bottom-5 z-50 w-[380px] max-w-[calc(100vw-40px)] h-[560px] max-h-[calc(100vh-100px)] glass-chat-light rounded-2xl overflow-hidden flex flex-col"
          >
            {/* Chat Header */}
            <div className="shrink-0 px-5 py-4 border-b border-black/[0.04] flex items-center justify-between bg-white/80">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-8 h-8 rounded-lg bg-[#00875A]/[0.06] flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-[#00875A]" />
                  </div>
                  <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#00875A] border-2 border-white" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#1D1D1F]">Roots Asset AI</p>
                  <p className="text-[9px] tracking-[0.1em] uppercase text-[#00875A]/60 font-medium">Online</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="w-7 h-7 rounded-lg flex items-center justify-center text-[#6E6E73] hover:text-[#1D1D1F] hover:bg-black/[0.04] transition-all"
              >
                <XCircle className="w-4 h-4" />
              </button>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4 bg-[#FAFAFA]" style={{ scrollbarWidth: 'thin', scrollbarColor: '#C7C7CC transparent' }}>
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                    msg.role === 'user'
                      ? 'chat-bubble-user-light rounded-br-md'
                      : 'chat-bubble-ai-light rounded-bl-md'
                  }`}>
                    <p className="text-[13px] leading-relaxed text-[#1D1D1F]/80">{msg.text}</p>
                  </div>
                </div>
              ))}

              {/* Typing indicator */}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="chat-bubble-ai-light rounded-2xl rounded-bl-md px-4 py-3 flex items-center gap-1.5">
                    <div className="typing-dot w-1.5 h-1.5 rounded-full bg-[#00875A]/50" />
                    <div className="typing-dot w-1.5 h-1.5 rounded-full bg-[#00875A]/50" />
                    <div className="typing-dot w-1.5 h-1.5 rounded-full bg-[#00875A]/50" />
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Quick Actions */}
            <div className="shrink-0 px-5 py-2 border-t border-black/[0.03] bg-white">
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
                    className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F5F5F7] border border-black/[0.04] text-[10px] tracking-[0.1em] uppercase text-[#6E6E73] hover:text-[#00875A] hover:border-[#00875A]/15 transition-all duration-200"
                  >
                    <action.icon className="w-3 h-3" />
                    {action.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Chat Input */}
            <div className="shrink-0 px-4 py-3 border-t border-black/[0.04] bg-white">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask about our services..."
                  className="flex-1 h-10 bg-[#F5F5F7] border border-black/[0.04] rounded-xl px-4 text-sm text-[#1D1D1F] placeholder:text-[#6E6E73]/40 focus:outline-none focus:border-[#00875A]/25 transition-colors"
                />
                <button
                  onClick={handleSend}
                  disabled={!inputValue.trim()}
                  className="w-10 h-10 rounded-xl bg-[#00875A]/[0.06] flex items-center justify-center text-[#00875A] hover:bg-[#00875A]/10 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
              {/* Internal Footer */}
              <p className="text-center mt-2 text-[7px] tracking-[0.1em] uppercase text-[#6E6E73]/30 font-medium">
                Powered by NXLBYLDR AI | managed by VSUALdigitalmedia.com
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

/* ══════════════════════════════════════════════
   SECTION 5: CRISP MONOLITHIC FOOTER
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
    <footer className="bg-white border-t border-black/[0.04]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="py-16 lg:py-20 flex flex-col lg:flex-row items-start justify-between gap-12 lg:gap-16">
          {/* Left Anchor */}
          <div className="space-y-5 max-w-xs">
            <div className="flex items-center gap-2">
              <TreePine className="w-5 h-5 text-[#00875A]" />
              <span className="text-[15px] font-bold tracking-[0.18em] text-[#1D1D1F]">
                ROOTS<span className="text-[#00875A]">.</span>LANDCARE
              </span>
            </div>
            <div className="space-y-2.5">
              <p className="text-sm text-[#6E6E73]">
                <span className="text-[#1D1D1F] font-medium">Andres</span>
              </p>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#6E6E73]" />
                <a href="tel:7147239477" className="text-sm text-[#6E6E73] hover:text-[#00875A] transition-colors">(714) 723-9477</a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#6E6E73]" />
                <a href="mailto:info@rootslandcare.com" className="text-sm text-[#6E6E73] hover:text-[#00875A] transition-colors">info@rootslandcare.com</a>
              </div>
              <div className="flex items-center gap-2 pt-1">
                <Shield className="w-3 h-3 text-[#6E6E73]/50" />
                <span className="text-[9px] tracking-[0.15em] uppercase text-[#6E6E73]/50 font-medium">CA LIC. #984427</span>
              </div>
            </div>
          </div>

          {/* Center */}
          <div className="flex flex-col sm:flex-row gap-10 sm:gap-16">
            <div className="space-y-4">
              <span className="text-[10px] tracking-[0.2em] uppercase text-[#6E6E73] font-semibold">Services</span>
              <div className="space-y-3">
                <button onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })} className="block text-sm text-[#6E6E73]/60 hover:text-[#1D1D1F] transition-colors">Maintenance</button>
                <button onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })} className="block text-sm text-[#6E6E73]/60 hover:text-[#1D1D1F] transition-colors">Day Porting</button>
                <button onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })} className="block text-sm text-[#6E6E73]/60 hover:text-[#1D1D1F] transition-colors">Construction</button>
              </div>
            </div>
            <div className="space-y-4">
              <span className="text-[10px] tracking-[0.2em] uppercase text-[#6E6E73] font-semibold">Company</span>
              <div className="space-y-3">
                <button onClick={() => document.getElementById('performance')?.scrollIntoView({ behavior: 'smooth' })} className="block text-sm text-[#6E6E73]/60 hover:text-[#1D1D1F] transition-colors">Performance</button>
                <button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })} className="block text-sm text-[#6E6E73]/60 hover:text-[#1D1D1F] transition-colors">Contact</button>
                <a href="#" className="block text-sm text-[#6E6E73]/60 hover:text-[#1D1D1F] transition-colors">Compliance</a>
              </div>
            </div>
            <div className="space-y-4">
              <span className="text-[10px] tracking-[0.2em] uppercase text-[#6E6E73] font-semibold">Legal</span>
              <div className="space-y-3">
                <a href="#" className="block text-sm text-[#6E6E73]/60 hover:text-[#1D1D1F] transition-colors">Privacy Policy</a>
              </div>
            </div>
          </div>

          {/* Right — Newsletter */}
          <div className="space-y-4 max-w-xs w-full lg:w-auto">
            <span className="text-[10px] tracking-[0.2em] uppercase text-[#6E6E73] font-semibold">Seasonal Intel</span>
            <p className="text-sm text-[#6E6E73]/60 leading-relaxed">
              Subscribe for Seasonal Asset Management Intel.
            </p>
            {subscribed ? (
              <div className="flex items-center gap-2 text-[#00875A] text-sm">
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
                  className="h-10 bg-[#F5F5F7] border-black/[0.04] rounded-lg text-xs text-[#1D1D1F] placeholder:text-black/[0.15] focus:border-[#00875A]/30 focus:ring-[#00875A]/10"
                />
                <Button
                  type="submit"
                  className="shrink-0 bg-[#00875A] hover:bg-[#00734D] text-white text-[10px] tracking-[0.1em] uppercase rounded-lg h-10 px-4 shadow-sm transition-all"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </Button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Bar — Crisp Monolithic */}
        <div className="border-t border-black/[0.04] py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[9px] tracking-[0.1em] text-[#6E6E73]/40">
            © 2026 Roots Landcare. All rights reserved. | CA LIC. #984427 | Powered by NXLBYLDR CRM | managed by VSUALdigitalmedia.com
          </p>
          <p className="text-[9px] tracking-[0.1em] text-[#6E6E73]/25 italic">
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
    <div className="min-h-screen flex flex-col bg-white">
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
