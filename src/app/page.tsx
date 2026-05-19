'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { Phone, ChevronRight, TreePine, Droplets, Leaf, Shield, ArrowRight, CheckCircle2, Sparkles, MapPin, Users, TrendingUp, Menu, X, Send } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { useToast } from '@/hooks/use-toast'

/* ─── Animation Variants ─── */
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: i * 0.15, ease: [0.25, 0.4, 0.25, 1] },
  }),
}

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 1, ease: 'easeOut' } },
}

const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: (i: number = 0) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.25, 0.4, 0.25, 1] },
  }),
}

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
}

/* ─── Section Wrapper with InView ─── */
function AnimatedSection({ children, className = '', id = '' }: { children: React.ReactNode; className?: string; id?: string }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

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

/* ─── Counter Animation ─── */
function CounterNumber({ target, suffix = '', prefix = '' }: { target: number; suffix?: string; prefix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (!isInView) return
    let start = 0
    const duration = 2000
    const increment = target / (duration / 16)
    const timer = setInterval(() => {
      start += increment
      if (start >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)
    return () => clearInterval(timer)
  }, [isInView, target])

  return <span ref={ref}>{prefix}{count}{suffix}</span>
}

/* ─── Navigation ─── */
function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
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
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'glass-nav shadow-[0_1px_0_rgba(0,0,0,0.06)]'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <TreePine className="w-6 h-6 text-[#22C55E]" />
                <span className="text-lg font-bold tracking-[0.15em] text-[#111]">
                  ROOTS<span className="text-[#22C55E]">.</span>LANDCARE
                </span>
              </div>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              <button onClick={() => scrollToSection('pillars')} className="text-xs tracking-[0.2em] uppercase text-[#555] hover:text-[#22C55E] transition-colors duration-300">
                Services
              </button>
              <button onClick={() => scrollToSection('metrics')} className="text-xs tracking-[0.2em] uppercase text-[#555] hover:text-[#22C55E] transition-colors duration-300">
                Excellence
              </button>
              <button onClick={() => scrollToSection('contact')} className="text-xs tracking-[0.2em] uppercase text-[#555] hover:text-[#22C55E] transition-colors duration-300">
                Contact
              </button>
              <Button
                onClick={() => scrollToSection('contact')}
                className="bg-[#22C55E] hover:bg-[#16A34A] text-white text-xs tracking-[0.15em] uppercase rounded-full px-6 h-10 shadow-[0_0_20px_rgba(34,197,94,0.25)] hover:shadow-[0_0_30px_rgba(34,197,94,0.35)] transition-all duration-300"
              >
                Schedule a Consult
              </Button>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 text-[#333]"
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
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white/95 backdrop-blur-xl pt-24 px-8 md:hidden"
          >
            <div className="flex flex-col gap-6">
              <button onClick={() => scrollToSection('pillars')} className="text-left text-2xl font-light tracking-wide text-[#333]">Services</button>
              <button onClick={() => scrollToSection('metrics')} className="text-left text-2xl font-light tracking-wide text-[#333]">Excellence</button>
              <button onClick={() => scrollToSection('contact')} className="text-left text-2xl font-light tracking-wide text-[#333]">Contact</button>
              <div className="gold-line w-16 my-4" />
              <Button
                onClick={() => scrollToSection('contact')}
                className="bg-[#22C55E] hover:bg-[#16A34A] text-white text-sm tracking-[0.15em] uppercase rounded-full px-8 h-12 w-full"
              >
                Schedule a Consult
              </Button>
              <div className="flex items-center gap-2 mt-4 text-[#888] text-sm">
                <Phone className="w-4 h-4" />
                <span>714-723-9477</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

/* ─── Section 1: Cinematic Hero ─── */
function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#000]">
      {/* Background Image */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 hero-image"
          style={{ backgroundImage: 'url(/hero-landscape.png)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
      </div>

      {/* Subtle grid overlay */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: 'linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)',
        backgroundSize: '60px 60px',
      }} />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full pt-20">
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex items-center gap-3 mb-8"
          >
            <div className="w-8 h-[1px] bg-[#22C55E]" />
            <span className="text-[10px] tracking-[0.35em] uppercase text-[#22C55E] font-medium">
              Southern California&apos;s Premier Landcare
            </span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.25, 0.4, 0.25, 1] }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-[0.95] tracking-tight"
          >
            Engineering
            <br />
            <span className="text-gradient-green">Living Art.</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-8 text-base sm:text-lg text-white/60 max-w-lg leading-relaxed font-light"
          >
            Transforming Southern California landscapes into appreciating assets through precision maintenance, sustainable practices, and relentless execution.
          </motion.p>

          {/* CTA Group */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.0 }}
            className="mt-10 flex flex-col sm:flex-row items-start gap-4"
          >
            <Button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-[#22C55E] hover:bg-[#16A34A] text-white text-sm tracking-[0.12em] uppercase rounded-full px-8 h-14 shadow-[0_0_40px_rgba(34,197,94,0.3)] hover:shadow-[0_0_60px_rgba(34,197,94,0.4)] transition-all duration-500 group"
            >
              Schedule a Consult
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              variant="outline"
              className="border-white/20 text-white/80 hover:bg-white/10 hover:text-white text-sm tracking-[0.12em] uppercase rounded-full px-6 h-14 backdrop-blur-sm"
              onClick={() => document.getElementById('pillars')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Explore Services
            </Button>
          </motion.div>

          {/* Trust Badge */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.4 }}
            className="mt-10 flex items-center gap-4"
          >
            <div className="float-badge flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/10 rounded-full px-4 py-2">
              <Shield className="w-3.5 h-3.5 text-[#D4A843]" />
              <span className="text-[10px] tracking-[0.2em] uppercase text-white/70 font-medium">
                CA LIC # 984427
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-[#22C55E] animate-pulse" />
              <span className="text-[10px] tracking-[0.15em] uppercase text-white/40">Serving SoCal</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[9px] tracking-[0.3em] uppercase text-white/30">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-[1px] h-8 bg-gradient-to-b from-white/30 to-transparent"
        />
      </motion.div>
    </section>
  )
}

/* ─── Section 2: Core Pillars ─── */
const pillars = [
  {
    icon: Leaf,
    title: 'Landscape Architecture & Cultivation',
    subtitle: 'Precision Structural Maintenance',
    description: 'Meticulous seasonal programs that elevate every blade, hedge, and hardscape into a cohesive living composition.',
    image: '/pillar-landscape.png',
    accent: '#22C55E',
  },
  {
    icon: Sparkles,
    title: 'Plant Health & Bio-Management',
    subtitle: 'Soil-to-Canopy Wellness Systems',
    description: 'Integrated pest management and biological soil programs that build resilience from the root zone upward.',
    image: '/pillar-plant-health.png',
    accent: '#D4A843',
  },
  {
    icon: Droplets,
    title: 'Smart Water Engineering',
    subtitle: 'Sustainable Irrigation & Lower Footprints',
    description: 'Sensor-driven irrigation design and water audits that cut utility costs while preserving lush vitality.',
    image: '/pillar-water.png',
    accent: '#22C55E',
  },
  {
    icon: TreePine,
    title: 'Arboriculture Logistics',
    subtitle: 'Specialized Tree Care & Hazard Mitigation',
    description: 'Certified arborist assessments, structural pruning, and proactive hazard mitigation for total canopy stewardship.',
    image: '/pillar-arboriculture.png',
    accent: '#D4A843',
  },
]

function PillarsSection() {
  return (
    <AnimatedSection id="pillars" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-20">
          <motion.div variants={fadeUp} className="flex items-center gap-3 mb-6">
            <div className="w-8 h-[1px] bg-[#D4A843]" />
            <span className="text-[10px] tracking-[0.35em] uppercase text-[#D4A843] font-medium">
              Core Pillars
            </span>
          </motion.div>
          <motion.h2 variants={fadeUp} custom={1} className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#111] leading-[1.05] tracking-tight">
            Four disciplines.
            <br />
            <span className="text-[#999]">One standard.</span>
          </motion.h2>
          <motion.p variants={fadeUp} custom={2} className="mt-6 text-[#777] text-base leading-relaxed max-w-md">
            Every service we deliver is engineered to shift your landscape from a cost-center to an appreciating asset.
          </motion.p>
        </div>

        {/* Pillar Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              variants={scaleIn}
              custom={i}
              className="pillar-card group relative bg-white border border-[#eee] rounded-2xl overflow-hidden"
            >
              {/* Image */}
              <div className="relative h-56 sm:h-64 overflow-hidden">
                <img
                  src={pillar.image}
                  alt={pillar.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
                {/* Floating Icon */}
                <div
                  className="absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: `${pillar.accent}15` }}
                >
                  <pillar.icon className="w-5 h-5" style={{ color: pillar.accent }} />
                </div>
              </div>

              {/* Content */}
              <div className="p-6 lg:p-8">
                <span className="text-[10px] tracking-[0.25em] uppercase font-medium" style={{ color: pillar.accent }}>
                  {pillar.subtitle}
                </span>
                <h3 className="mt-2 text-xl font-semibold text-[#111] leading-snug">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm text-[#888] leading-relaxed">
                  {pillar.description}
                </p>
                <div className="mt-5 flex items-center gap-2 text-xs tracking-[0.15em] uppercase font-medium group-hover:gap-3 transition-all duration-300" style={{ color: pillar.accent }}>
                  <span>Learn More</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  )
}

/* ─── Section 3: Transformation Metrics ─── */
const metrics = [
  {
    icon: Users,
    label: 'People First',
    title: 'Trust-Driven Property Partnerships',
    description: 'Every relationship begins with radical transparency. We treat your property as our own—because your landscape is our reputation.',
    stat: { value: 98, suffix: '%', label: 'Client Retention' },
    accent: '#22C55E',
  },
  {
    icon: Leaf,
    label: 'Environmental Performance',
    title: 'Biodiversity Meets Luxury Design',
    description: 'Sustainable isn\'t a buzzword—it\'s our operating system. Native plant integration, water conservation, and carbon-positive practices built into every plan.',
    stat: { value: 40, suffix: '%', label: 'Water Savings Avg' },
    accent: '#D4A843',
  },
  {
    icon: TrendingUp,
    label: 'Continuous Improvement',
    title: 'Kaizen-Based Execution Workflows',
    description: 'Inspired by Japanese continuous improvement philosophy, every property receives iterative refinement—no detail is too small, no season too routine.',
    stat: { value: 12, suffix: '+', label: 'Annual Property Audits' },
    accent: '#22C55E',
  },
]

function MetricsSection() {
  return (
    <AnimatedSection id="metrics" className="py-24 lg:py-32 bg-[#FAFAFA]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <motion.div variants={fadeUp} className="flex items-center justify-center gap-3 mb-6">
            <div className="w-8 h-[1px] bg-[#22C55E]" />
            <span className="text-[10px] tracking-[0.35em] uppercase text-[#22C55E] font-medium">
              Commitment to Excellence
            </span>
            <div className="w-8 h-[1px] bg-[#22C55E]" />
          </motion.div>
          <motion.h2 variants={fadeUp} custom={1} className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#111] leading-[1.05] tracking-tight">
            The Transformation
            <br />
            <span className="text-gradient-gold">Framework.</span>
          </motion.h2>
        </div>

        {/* Metrics Cards - Asymmetric Layout */}
        <div className="space-y-6 lg:space-y-0 lg:grid lg:grid-cols-3 lg:gap-8">
          {metrics.map((metric, i) => (
            <motion.div
              key={metric.label}
              variants={fadeUp}
              custom={i}
              className={`group relative bg-white rounded-2xl border border-[#eee] p-8 lg:p-10 transition-all duration-500 hover:border-transparent hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] ${
                i === 1 ? 'lg:mt-12' : ''
              }`}
            >
              {/* Top accent line */}
              <div className="absolute top-0 left-8 right-8 h-[2px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: metric.accent }} />

              {/* Icon */}
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-6" style={{ backgroundColor: `${metric.accent}10` }}>
                <metric.icon className="w-6 h-6" style={{ color: metric.accent }} />
              </div>

              {/* Label */}
              <span className="text-[10px] tracking-[0.3em] uppercase font-semibold" style={{ color: metric.accent }}>
                {metric.label}
              </span>

              {/* Title */}
              <h3 className="mt-3 text-xl font-semibold text-[#111] leading-snug">
                {metric.title}
              </h3>

              {/* Description */}
              <p className="mt-4 text-sm text-[#888] leading-relaxed">
                {metric.description}
              </p>

              {/* Stat */}
              <div className="mt-8 pt-6 border-t border-[#f0f0f0]">
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-[#111]">
                    <CounterNumber target={metric.stat.value} suffix={metric.stat.suffix} />
                  </span>
                </div>
                <span className="text-[10px] tracking-[0.2em] uppercase text-[#aaa] mt-1 block">
                  {metric.stat.label}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  )
}

/* ─── Section 4: Lead Capture Form ─── */
function ContactSection() {
  const { toast } = useToast()
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    scope: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (!res.ok) {
        const errorData = await res.json()
        throw new Error(errorData.error || 'Failed to submit')
      }

      setIsSuccess(true)
      toast({
        title: 'Submission Received',
        description: 'Our team will reach out within 24 hours.',
      })
      setFormData({ firstName: '', lastName: '', phone: '', scope: '' })
    } catch {
      toast({
        title: 'Something went wrong',
        description: 'Please try again or call us directly.',
        variant: 'destructive',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <AnimatedSection id="contact" className="py-24 lg:py-32 bg-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#22C55E]/[0.03] rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#D4A843]/[0.03] rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="max-w-2xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <motion.div variants={fadeUp} className="flex items-center justify-center gap-3 mb-6">
              <div className="w-8 h-[1px] bg-[#22C55E]" />
              <span className="text-[10px] tracking-[0.35em] uppercase text-[#22C55E] font-medium">
                Get Started
              </span>
              <div className="w-8 h-[1px] bg-[#22C55E]" />
            </motion.div>
            <motion.h2 variants={fadeUp} custom={1} className="text-4xl sm:text-5xl font-bold text-[#111] leading-[1.05] tracking-tight">
              Initiate Property
              <br />
              <span className="text-gradient-green">Transformation.</span>
            </motion.h2>
            <motion.p variants={fadeUp} custom={2} className="mt-4 text-sm text-[#999]">
              Zero friction. Zero obligation. Just a conversation about what&apos;s possible.
            </motion.p>
          </div>

          {/* Form Card */}
          <motion.div variants={scaleIn} custom={2} className="bg-white border border-[#eee] rounded-2xl p-8 lg:p-10 shadow-[0_4px_40px_-10px_rgba(0,0,0,0.06)]">
            {isSuccess ? (
              <div className="text-center py-8">
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 200 }}>
                  <CheckCircle2 className="w-16 h-16 text-[#22C55E] mx-auto mb-4" />
                </motion.div>
                <h3 className="text-2xl font-semibold text-[#111]">Thank You.</h3>
                <p className="mt-2 text-sm text-[#888]">Andres will reach out within 24 hours to discuss your property.</p>
                <Button
                  onClick={() => setIsSuccess(false)}
                  variant="outline"
                  className="mt-6 rounded-full text-xs tracking-[0.12em] uppercase"
                >
                  Submit Another
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[10px] tracking-[0.2em] uppercase text-[#aaa] font-medium mb-2">First Name</label>
                    <Input
                      required
                      value={formData.firstName}
                      onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                      placeholder="John"
                      className="h-12 bg-[#FAFAFA] border-[#eee] rounded-xl focus:border-[#22C55E] focus:ring-[#22C55E]/20 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] tracking-[0.2em] uppercase text-[#aaa] font-medium mb-2">Last Name</label>
                    <Input
                      required
                      value={formData.lastName}
                      onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                      placeholder="Smith"
                      className="h-12 bg-[#FAFAFA] border-[#eee] rounded-xl focus:border-[#22C55E] focus:ring-[#22C55E]/20 text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] tracking-[0.2em] uppercase text-[#aaa] font-medium mb-2">Direct Phone</label>
                  <Input
                    required
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="(714) 555-0199"
                    className="h-12 bg-[#FAFAFA] border-[#eee] rounded-xl focus:border-[#22C55E] focus:ring-[#22C55E]/20 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-[10px] tracking-[0.2em] uppercase text-[#aaa] font-medium mb-2">Project Scope</label>
                  <Textarea
                    required
                    value={formData.scope}
                    onChange={(e) => setFormData({ ...formData, scope: e.target.value })}
                    placeholder="Tell us about your property and what you envision..."
                    className="min-h-[100px] bg-[#FAFAFA] border-[#eee] rounded-xl focus:border-[#22C55E] focus:ring-[#22C55E]/20 text-sm resize-none"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#22C55E] hover:bg-[#16A34A] text-white text-sm tracking-[0.12em] uppercase rounded-xl h-14 shadow-[0_0_30px_rgba(34,197,94,0.2)] hover:shadow-[0_0_40px_rgba(34,197,94,0.3)] transition-all duration-300 group"
                >
                  {isSubmitting ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Submitting...</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <Send className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      <span>Initiate Transformation</span>
                    </div>
                  )}
                </Button>
              </form>
            )}

            {/* Legal Footer */}
            <p className="mt-6 text-[10px] text-[#bbb] leading-relaxed">
              By submitting, you agree to receive text messages from ROOTS LANDCARE at the number provided for project scheduling and follow-ups. Consent is not a condition of purchase. Msg &amp; data rates may apply. Reply STOP to cancel.
            </p>
          </motion.div>
        </div>
      </div>
    </AnimatedSection>
  )
}

/* ─── Section 5: Monolithic Footer ─── */
function Footer() {
  return (
    <footer className="bg-[#0B0B0B] text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Top divider */}
        <div className="gold-line w-full opacity-30" />

        <div className="py-16 lg:py-20 flex flex-col lg:flex-row items-start justify-between gap-12">
          {/* Left Column */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <TreePine className="w-5 h-5 text-[#22C55E]" />
              <span className="text-base font-bold tracking-[0.15em]">
                ROOTS<span className="text-[#22C55E]">.</span>LANDCARE
              </span>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-white/50">
                <span className="text-white/80 font-medium">Andres</span> &nbsp;|&nbsp; 714-723-9477
              </p>
              <div className="flex items-center gap-2">
                <Shield className="w-3 h-3 text-[#D4A843]" />
                <p className="text-[10px] tracking-[0.2em] uppercase text-white/30 font-medium">
                  CA LIC # 984427
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-[10px] tracking-[0.15em] uppercase text-white/20">
              <MapPin className="w-3 h-3" />
              <span>Southern California</span>
            </div>
          </div>

          {/* Right Column */}
          <div className="flex flex-col sm:flex-row gap-8 sm:gap-16">
            <div className="space-y-4">
              <span className="text-[10px] tracking-[0.25em] uppercase text-white/30 font-medium">Navigate</span>
              <div className="space-y-3">
                <button onClick={() => document.getElementById('pillars')?.scrollIntoView({ behavior: 'smooth' })} className="block text-sm text-white/50 hover:text-[#22C55E] transition-colors">Services</button>
                <button onClick={() => document.getElementById('metrics')?.scrollIntoView({ behavior: 'smooth' })} className="block text-sm text-white/50 hover:text-[#22C55E] transition-colors">Excellence</button>
                <button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })} className="block text-sm text-white/50 hover:text-[#22C55E] transition-colors">Contact</button>
              </div>
            </div>
            <div className="space-y-4">
              <span className="text-[10px] tracking-[0.25em] uppercase text-white/30 font-medium">Legal</span>
              <div className="space-y-3">
                <a href="#" className="block text-sm text-white/50 hover:text-[#22C55E] transition-colors">Privacy Policy</a>
                <a href="#" className="block text-sm text-white/50 hover:text-[#22C55E] transition-colors">Terms of Service</a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[10px] tracking-[0.15em] uppercase text-white/20">
            &copy; {new Date().getFullYear()} ROOTS LANDCARE. All rights reserved.
          </p>
          <p className="text-[10px] tracking-[0.1em] text-white/15">
            Shifting landscapes from cost-center to appreciating asset.
          </p>
        </div>
      </div>
    </footer>
  )
}

/* ─── Main Page ─── */
export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navigation />
      <main className="flex-1">
        <HeroSection />
        <PillarsSection />
        <MetricsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}
