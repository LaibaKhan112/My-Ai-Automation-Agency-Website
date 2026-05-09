'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, type Variants } from 'framer-motion'
import {
  ShoppingCart, Bot, Users, PhoneCall, Mail,
  MessageCircle, Database, Workflow, Calendar,
  ArrowUpRight, Sparkles, CalendarDays,
  type LucideIcon,
} from 'lucide-react'
import { getAllServices, type Service } from '@/lib/services-data'
import { CALENDLY_URL } from '@/components/layout/Navbar'

// ── Icon map ───────────────────────────────────────────────────────────────────

const ICON_MAP: Record<string, LucideIcon> = {
  ShoppingCart, Bot, Users, PhoneCall, Mail,
  MessageCircle, Database, Workflow, Calendar,
}

// ── Motion variants ────────────────────────────────────────────────────────────

const EASE = [0.22, 1, 0.36, 1] as const

const fadeIn: Variants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.55, ease: 'easeOut' as const } },
}

const fadeUp: Variants = {
  hidden:  { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.72, ease: EASE } },
}

const cardEntry: Variants = {
  hidden:  { opacity: 0, y: 36 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASE } },
}

const gridStagger: Variants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.06 } },
}

const heroStagger: Variants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.11, delayChildren: 0.05 } },
}

// ── Service Card ───────────────────────────────────────────────────────────────

function ServiceCard({ service }: { service: Service }) {
  const [hovered, setHovered] = useState(false)
  const Icon = ICON_MAP[service.icon] ?? Bot

  return (
    <motion.div
      variants={cardEntry}
      whileHover={{ y: -7, transition: { type: 'spring', stiffness: 280, damping: 22 } }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
    >
      <Link href={`/services/${service.slug}`} className="block h-full" tabIndex={0}>
        <div
          className="relative h-full flex flex-col gap-5 p-6 rounded-2xl"
          style={{
            background: hovered ? 'rgba(255,255,255,0.048)' : 'rgba(255,255,255,0.022)',
            border:     `1px solid ${hovered ? service.color + '44' : 'rgba(255,255,255,0.08)'}`,
            boxShadow:  hovered
              ? `0 0 0 1px ${service.color}18, 0 0 52px ${service.color}12, 0 16px 48px rgba(0,0,0,0.38)`
              : '0 2px 18px rgba(0,0,0,0.18)',
            transition: 'background 0.3s ease, border-color 0.3s ease, box-shadow 0.35s ease',
          }}
        >
          {/* Top row: icon + arrow */}
          <div className="flex items-start justify-between">
            <motion.div
              animate={hovered ? { scale: 1.1 } : { scale: 1 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="flex items-center justify-center w-12 h-12 rounded-xl shrink-0"
              style={{
                background: `${service.color}16`,
                border:     `1px solid ${service.color}32`,
                boxShadow:  hovered ? `0 0 24px ${service.color}22` : 'none',
                transition: 'box-shadow 0.3s ease',
              }}
            >
              <Icon
                className="w-[1.35rem] h-[1.35rem]"
                style={{ color: service.color }}
                strokeWidth={1.75}
              />
            </motion.div>

            <motion.div
              animate={hovered ? { x: 2, y: -2, opacity: 1 } : { x: 0, y: 0, opacity: 0.35 }}
              transition={{ type: 'spring', stiffness: 300, damping: 24 }}
              className="flex items-center justify-center w-8 h-8 rounded-lg"
              style={{
                background:  hovered ? `${service.color}18` : 'transparent',
                border:      `1px solid ${hovered ? service.color + '30' : 'rgba(255,255,255,0.07)'}`,
                transition:  'background 0.3s ease, border-color 0.3s ease',
              }}
            >
              <ArrowUpRight
                className="w-4 h-4"
                style={{ color: hovered ? service.color : 'rgba(255,255,255,0.45)' }}
                strokeWidth={2}
              />
            </motion.div>
          </div>

          {/* Category chip */}
          <div>
            <span
              className="font-body text-[0.62rem] font-medium uppercase tracking-[0.12em]"
              style={{ color: service.color + '99' }}
            >
              {service.category}
            </span>
          </div>

          {/* Title + description */}
          <div className="flex flex-col gap-2 -mt-3">
            <h3 className="font-display font-semibold text-white text-[1.08rem] leading-snug tracking-tight">
              {service.title}
            </h3>
            <p className="font-body text-white/48 text-sm leading-relaxed line-clamp-2">
              {service.shortDescription}
            </p>
          </div>

          {/* Feature list */}
          <ul className="flex flex-col gap-2 mt-auto">
            {service.features.slice(0, 3).map((feature) => (
              <li key={feature} className="flex items-start gap-2.5">
                <span
                  className="w-1.5 h-1.5 rounded-full shrink-0 mt-[0.35rem]"
                  style={{ backgroundColor: service.color + 'bb' }}
                />
                <span className="font-body text-white/42 text-xs leading-snug">{feature}</span>
              </li>
            ))}
          </ul>

          {/* Footer */}
          <div
            className="flex items-center gap-1.5 pt-4"
            style={{ borderTop: '1px solid rgba(255,255,255,0.055)' }}
          >
            <span
              className="font-body text-xs font-medium tracking-wide"
              style={{
                color:      hovered ? service.color : 'rgba(255,255,255,0.32)',
                transition: 'color 0.3s ease',
              }}
            >
              Explore Service
            </span>
            <ArrowUpRight
              className="w-3 h-3"
              style={{
                color:      hovered ? service.color : 'rgba(255,255,255,0.22)',
                transition: 'color 0.3s ease',
              }}
              strokeWidth={2.5}
            />
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

// ── Page ───────────────────────────────────────────────────────────────────────

export default function ServicesPageClient() {
  const services = getAllServices()

  return (
    <div className="relative overflow-hidden" style={{ backgroundColor: '#0A0A0A' }}>

      {/* ── Background ────────────────────────────────────────────────────── */}
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <div
          className="absolute -top-40 left-1/2 -translate-x-1/2 h-[700px] w-[900px]"
          style={{
            background: 'radial-gradient(ellipse, rgba(124,58,237,0.15) 0%, rgba(6,182,212,0.05) 45%, transparent 70%)',
            filter: 'blur(100px)',
          }}
        />
        <div
          className="absolute bottom-0 right-0 h-[500px] w-[500px]"
          style={{
            background: 'radial-gradient(circle, rgba(6,182,212,0.07) 0%, transparent 65%)',
            filter: 'blur(80px)',
          }}
        />
        {/* Grid */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(124,58,237,0.055) 1px, transparent 1px),
              linear-gradient(90deg, rgba(124,58,237,0.055) 1px, transparent 1px)
            `,
            backgroundSize: '64px 64px',
          }}
        />
        {/* Dots */}
        <div
          className="absolute inset-0 opacity-[0.15]"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.12) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
      </div>

      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 md:px-12 lg:px-16 pt-16 pb-14 lg:pt-20 lg:pb-16">
        <motion.div
          className="flex flex-col items-center text-center gap-5"
          initial="hidden"
          animate="visible"
          variants={heroStagger}
        >
          {/* Badge */}
          <motion.div variants={fadeIn}>
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-white/10 bg-white/[0.04] backdrop-blur-sm w-fit">
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ background: 'linear-gradient(135deg, #7C3AED, #06B6D4)' }}
              />
              <span className="text-sm font-medium font-body text-white/65 tracking-wide">
                What We Do
              </span>
            </div>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={fadeUp}
            className="font-display font-bold text-white leading-[1.07] tracking-tight text-[2rem] sm:text-[2.6rem] lg:text-[3.4rem] max-w-3xl"
          >
            AI Automation Services That{' '}
            <span className="gradient-text">Scale Your Business</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            variants={fadeUp}
            className="font-body text-white/46 text-base lg:text-lg leading-relaxed max-w-xl"
          >
            From ecommerce and lead generation to customer support and CRM automation —
            every system is built specifically for your business and launched in days.
          </motion.p>
        </motion.div>
      </div>

      {/* ── Services grid ─────────────────────────────────────────────────── */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 md:px-12 lg:px-16 pb-24 lg:pb-32">
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={gridStagger}
        >
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </motion.div>

        {/* ── Bottom CTA ─────────────────────────────────────────────────── */}
        <motion.div
          className="mt-20 lg:mt-24 rounded-3xl px-8 py-12 lg:px-14 lg:py-14 overflow-hidden relative"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: EASE }}
          style={{
            background:    'linear-gradient(135deg, rgba(124,58,237,0.13) 0%, rgba(6,182,212,0.06) 60%, rgba(255,255,255,0.02) 100%)',
            border:        '1px solid rgba(124,58,237,0.22)',
            backdropFilter: 'blur(16px)',
          }}
        >
          {/* Glow blob */}
          <div
            aria-hidden
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse 60% 80% at 50% 50%, rgba(124,58,237,0.10) 0%, transparent 70%)',
            }}
          />

          {/* Corner accents */}
          <div
            aria-hidden
            className="absolute top-5 left-5 w-8 h-8 pointer-events-none"
            style={{ borderTop: '1.5px solid rgba(124,58,237,0.45)', borderLeft: '1.5px solid rgba(124,58,237,0.45)', borderRadius: '3px 0 0 0' }}
          />
          <div
            aria-hidden
            className="absolute bottom-5 right-5 w-8 h-8 pointer-events-none"
            style={{ borderBottom: '1.5px solid rgba(6,182,212,0.45)', borderRight: '1.5px solid rgba(6,182,212,0.45)', borderRadius: '0 0 3px 0' }}
          />

          <div className="relative z-10 flex flex-col lg:flex-row items-center gap-8 lg:gap-12 text-center lg:text-left">
            {/* Icon */}
            <div
              className="flex items-center justify-center w-14 h-14 rounded-2xl shrink-0"
              style={{
                background: 'rgba(124,58,237,0.18)',
                border:     '1px solid rgba(124,58,237,0.35)',
                boxShadow:  '0 0 36px rgba(124,58,237,0.18)',
              }}
            >
              <Sparkles className="w-6 h-6 text-purple-400" strokeWidth={1.75} />
            </div>

            {/* Text */}
            <div className="flex-1">
              <h2 className="font-display font-bold text-white text-xl sm:text-2xl lg:text-[1.75rem] tracking-tight leading-tight mb-3">
                Not sure which service you need?
              </h2>
              <p className="font-body text-white/48 text-sm sm:text-base leading-relaxed max-w-lg mx-auto lg:mx-0">
                Book a free 30-minute strategy call. We'll map your workflows and recommend
                exactly which automation will drive the most impact for your business.
              </p>
            </div>

            {/* CTA */}
            <div className="shrink-0">
              <a
                href={CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full font-body text-sm font-semibold text-white transition-all duration-200 hover:opacity-90 whitespace-nowrap"
                style={{
                  background: 'linear-gradient(135deg, #7C3AED 0%, #5B21B6 100%)',
                  boxShadow:  '0 0 28px rgba(124,58,237,0.36), 0 4px 16px rgba(0,0,0,0.28)',
                }}
              >
                <CalendarDays className="w-4 h-4 shrink-0" strokeWidth={2} />
                Book Free Consultation
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
