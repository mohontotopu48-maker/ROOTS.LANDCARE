'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import {
  Phone, ChevronRight, ChevronDown, Leaf, Shield, ArrowRight,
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
   CUSTOM ROOTS SVG LOGO
   ══════════════════════════════════════════════ */
function RootsLogo({ className = 'h-9 w-auto' }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1008 1043"
      className={className}
      aria-hidden="true"
    >
      <path fill="currentColor" d="M338.18,326.23c-27.91-11.43-53.96-5.28-82.21.51-3.72.76-7.26-1.59-8.29-4.89-.86-2.77.98-6.52,4.34-7.96,20.36-8.73,41.61-13.71,64-13.9,27.75-.23,45.4,12.14,71.01,15.71,37.58,5.25,73.12-9.13,82.12-48.44,2.91-13.48,4.25-26.28,4.21-40.41l-.46-143.14c-168.11,12.81-311.44,121.17-374.23,277.54,23.58,4.84,43.42-3.09,66.33-3.35,32.22-.36,55.48,20.56,88.26,24.66,17.7,2.22,34.85,2.65,52.75,2.87,28.06.35,54.27-6.49,78.97-19.33,11.11-5.78,21.73-11.36,31.09-20.02-18.97-.63-36.41-2.88-53.31-9.8l-24.57-10.06ZM711.41,323.43l34.68-.98c18.27-.52,35.53-4.26,52.49-10.9l25.54-9.37c17.41-6.39,35.27-7.11,54.15-4.21-66.37-112.28-178.76-189.4-306.96-210.23l-.66,101.17c-.08,11.71.49,22.45,1.47,33.89,2.35,13.8,5.81,26.97,13.46,38.78,10.13,15.64,23.82,27.53,39.61,37.29,16.13,9.96,32.67,18.15,51.36,22.27,11.25,2.48,22.74,2.63,34.86,2.29ZM920.93,393.46c-8.21-27.22-19.06-51.75-31.95-76.58-20.01-3.59-40.25-1.65-58.57,7.71l-28.3,14.46c11.55,8.3,21.53,16.06,31.42,25.4,25.44,24.02,53.22,30.59,87.4,29.01ZM912.26,584.9c2.62,1.59,4.36,4.75,4.02,8.23-.18,1.85-1.43,4.31-2.6,5.09-1.01.67-4.23,1.13-5.39.6-8.95-4.08-18.03-8.45-26.26-13.7-26.63-17-32.67-28.31-49.62-53.71-9.08-13.61-20.97-24.08-36.15-30.54l-33.34-14.2,1.87,23.38c3.09,38.62,32.72,43.64,23.49,53.77-1.51,1.66-5.57,2.52-7.84.8-15.31-11.6-29.09-26.15-33.73-45.28l-6.61-27.29c-6.5-26.85-18.93-33.06-30.8-56.43-12.65-24.9-23.89-47.01-49.04-62.6,6.77,32.46-4.66,51.73,7.28,83.34l11.12,21.02c1.46,2.76,1.07,6.66-1.13,8.09s-6.43,1.09-8.32-1c-10.58-11.65-18.27-25.22-23.46-40.22-7.84-22.65-.69-41.88-12.37-69.52-4.63-10.97-11.88-20.16-22.35-25.65l-16.36-8.57c-8.27-4.33-15.46-9.17-22.53-15.42-2.18,30.42-.62,60.08,8.94,88.74,12.87,38.6,47.21,86.73,80.09,111.1l45.38,33.63c14.85,11.01,27.58,23.17,40.26,36.67,16.56,8.43,34.74,10.36,53.19,7.56,20.79-3.15,41.19.5,59.28,10.89,2.12,1.22,2.98,4.74,2.02,6.24-1.21,1.87-3.88,2.5-6.36,2.55-37.11-14.5-49.78,1.19-84.94.95,7.36,10.51,15.39,20.09,24.53,29.1,9.09,7.22,18.11,12.95,28.21,18.99,26.14,14.35,52.96,26.07,81.44,36.72,40.4-94.41,48.64-193.9,23.07-293.46-37.58,7.14-70.46,4.07-102.69-15.17l-29.94-22.16c-26.41-19.54-49.23-17.53-80.21-11.78,9.33,13.82,16.39,26.79,22.42,41.49,8.81,21.47,17.5,40,38.92,51.13l22.3,11.59c34.26,17.81,46.63,29.38,63.94,64.09,12.75,25.58,26.47,36.49,50.29,50.93ZM159.45,444.46c-28.16,20.74-54.18,34.12-90.12,33.46-12.81,103.87,15,214.65,74.14,301.24,34.38-19.77,26.39-41.04,50.21-68.37-12.46-2.65-24.84-3.38-36.89-.02-17.09,4.76-25.11,17.22-30.57,9.49-1.07-1.52-.78-5.42,1.03-7.06,19.84-17.9,40.11-21.84,66.75-21,43.64,1.37,74.64-13.42,103.07-45.25,27.73-31.04,73.94-69.24,107.71-94.17,15.89-11.73,28.83-25.64,40.92-40.99,14.3-18.15,23.91-38.08,28.33-60.84,3.48-17.89,4.48-35.58,3.23-53.9l-2.05-30c-15.03,15.26-30.39,27.27-48.94,36.4-35.63,17.55-43.24,45.02-52.29,80.4-3.64,14.22-9.75,26.77-19.47,37.86-8.58,9.79-18.15,18.31-28.76,25.85-3.13,2.23-7.53,1.14-9.35-1.56-1.37-2.03-1.31-6.45.79-8.56l10.64-10.68c13.38-13.43,21.68-30.62,24.36-49.47l3.75-26.4c1.16-8.17,3.9-15.32,6.62-23.45-37.28,9.97-70,31.76-85.92,66.24l-17.99,38.98c-17.98,38.95-77.87,71.43-116.07,86.67-4.74,1.89-9.87-.85-11.57-4.88-1.5-3.56-.48-9.21,3.93-11.68,23.51-13.15,45.72-27.68,66.18-45.61,11.2-9.81,21.07-20.9,27.24-34.44,18.75-41.12,16.88-63.86,55.62-100.2-46.5-9-87.11-4.8-124.54,21.95ZM200.21,391.81c-10-7.58-19.96-12.33-31.43-14.76-11.03-.85-21.69-.46-32.83.25-14.3.99-27.95-.15-41.61-4.59-10.77,29.09-18.11,57.76-22.57,88.15,34.21-5.04,48.07-17.1,73.01-38.05,16.46-13.82,34.3-24.02,55.43-31.01ZM505.89,898.01c.81,19.68,8.66,55.84,16.53,74.73,95.38-4.59,185-40.21,258.32-100.91l-12.17-34.39c-7.1-20.07-19.03-36.14-34.31-50.72-32.69-31.19-47.62-62.46-48.76-107.96-1.23-48.77-15.41-89.12-57.79-118.03l-1.08,33.33c-.69,21.26,3.59,41.49,15.13,59.24l7.77,13.08c1.41,2.38.66,6.76-1.5,7.93-1.66.9-6.05.9-7.59-.87-11.55-13.28-21.41-27.63-27.45-44.36-4.56-12.63-5.78-25.77-6.56-39.16-1.17-19.87-5.1-38.43-13.87-56.28-3.39-5.66-7.03-10.9-11.3-15.91-9.18-10.75-16.76-21.42-25.05-34.18-4.23,25.32-7.64,49.8-9.39,75.45-3.23,47.29,5.69,85.59,32.91,124.38l27.1,38.62c8.65,12.33,14.29,25.29,20.19,39.15,9.34,21.9,23.28,41.09,41.47,56.3,19.12,16,31.92,23.63,41.91,48.2,2.5,6.15,15.42,38.13,1.2,35.4-1.8-.34-4.28-2.43-4.99-4.67-4.21-13.28-9.4-25.33-17.4-36.65-14.93-16.35-32.74-23.24-49.69-38.1,4.15,34.74-5.99,78.51-17.27,110.64-2.13,6.07-7.61,8.99-13.22,8.23-4.4-.59-11-5.51-9.44-11.25,7.47-27.57,11.36-55.31,9.79-84.23-1.85-47.11-18.64-78.83-50.56-113.75-2.22,29.68-11.59,55.4-26.82,79.72-18.34,29.3-27.58,51.27-26.11,87.03ZM228.92,855.78c-3.44,3.3-9.58,1.58-12.1-1.95-2.25-3.16-1.65-7.32,1.36-10.81,25.64-29.73,42.26-57.5,43.21-97.83.36-15.14,1.79-29.57,6.77-44.74-27.05,11.36-57.07,10.07-73.44,38.22l-9.51,17.48c-7.8,14.34-19.96,24.5-35.93,31.1,78.39,111.66,211.28,184.29,348.06,185.31-14.17-34.01-24.41-67.98-22.52-104.74-14.89,9.32-28.4,20.67-34.39,37.51l-5.03,14.14c-.92,2.58-4.16,4.2-6.71,3.77-1.74-.3-4.51-2.84-4.25-5.12,1.7-14.71,5.83-28.51,13.82-40.96,9.19-14.32,34.35-30.78,44.47-51.61l21.45-44.18c17.96-36.99,13.69-78.33,1.89-116.49l-13.96-45.15c-7.25-23.45-8.2-46.87-7-72.3l-32.02,35.63c-15.53,17.29-25.78,37.93-31.57,60.44-5.45,21.18,8.3,45.74,21.17,61.8,20.27,25.3,23.54,40.93,20.56,72.73-.3,3.22-2.73,5.58-5.84,5.37-1.97-.13-4.33-2.82-4.52-5.31l-1.54-20.4c-1.41-18.7-16.97-35.2-30.25-47.88,2.82,34.18.86,59.08-19.26,86.95-15.22,21.07-29.43,40.27-32.23,66.8l-2.2,20.89c-.42,3.96-3.4,6.53-6.95,6.8-3,.22-6.99-1.62-7.43-5.41-1.48-12.68-1.42-25.12-.09-37.84,1.76-16.88,7.52-31.81,15.73-46.27l10.88-19.17c10.09-17.78,14.39-37.89,11.14-58.34l-5.18-32.66c-4.01-25.29-2.18-49.53,4.51-75.31-7.79,4.96-14.78,10.16-21.76,16.02l-40.17,33.71c-18.11,15.2-30.75,35.83-35.93,58.85-2.13,9.45-2.92,18.61-3.99,28.16-4.88,43.5-28.62,73.43-59.24,102.79ZM786.11,833.39l6.95,28.07c43.49-39.07,78.2-85,103.21-137.04-30.6-7.71-59.05-17.28-87.31-29.39-24.66-10.57-45.08-26.21-61.57-47.44-11.51-13.13-22.17-25.92-36.91-36.97,5.3,17.12,7.52,33.66,7.61,51.37l.16,31.93c4.52,67.93,50.01,67.43,67.85,139.47Z" />
      <path d="M159.45,444.46c37.43-26.75,78.04-30.95,124.54-21.95-38.75,36.34-36.88,59.08-55.62,100.2-6.18,13.54-16.04,24.63-27.24,34.44-20.46,17.92-42.67,32.46-66.18,45.61-4.41,2.47-5.44,8.12-3.93,11.68,1.7,4.03,6.84,6.77,11.57,4.88,38.2-15.25,98.1-47.72,116.07-86.67l17.99-38.98c15.91-34.49,48.64-56.28,85.92-66.24-2.72,8.13-5.46,15.28-6.62,23.45l-3.75,26.4c-2.68,18.85-10.98,36.03-24.36,49.47l-10.64,10.68c-2.1,2.11-2.16,6.53-.79,8.56,1.82,2.7,6.22,3.79,9.35,1.56,10.61-7.54,20.18-16.06,28.76-25.85,9.72-11.09,15.83-23.64,19.47-37.86,9.05-35.38,16.66-62.85,52.29-80.4,18.55-9.14,33.91-21.14,48.94-36.4l2.05,30c1.25,18.32.25,36.01-3.23,53.9-4.42,22.76-14.03,42.69-28.33,60.84-12.1,15.36-25.04,29.27-40.92,40.99-33.77,24.92-79.98,63.13-107.71,94.17-28.43,31.82-59.43,46.61-103.07,45.25-26.64-.84-46.9,3.11-66.75,21-1.81,1.64-2.11,5.53-1.03,7.06,5.46,7.74,13.48-4.73,30.57-9.49,12.06-3.36,24.43-2.63,36.89.02-23.82,27.34-15.83,48.61-50.21,68.37-59.14-86.58-86.95-197.37-74.14-301.24,35.94.66,61.97-12.72,90.12-33.46Z" />
      <path d="M228.92,855.78c30.62-29.37,54.36-59.29,59.24-102.79,1.07-9.55,1.86-18.71,3.99-28.16,5.18-23.02,17.82-43.65,35.93-58.85l40.17-33.71c6.98-5.86,13.97-11.06,21.76-16.02-6.68,25.79-8.52,50.02-4.51,75.31l5.18,32.66c3.24,20.45-1.05,40.56-11.14,58.34l-10.88,19.17c-8.21,14.46-13.96,29.39-15.73,46.27-1.33,12.71-1.39,25.16.09,37.84.44,3.8,4.43,5.64,7.43,5.41,3.55-.26,6.53-2.84,6.95-6.8l2.2-20.89c2.8-26.53,17.02-45.73,32.23-66.8,20.12-27.87,22.08-52.77,19.26-86.95,13.28,12.68,28.84,29.18,30.25,47.88l1.54,20.4c.19,2.49,2.55,5.18,4.52,5.31,3.11.21,5.54-2.15,5.84-5.37,2.98-31.8-.29-47.43-20.56-72.73-12.87-16.06-26.62-40.62-21.17-61.8,5.79-22.51,16.04-43.15,31.57-60.44l32.02-35.63c-1.2,25.43-.25,48.86,7,72.3l13.96,45.15c11.8,38.15,16.07,79.5-1.89,116.49l-21.45,44.18c-10.12,20.83-35.27,37.29-44.47,51.61-7.99,12.45-12.12,26.26-13.82,40.96-.26,2.28,2.51,4.82,4.25,5.12,2.55.43,5.79-1.18,6.71-3.77l5.03-14.14c5.99-16.84,19.5-28.19,34.39-37.51-1.89,36.75,8.35,70.72,22.52,104.74-136.78-1.01-269.67-73.65-348.06-185.31,15.97-6.6,28.13-16.76,35.93-31.1l9.51-17.48c16.37-28.15,46.39-26.86,73.44-38.22-4.98,15.16-6.41,29.59-6.77,44.74-.96,40.33-17.57,68.1-43.21,97.83-3,3.48-3.61,7.64-1.36,10.81,2.52,3.53,8.66,5.24,12.1,1.95Z" />
      <path d="M338.18,326.23l24.57,10.06c16.9,6.92,34.34,9.17,53.31,9.8-9.36,8.65-19.98,14.24-31.09,20.02-24.7,12.84-50.91,19.69-78.97,19.33-17.9-.23-35.05-.65-52.75-2.87-32.78-4.11-56.03-25.03-88.26-24.66-22.9.26-42.75,8.19-66.33,3.35C161.46,204.89,304.78,96.52,472.9,83.72l.46,143.14c.05,14.13-1.3,26.93-4.21,40.41-9,39.31-44.54,53.69-82.12,48.44-25.61-3.58-43.26-15.95-71.01-15.71-22.39.19-43.63,5.17-64,13.9-3.36,1.44-5.2,5.19-4.34,7.96,1.03,3.3,4.57,5.65,8.29,4.89,28.25-5.79,54.3-11.94,82.21-.51Z" />
      <path d="M912.26,584.9c-23.81-14.45-37.53-25.36-50.29-50.93-17.31-34.71-29.68-46.28-63.94-64.09l-22.3-11.59c-21.42-11.14-30.11-29.66-38.92-51.13-6.03-14.69-13.09-27.67-22.42-41.49,30.98-5.75,53.8-7.76,80.21,11.78l29.94,22.16c32.23,19.24,65.11,22.31,102.69,15.17,25.56,99.55,17.32,199.05-23.07,293.46-28.49-10.65-55.31-22.37-81.44-36.72-10.1-6.04-19.12-11.78-28.21-18.99-9.14-9-17.17-18.59-24.53-29.1,35.17.24,47.83-15.45,84.94-.95,2.48-.05,5.16-.68,6.36-2.55.97-1.5.11-5.02-2.02-6.24-18.09-10.38-38.5-14.04-59.28-10.89-18.45,2.8-36.63.87-53.19-7.56-12.68-13.5-25.41-25.66-40.26-36.67l-45.38-33.63c-32.88-24.37-67.22-72.49-80.09-111.1-9.56-28.66-11.12-58.32-8.94-88.74,7.07,6.25,14.26,11.09,22.53,15.42l16.36,8.57c10.47,5.48,17.72,14.68,22.35,25.65,11.68,27.64,4.53,46.87,12.37,69.52,5.19,15,12.89,28.57,23.46,40.22,1.89,2.09,6.14,2.42,8.32,1s2.59-5.33,1.13-8.09l-11.12-21.02c-11.95-31.61-.51-50.88-7.28-83.34,25.15,15.59,36.38,37.7,49.04,62.6,11.87,23.37,24.3,29.58,30.8,56.43l6.61,27.29c4.63,19.13,18.42,33.67,33.73,45.28,2.27,1.72,6.33.86,7.84-.8,9.23-10.13-20.4-15.15-23.49-53.77l-1.87-23.38,33.34,14.2c15.19,6.47,27.07,16.94,36.15,30.54,16.95,25.4,22.99,36.71,49.62,53.71,8.23,5.25,17.31,9.62,26.26,13.7,1.16.53,4.38.07,5.39-.6,1.17-.79,2.43-3.24,2.6-5.09.34-3.48-1.4-6.64-4.02-8.23Z" />
      <path d="M505.89,898.01c-1.48-35.76,7.76-57.73,26.11-87.03,15.23-24.32,24.6-50.04,26.82-79.72,31.92,34.93,48.71,66.65,50.56,113.75,1.57,28.92-2.32,56.66-9.79,84.23-1.56,5.75,5.04,10.66,9.44,11.25,5.61.75,11.08-2.16,13.22-8.23,11.28-32.13,21.42-75.9,17.27-110.64,16.95,14.87,34.76,21.75,49.69,38.1,7.99,11.32,13.18,23.37,17.4,36.65.71,2.25,3.2,4.33,4.99,4.67,14.22,2.72,1.3-29.25-1.2-35.4-9.99-24.57-22.79-32.2-41.91-48.2-18.18-15.21-32.13-34.4-41.47-56.3-5.91-13.86-11.54-26.82-20.19-39.15l-27.1-38.62c-27.22-38.79-36.15-77.09-32.91-124.38,1.75-25.64,5.16-50.12,9.39-75.45,8.3,12.77,15.87,23.44,25.05,34.18,4.28,5.01,7.92,10.24,11.3,15.91,8.78,17.85,12.7,36.41,13.87,56.28.79,13.39,2.01,26.53,6.56,39.16,6.03,16.73,15.9,31.09,27.45,44.36,1.54,1.77,5.93,1.77,7.59.87,2.16-1.17,2.91-5.55,1.5-7.93l-7.77-13.08c-11.54-17.75-15.82-37.98-15.13-59.24l1.08-33.33c42.38,28.91,56.56,69.26,57.79,118.03,1.14,45.49,16.07,76.77,48.76,107.96,15.28,14.58,27.21,30.65,34.31,50.72l12.17,34.39c-73.32,60.69-162.94,96.32-258.32,100.91-7.87-18.89-15.72-55.05-16.53-74.73Z" />
      <path d="M711.41,323.43c-12.11.34-23.61.19-34.86-2.29-18.7-4.12-35.24-12.31-51.36-22.27-15.8-9.76-29.48-21.65-39.61-37.29-7.65-11.81-11.1-24.99-13.46-38.78-.98-11.44-1.55-22.19-1.47-33.89l.66-101.17c128.2,20.83,240.58,97.95,306.96,210.23-18.88-2.91-36.74-2.18-54.15,4.21l-25.54,9.37c-16.96,6.65-34.21,10.39-52.49,10.9l-34.68.98Z" />
      <path d="M786.11,833.39c-17.84-72.04-63.33-71.55-67.85-139.47l-.16-31.93c-.09-17.7-2.31-34.25-7.61-51.37,14.74,11.04,25.4,23.84,36.91,36.97,16.48,21.23,36.91,36.87,61.57,47.44,28.26,12.11,56.71,21.69,87.31,29.39-25.02,52.03-59.72,97.97-103.21,137.04l-6.95-28.07Z" />
      <path d="M200.21,391.81c-21.13,6.99-38.97,17.18-55.43,31.01-24.94,20.94-38.8,33-73.01,38.05,4.46-30.39,11.79-59.06,22.57-88.15,13.66,4.44,27.31,5.58,41.61,4.59,11.14-.71,21.81-1.1,32.83-.25,11.47,2.43,21.43,7.18,31.43,14.76Z" />
      <path d="M920.93,393.46c-34.18,1.58-61.96-4.99-87.4-29.01-9.89-9.34-19.87-17.1-31.42-25.4l28.3-14.46c18.32-9.36,38.56-11.31,58.57-7.71,12.9,24.83,23.74,49.36,31.95,76.58Z" />
    </svg>
  )
}

/* ══════════════════════════════════════════════
   NAVIGATION — Premium sticky header with mega menu
   ══════════════════════════════════════════════ */
const serviceCategories = [
  {
    key: 'maintenance',
    label: 'Maintenance',
    image: '/service-maintenance.png',
    items: [
      { label: 'Lawn & Turf Care', href: '/services/maintenance#lawn-turf' },
      { label: 'Mulching Services', href: '/services/maintenance#mulching' },
      { label: 'Field Rotation Mapping', href: '/services/maintenance#field-rotation' },
      { label: 'Groundcover Precision', href: '/services/maintenance#groundcover' },
    ],
  },
  {
    key: 'logistics',
    label: 'Logistics',
    image: '/service-dayporting.png',
    items: [
      { label: 'Day Porting', href: '/services/logistics#day-porting' },
      { label: 'Graffiti Removal', href: '/services/logistics#graffiti' },
      { label: 'Bulk Trash Hauling', href: '/services/logistics#trash-hauling' },
      { label: 'Property Monitoring', href: '/services/logistics#monitoring' },
    ],
  },
  {
    key: 'construction',
    label: 'Construction',
    image: '/service-construction.png',
    items: [
      { label: 'Design-Build', href: '/services/construction#design-build' },
      { label: 'Hardscape Install', href: '/services/construction#hardscape' },
      { label: 'Landscape Lighting', href: '/services/construction#lighting' },
      { label: 'Irrigation Renovations', href: '/services/construction#irrigation' },
    ],
  },
  {
    key: 'compliance',
    label: 'Compliance',
    image: '/service-compliance.png',
    items: [
      { label: 'Water Auditing', href: '/services/compliance#water-auditing' },
      { label: 'Recycled Water System', href: '/services/compliance#recycled-water' },
      { label: 'Tree Health Care', href: '/services/compliance#tree-care' },
      { label: 'Drought Defense', href: '/services/compliance#drought-defense' },
    ],
  },
]

function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)
  const [megaOpen, setMegaOpen] = useState(false)
  const [activeColumn, setActiveColumn] = useState(0)
  const megaTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  const scrollToSection = (id: string) => {
    setMobileOpen(false)
    setMobileServicesOpen(false)
    const el = document.getElementById(id)
    el?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleMegaEnter = () => {
    if (megaTimeoutRef.current) clearTimeout(megaTimeoutRef.current)
    setMegaOpen(true)
  }

  const handleMegaLeave = () => {
    megaTimeoutRef.current = setTimeout(() => {
      setMegaOpen(false)
      setActiveColumn(0)
    }, 150)
  }

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-[#1D1D1F]/5 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8">

          {/* Logo — Left Anchor */}
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="header-logo-group flex items-center gap-3 group shrink-0">
            <RootsLogo className="header-tree-logo h-9 w-auto text-[#1D1D1F]" />
            <span className="text-lg font-bold tracking-tight text-[#1D1D1F]">
              ROOTS<span className="text-[#00875A]">.</span>LANDCARE
            </span>
          </button>

          {/* Center Nav Links — Desktop */}
          <nav className="hidden lg:flex items-center gap-1">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="nav-item px-4 py-2 text-sm font-medium text-[#6E6E73] hover:text-[#1D1D1F] rounded-lg hover:bg-black/[0.03] transition-all"
            >
              Home
            </button>

            <button
              onClick={() => scrollToSection('performance')}
              className="nav-item px-4 py-2 text-sm font-medium text-[#6E6E73] hover:text-[#1D1D1F] rounded-lg hover:bg-black/[0.03] transition-all"
            >
              About
            </button>

            {/* Services — Mega Dropdown Trigger */}
            <div
              className={`has-mega-menu relative ${megaOpen ? 'mega-open' : ''}`}
              onMouseEnter={handleMegaEnter}
              onMouseLeave={handleMegaLeave}
            >
              <button
                onClick={() => setMegaOpen(!megaOpen)}
                className={`nav-item flex items-center gap-1 px-4 py-2 text-sm font-medium rounded-lg transition-all ${
                  megaOpen ? 'text-[#1D1D1F] bg-black/[0.03]' : 'text-[#6E6E73] hover:text-[#1D1D1F] hover:bg-black/[0.03]'
                }`}
              >
                Services
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${megaOpen ? 'rotate-180' : ''}`} />
              </button>

              {/* Services Mega Menu — 4-Column Split-Layout Dropdown */}
              <div className="mega-menu-panel">
                <div className="services-mega-menu">
                  {/* Left — 4-Column Service Grid */}
                  <nav className="mega-grid-section" aria-label="Service categories">
                    {serviceCategories.map((cat, ci) => (
                      <div
                        key={cat.key}
                        className={`mega-col ${activeColumn === ci ? 'active' : ''}`}
                        onMouseEnter={() => setActiveColumn(ci)}
                      >
                        <span className="mega-col-title">{cat.label}</span>
                        <ul className="mega-col-list">
                          {cat.items.map((item) => (
                            <li key={item.href}>
                              <a
                                href={item.href}
                                className="mega-col-link"
                                onClick={() => setMegaOpen(false)}
                              >
                                {item.label}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </nav>

                  {/* Right — Dynamic Image Preview Card */}
                  <div className="menu-preview-image-card">
                    <div className="preview-card-media">
                      {serviceCategories.map((cat, ci) => (
                        <img
                          key={cat.key}
                          src={cat.image}
                          alt={`${cat.label} services`}
                          className={`preview-card-img ${activeColumn === ci ? 'active' : ''}`}
                        />
                      ))}
                    </div>
                    <div className="preview-card-overlay">
                      <span className="preview-card-tag">{serviceCategories[activeColumn].label}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={() => scrollToSection('performance')}
              className="nav-item px-4 py-2 text-sm font-medium text-[#6E6E73] hover:text-[#1D1D1F] rounded-lg hover:bg-black/[0.03] transition-all"
            >
              Portfolios
            </button>

            <button
              onClick={() => scrollToSection('contact')}
              className="nav-item px-4 py-2 text-sm font-medium text-[#6E6E73] hover:text-[#1D1D1F] rounded-lg hover:bg-black/[0.03] transition-all"
            >
              Contact
            </button>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            <a href="tel:7147239477" className="hidden sm:inline-flex items-center text-sm font-medium text-[#6E6E73] hover:text-[#1D1D1F] transition-colors gap-1.5">
              <Phone className="w-4 h-4" />
              <span className="hidden xl:inline">(714) 723-9477</span>
            </a>
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); scrollToSection('contact') }}
              className="hidden md:inline-flex rounded-full bg-[#00875A] px-5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-[#00704a] transition-all hover:scale-[1.02] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00875A]"
            >
              Book a Consultation
            </a>

            {/* Mobile Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 text-[#1D1D1F]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-white/95 backdrop-blur-2xl pt-20 px-8 lg:hidden overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="flex flex-col gap-1"
            >
              <button onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }); setMobileOpen(false) }} className="text-left text-2xl font-light tracking-wide text-[#1D1D1F] py-3">
                Home
              </button>
              <button onClick={() => scrollToSection('performance')} className="text-left text-2xl font-light tracking-wide text-[#1D1D1F] py-3">
                About
              </button>

              {/* Services — Accordion */}
              <div>
                <button
                  onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                  className="w-full flex items-center justify-between text-2xl font-light tracking-wide text-[#1D1D1F] py-3"
                >
                  <span>Services</span>
                  <ChevronDown className={`w-5 h-5 text-[#6E6E73] transition-transform duration-200 ${mobileServicesOpen ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {mobileServicesOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.25, 0.4, 0.25, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="mobile-services-list pb-4">
                        {serviceCategories.map((cat) => (
                          <div key={cat.key} className="mobile-service-group">
                            <span className="mobile-service-group-title">{cat.label}</span>
                            {cat.items.map((item) => (
                              <a
                                key={item.href}
                                href={item.href}
                                className="mobile-service-link"
                                onClick={() => setMobileOpen(false)}
                              >
                                {item.label}
                              </a>
                            ))}
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <button onClick={() => scrollToSection('performance')} className="text-left text-2xl font-light tracking-wide text-[#1D1D1F] py-3">
                Portfolios
              </button>
              <button onClick={() => scrollToSection('contact')} className="text-left text-2xl font-light tracking-wide text-[#1D1D1F] py-3">
                Contact
              </button>

              <div className="w-12 h-[1px] bg-black/[0.06] my-4" />
              <a
                href="#contact"
                onClick={(e) => { e.preventDefault(); scrollToSection('contact') }}
                className="inline-flex justify-center rounded-full bg-[#00875A] px-8 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#00704a] transition-all"
              >
                Book a Consultation
              </a>
              <div className="flex items-center gap-3 mt-6 text-[#6E6E73] text-sm">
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
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full pt-20">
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
   SECTION 5: FOOTER — Deep Charcoal Midnight Blue
   ══════════════════════════════════════════════ */
function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const { toast } = useToast()

  const handleNewsletter = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newsletterEmail) return

    setSubmitting(true)
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: newsletterEmail }),
      })
      const data = await res.json()

      if (res.ok) {
        setSubscribed(true)
        setNewsletterEmail('')
        toast({
          title: 'Subscribed',
          description: "You'll receive seasonal asset management intel.",
        })
      } else {
        toast({
          title: 'Error',
          description: data.error || 'Something went wrong.',
          variant: 'destructive',
        })
      }
    } catch {
      toast({
        title: 'Error',
        description: 'Network error. Please try again.',
        variant: 'destructive',
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <footer className="roots-footer">
      <div className="footer-container">

        {/* Brand Column */}
        <div className="footer-brand-col">
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="footer-brand-logo group">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1008 1043" className="footer-tree-logo" aria-hidden="true">
              <path fill="#FFFFFF" d="M338.18,326.23c-27.91-11.43-53.96-5.28-82.21.51-3.72.76-7.26-1.59-8.29-4.89-.86-2.77.98-6.52,4.34-7.96,20.36-8.73,41.61-13.71,64-13.9,27.75-.23,45.4,12.14,71.01,15.71,37.58,5.25,73.12-9.13,82.12-48.44,2.91-13.48,4.25-26.28,4.21-40.41l-.46-143.14c-168.11,12.81-311.44,121.17-374.23,277.54,23.58,4.84,43.42-3.09,66.33-3.35,32.22-.36,55.48,20.56,88.26,24.66,17.7,2.22,34.85,2.65,52.75,2.87,28.06.35,54.27-6.49,78.97-19.33,11.11-5.78,21.73-11.36,31.09-20.02-18.97-.63-36.41-2.88-53.31-9.8l-24.57-10.06ZM711.41,323.43l34.68-.98c18.27-.52,35.53-4.26,52.49-10.9l25.54-9.37c17.41-6.39,35.27-7.11,54.15-4.21-66.37-112.28-178.76-189.4-306.96-210.23l-.66,101.17c-.08,11.71.49,22.45,1.47,33.89,2.35,13.8,5.81,26.97,13.46,38.78,10.13,15.64,23.82,27.53,39.61,37.29,16.13,9.96,32.67,18.15,51.36,22.27,11.25,2.48,22.74,2.63,34.86,2.29ZM920.93,393.46c-8.21-27.22-19.06-51.75-31.95-76.58-20.01-3.59-40.25-1.65-58.57,7.71l-28.3,14.46c11.55,8.3,21.53,16.06,31.42,25.4,25.44,24.02,53.22,30.59,87.4,29.01ZM912.26,584.9c2.62,1.59,4.36,4.75,4.02,8.23-.18,1.85-1.43,4.31-2.6,5.09-1.01.67-4.23,1.13-5.39.6-8.95-4.08-18.03-8.45-26.26-13.7-26.63-17-32.67-28.31-49.62-53.71-9.08-13.61-20.97-24.08-36.15-30.54l-33.34-14.2,1.87,23.38c3.09,38.62,32.72,43.64,23.49,53.77-1.51,1.66-5.57,2.52-7.84.8-15.31-11.6-29.09-26.15-33.73-45.28l-6.61-27.29c-6.5-26.85-18.93-33.06-30.8-56.43-12.65-24.9-23.89-47.01-49.04-62.6,6.77,32.46-4.66,51.73,7.28,83.34l11.12,21.02c1.46,2.76,1.07,6.66-1.13,8.09s-6.43,1.09-8.32-1c-10.58-11.65-18.27-25.22-23.46-40.22-7.84-22.65-.69-41.88-12.37-69.52-4.63-10.97-11.88-20.16-22.35-25.65l-16.36-8.57c-8.27-4.33-15.46-9.17-22.53-15.42-2.18,30.42-.62,60.08,8.94,88.74,12.87,38.6,47.21,86.73,80.09,111.1l45.38,33.63c14.85,11.01,27.58,23.17,40.26,36.67,16.56,8.43,34.74,10.36,53.19,7.56,20.79-3.15,41.19.5,59.28,10.89,2.12,1.22,2.98,4.74,2.02,6.24-1.21,1.87-3.88,2.5-6.36,2.55-37.11-14.5-49.78,1.19-84.94.95,7.36,10.51,15.39,20.09,24.53,29.1,9.09,7.22,18.11,12.95,28.21,18.99,26.14,14.35,52.96,26.07,81.44,36.72,40.4-94.41,48.64-193.9,23.07-293.46-37.58,7.14-70.46,4.07-102.69-15.17l-29.94-22.16c-26.41-19.54-49.23-17.53-80.21-11.78,9.33,13.82,16.39,26.79,22.42,41.49,8.81,21.47,17.5,40,38.92,51.13l22.3,11.59c34.26,17.81,46.63,29.38,63.94,64.09,12.75,25.58,26.47,36.49,50.29,50.93ZM159.45,444.46c-28.16,20.74-54.18,34.12-90.12,33.46-12.81,103.87,15,214.65,74.14,301.24,34.38-19.77,26.39-41.04,50.21-68.37-12.46-2.65-24.84-3.38-36.89-.02-17.09,4.76-25.11,17.22-30.57,9.49-1.07-1.52-.78-5.42,1.03-7.06,19.84-17.9,40.11-21.84,66.75-21,43.64,1.37,74.64-13.42,103.07-45.25,27.73-31.04,73.94-69.24,107.71-94.17,15.89-11.73,28.83-25.64,40.92-40.99,14.3-18.15,23.91-38.08,28.33-60.84,3.48-17.89,4.48-35.58,3.23-53.9l-2.05-30c-15.03,15.26-30.39,27.27-48.94,36.4-35.63,17.55-43.24,45.02-52.29,80.4-3.64,14.22-9.75,26.77-19.47,37.86-8.58,9.79-18.15,18.31-28.76,25.85-3.13,2.23-7.53,1.14-9.35-1.56-1.37-2.03-1.31-6.45.79-8.56l10.64-10.68c13.38-13.43,21.68-30.62,24.36-49.47l3.75-26.4c1.16-8.17,3.9-15.32,6.62-23.45-37.28,9.97-70,31.76-85.92,66.24l-17.99,38.98c-17.98,38.95-77.87,71.43-116.07,86.67-4.74,1.89-9.87-.85-11.57-4.88-1.5-3.56-.48-9.21,3.93-11.68,23.51-13.15,45.72-27.68,66.18-45.61,11.2-9.81,21.07-20.9,27.24-34.44,18.75-41.12,16.88-63.86,55.62-100.2-46.5-9-87.11-4.8-124.54,21.95ZM200.21,391.81c-10-7.58-19.96-12.33-31.43-14.76-11.03-.85-21.69-.46-32.83.25-14.3.99-27.95-.15-41.61-4.59-10.77,29.09-18.11,57.76-22.57,88.15,34.21-5.04,48.07-17.1,73.01-38.05,16.46-13.82,34.3-24.02,55.43-31.01ZM505.89,898.01c.81,19.68,8.66,55.84,16.53,74.73,95.38-4.59,185-40.21,258.32-100.91l-12.17-34.39c-7.1-20.07-19.03-36.14-34.31-50.72-32.69-31.19-47.62-62.46-48.76-107.96-1.23-48.77-15.41-89.12-57.79-118.03l-1.08,33.33c-.69,21.26,3.59,41.49,15.13,59.24l7.77,13.08c1.41,2.38.66,6.76-1.5,7.93-1.66.9-6.05.9-7.59-.87-11.55-13.28-21.41-27.63-27.45-44.36-4.56-12.63-5.78-25.77-6.56-39.16-1.17-19.87-5.1-38.43-13.87-56.28-3.39-5.66-7.03-10.9-11.3-15.91-9.18-10.75-16.76-21.42-25.05-34.18-4.23,25.32-7.64,49.8-9.39,75.45-3.23,47.29,5.69,85.59,32.91,124.38l27.1,38.62c8.65,12.33,14.29,25.29,20.19,39.15,9.34,21.9,23.28,41.09,41.47,56.3,19.12,16,31.92,23.63,41.91,48.2,2.5,6.15,15.42,38.13,1.2,35.4-1.8-.34-4.28-2.43-4.99-4.67-4.21-13.28-9.4-25.33-17.4-36.65-14.93-16.35-32.74-23.24-49.69-38.1,4.15,34.74-5.99,78.51-17.27,110.64-2.13,6.07-7.61,8.99-13.22,8.23-4.4-.59-11-5.51-9.44-11.25,7.47-27.57,11.36-55.31,9.79-84.23-1.85-47.11-18.64-78.83-50.56-113.75-2.22,29.68-11.59,55.4-26.82,79.72-18.34,29.3-27.58,51.27-26.11,87.03ZM228.92,855.78c-3.44,3.3-9.58,1.58-12.1-1.95-2.25-3.16-1.65-7.32,1.36-10.81,25.64-29.73,42.26-57.5,43.21-97.83.36-15.14,1.79-29.57,6.77-44.74-27.05,11.36-57.07,10.07-73.44,38.22l-9.51,17.48c-7.8,14.34-19.96,24.5-35.93,31.1,78.39,111.66,211.28,184.29,348.06,185.31-14.17-34.01-24.41-67.98-22.52-104.74-14.89,9.32-28.4,20.67-34.39,37.51l-5.03,14.14c-.92,2.58-4.16,4.2-6.71,3.77-1.74-.3-4.51-2.84-4.25-5.12,1.7-14.71,5.83-28.51,13.82-40.96,9.19-14.32,34.35-30.78,44.47-51.61l21.45-44.18c17.96-36.99,13.69-78.33,1.89-116.49l-13.96-45.15c-7.25-23.45-8.2-46.87-7-72.3l-32.02,35.63c-15.53,17.29-25.78,37.93-31.57,60.44-5.45,21.18,8.3,45.74,21.17,61.8,20.27,25.3,23.54,40.93,20.56,72.73-.3,3.22-2.73,5.58-5.84,5.37-1.97-.13-4.33-2.82-4.52-5.31l-1.54-20.4c-1.41-18.7-16.97-35.2-30.25-47.88,2.82,34.18.86,59.08-19.26,86.95-15.22,21.07-29.43,40.27-32.23,66.8l-2.2,20.89c-.42,3.96-3.4,6.53-6.95,6.8-3,.22-6.99-1.62-7.43-5.41-1.48-12.68-1.42-25.12-.09-37.84,1.76-16.88,7.52-31.81,15.73-46.27l10.88-19.17c10.09-17.78,14.39-37.89,11.14-58.34l-5.18-32.66c-4.01-25.29-2.18-49.53,4.51-75.31-7.79,4.96-14.78,10.16-21.76,16.02l-40.17,33.71c-18.11,15.2-30.75,35.83-35.93,58.85-2.13,9.45-2.92,18.61-3.99,28.16-4.88,43.5-28.62,73.43-59.24,102.79ZM786.11,833.39l6.95,28.07c43.49-39.07,78.2-85,103.21-137.04-30.6-7.71-59.05-17.28-87.31-29.39-24.66-10.57-45.08-26.21-61.57-47.44-11.51-13.13-22.17-25.92-36.91-36.97,5.3,17.12,7.52,33.66,7.61,51.37l.16,31.93c4.52,67.93,50.01,67.43,67.85,139.47Z" />
            </svg>
            <span className="logo-text-light">
              ROOTS<span className="accent-dot">.</span>LANDCARE
            </span>
          </button>
          <p className="brand-contact-name">Andres Jimenez</p>
          <div className="brand-meta">
            <a href="tel:7147239477" className="meta-link">
              <Phone className="w-3.5 h-3.5" />
              (714) 723-9477
            </a>
            <a href="mailto:info@rootslandcare.com" className="meta-link">
              <Mail className="w-3.5 h-3.5" />
              info@rootslandcare.com
            </a>
          </div>
          <p className="lic-number">CA LIC. #984427</p>
        </div>

        {/* Links Grid */}
        <div className="footer-links-grid">
          <div className="footer-col">
            <span className="footer-col-title">Services</span>
            <ul>
              <li><a href="/services/maintenance">Maintenance</a></li>
              <li><a href="/services/day-porting">Day Porting</a></li>
              <li><a href="/services/construction">Construction</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <span className="footer-col-title">Company</span>
            <ul>
              <li><a href="/company/performance">Performance</a></li>
              <li><a href="/company/contact">Contact</a></li>
              <li><a href="/company/compliance">Compliance</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <span className="footer-col-title">Legal</span>
            <ul>
              <li><a href="#">Privacy Policy</a></li>
            </ul>
          </div>
        </div>

        {/* Newsletter Column */}
        <div className="footer-newsletter-col">
          <span className="footer-col-title">Seasonal Intel</span>
          <p className="newsletter-desc">
            Subscribe for Seasonal Asset Management Intel.
          </p>
          {subscribed ? (
            <div className="flex items-center gap-2 text-[#00A870] text-sm">
              <CheckCircle2 className="w-4 h-4" />
              <span>Subscribed</span>
            </div>
          ) : (
            <form onSubmit={handleNewsletter} className="intel-form">
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="you@company.com"
                className="intel-input"
                disabled={submitting}
              />
              <button
                type="submit"
                className="intel-btn"
                disabled={submitting}
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>

      </div>

      {/* ─── Utility Bar ─── */}
      <div className="footer-utility-bar">
        <div className="utility-container">

          <div className="utility-left">
            <p className="copyright-text">
              © 2026 Roots Landcare. All rights reserved. <span className="divider-dot">•</span> CA LIC. #984427
            </p>
          </div>

          <div className="utility-right">
            <p className="credit-links">
              Powered by <a href="#" className="b2b-link">NXLBYLDR CRM</a>
              <span className="split-divider">|</span>
              managed by <a href="https://vsualdigitalmedia.com" target="_blank" rel="noopener noreferrer" className="b2b-link">VSUALdigitalmedia.com</a>
            </p>
          </div>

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
