'use client'

import { useState } from 'react'
import { motion, type Variants } from 'framer-motion'
import Link from 'next/link'
import {
  ShoppingCart, Bot, Users, PhoneCall, Mail,
  MessageCircle, Database, Workflow, Calendar,
  Zap, Network, ArrowUpRight,
  type LucideIcon,
} from 'lucide-react'
import { getAllServices, type Service } from '@/lib/services-data'

// ─── Icon map ─────────────────────────────────────────────────────────────────

const ICON_MAP: Record<string, LucideIcon> = {
  ShoppingCart,
  Bot,
  Users,
  PhoneCall,
  Mail,
  MessageCircle,
  Database,
  Workflow,
  Calendar,
  Zap,
  Network,
}

// ─── Framer Motion variants ───────────────────────────────────────────────────

const EASE = [0.22, 1, 0.36, 1] as const

const headerContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.11, delayChildren: 0.04 } },
}

const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.55, ease: 'easeOut' as const } },
}

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.72, ease: EASE } },
}

const gridContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
}

const cardEntry: Variants = {
  hidden: { opacity: 0, y: 36 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASE } },
}

// ─── Service Card ─────────────────────────────────────────────────────────────

function ServiceCard({ service }: { service: Service }) {
  const [hovered, setHovered] = useState(false)
  const Icon = ICON_MAP[service.icon] ?? Bot
  const topFeatures = service.features.slice(0, 3)

  return (
    <motion.div
      variants={cardEntry}
      whileHover={{ y: -7, transition: { type: 'spring', stiffness: 280, damping: 22 } }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
    >
      <Link href={`/services/${service.slug}`} className="block h-full" tabIndex={0}>
        <div
          className="relative h-full flex flex-col gap-5 p-6 rounded-2xl backdrop-blur-sm"
          style={{
            background: hovered ? 'rgba(255,255,255,0.048)' : 'rgba(255,255,255,0.022)',
            border: `1px solid ${hovered ? service.color + '44' : 'rgba(255,255,255,0.08)'}`,
            boxShadow: hovered
              ? `0 0 0 1px ${service.color}18, 0 0 48px ${service.color}12, 0 16px 48px rgba(0,0,0,0.38)`
              : '0 2px 18px rgba(0,0,0,0.18)',
            transition: 'background 0.3s ease, border-color 0.3s ease, box-shadow 0.35s ease',
          }}
        >
          {/* ── Top row: icon + arrow ──────────────────────────────── */}
          <div className="flex items-start justify-between">
            {/* Icon badge */}
            <motion.div
              animate={hovered ? { scale: 1.1 } : { scale: 1 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="flex items-center justify-center w-12 h-12 rounded-xl shrink-0"
              style={{
                background: `${service.color}16`,
                border: `1px solid ${service.color}32`,
                boxShadow: hovered ? `0 0 24px ${service.color}22` : 'none',
                transition: 'box-shadow 0.3s ease',
              }}
            >
              <Icon
                className="w-[1.35rem] h-[1.35rem]"
                style={{ color: service.color }}
                strokeWidth={1.75}
              />
            </motion.div>

            {/* Arrow */}
            <motion.div
              animate={
                hovered
                  ? { x: 2, y: -2, opacity: 1 }
                  : { x: 0, y: 0, opacity: 0.38 }
              }
              transition={{ type: 'spring', stiffness: 300, damping: 24 }}
              className="flex items-center justify-center w-8 h-8 rounded-lg"
              style={{
                background: hovered ? `${service.color}18` : 'transparent',
                border: `1px solid ${hovered ? service.color + '30' : 'rgba(255,255,255,0.07)'}`,
                transition: 'background 0.3s ease, border-color 0.3s ease',
              }}
            >
              <ArrowUpRight
                className="w-4 h-4"
                style={{ color: hovered ? service.color : 'rgba(255,255,255,0.45)' }}
                strokeWidth={2}
              />
            </motion.div>
          </div>

          {/* ── Title + description ────────────────────────────────── */}
          <div className="flex flex-col gap-2">
            <h3 className="font-display font-semibold text-white text-[1.05rem] leading-snug tracking-tight">
              {service.title}
            </h3>
            <p className="font-body text-white/48 text-sm leading-relaxed line-clamp-2">
              {service.shortDescription}
            </p>
          </div>

          {/* ── Feature list ──────────────────────────────────────── */}
          <ul className="flex flex-col gap-2 mt-auto">
            {topFeatures.map((feature) => (
              <li key={feature} className="flex items-start gap-2.5">
                <span
                  className="w-1.5 h-1.5 rounded-full shrink-0 mt-[0.35rem]"
                  style={{ backgroundColor: service.color + 'bb' }}
                />
                <span className="font-body text-white/42 text-xs leading-snug">
                  {feature}
                </span>
              </li>
            ))}
          </ul>

          {/* ── Footer ────────────────────────────────────────────── */}
          <div
            className="flex items-center gap-1.5 pt-4"
            style={{ borderTop: '1px solid rgba(255,255,255,0.055)' }}
          >
            <span
              className="font-body text-xs font-medium tracking-wide"
              style={{
                color: hovered ? service.color : 'rgba(255,255,255,0.32)',
                transition: 'color 0.3s ease',
              }}
            >
              View Service
            </span>
            <ArrowUpRight
              className="w-3 h-3"
              style={{
                color: hovered ? service.color : 'rgba(255,255,255,0.22)',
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

// ─── Section ──────────────────────────────────────────────────────────────────

export default function ServicesSection() {
  const services = getAllServices()

  return (
    <section
      id="services"
      className="relative py-24 lg:py-32 overflow-hidden"
      style={{ backgroundColor: '#0A0A0A' }}
    >
      {/* ── Subtle grid ──────────────────────────────────────────────────── */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(124,58,237,0.06) 1px, transparent 1px),
            linear-gradient(90deg, rgba(124,58,237,0.06) 1px, transparent 1px)
          `,
          backgroundSize: '64px 64px',
        }}
      />

      {/* ── Atmospheric glow — top-center (purple) ───────────────────────── */}
      <div
        aria-hidden="true"
        className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[560px] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(124,58,237,0.13) 0%, transparent 65%)',
          filter: 'blur(88px)',
        }}
      />

      {/* ── Atmospheric glow — bottom-right (cyan) ───────────────────────── */}
      <div
        aria-hidden="true"
        className="absolute -bottom-24 right-0 w-[480px] h-[480px] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(6,182,212,0.09) 0%, transparent 65%)',
          filter: 'blur(80px)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 md:px-12 lg:px-16">

        {/* ── Section header ───────────────────────────────────────────── */}
        <motion.div
          className="flex flex-col items-center text-center gap-5 mb-16 lg:mb-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={headerContainer}
        >
          {/* Badge */}
          <motion.div variants={fadeIn}>
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-white/10 bg-white/[0.04] backdrop-blur-sm w-fit">
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ background: 'linear-gradient(135deg, #7C3AED, #06B6D4)' }}
              />
              <span className="text-sm font-medium font-body text-white/65 tracking-wide">
                What We Build
              </span>
            </div>
          </motion.div>

          {/* Headline */}
          <motion.h2
            variants={fadeUp}
            className="font-display font-bold text-white leading-[1.1] tracking-tight text-3xl sm:text-4xl lg:text-[2.75rem] max-w-2xl"
          >
            <span className="gradient-text">Automation Services</span>{' '}
            That Scale Your Business
          </motion.h2>

          {/* Subheading */}
          <motion.p
            variants={fadeUp}
            className="font-body text-white/50 text-base lg:text-lg leading-relaxed max-w-[580px]"
          >
            Explore AI systems built to automate support, sales, ecommerce, lead
            generation, communication, and daily business operations.
          </motion.p>
        </motion.div>

        {/* ── 3×3 Card grid ────────────────────────────────────────────── */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={gridContainer}
        >
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </motion.div>

        {/* ── Bottom CTA ───────────────────────────────────────────────── */}
        <motion.div
          className="flex justify-center mt-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.25 }}
        >
          <Link
            href="/services"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-sm font-semibold font-body text-white/70 border border-white/15 hover:border-white/30 hover:text-white hover:bg-white/[0.05] transition-all duration-200"
          >
            Explore All Services
            <ArrowUpRight className="w-4 h-4" strokeWidth={2.5} />
          </Link>
        </motion.div>

      </div>
    </section>
  )
}
