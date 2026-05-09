'use client'

import { useState } from 'react'
import { motion, type Variants } from 'framer-motion'
import Link from 'next/link'
import {
  ShoppingCart, Bot, Users, PhoneCall, Mail,
  MessageCircle, Database, Workflow, Calendar,
  Zap, Network, ArrowUpRight,
  Check, Clock, Banknote,
  type LucideIcon,
} from 'lucide-react'
import type { Service, SubService } from '@/lib/services-data'
import { CALENDLY_URL } from '@/components/layout/Navbar'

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

// ─── Motion config ────────────────────────────────────────────────────────────

const EASE = [0.22, 1, 0.36, 1] as const

const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.5, ease: 'easeOut' as const } },
}

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
}

const slideLeft: Variants = {
  hidden: { opacity: 0, x: -22 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.65, ease: EASE } },
}

const cardEntry: Variants = {
  hidden: { opacity: 0, y: 34 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
}

function stagger(delay = 0.08) {
  return {
    hidden: {},
    visible: { transition: { staggerChildren: delay, delayChildren: 0.05 } },
  }
}

// ─── Shared: subtle grid overlay ─────────────────────────────────────────────

function GridOverlay() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none"
      style={{
        backgroundImage: `
          linear-gradient(rgba(124,58,237,0.055) 1px, transparent 1px),
          linear-gradient(90deg, rgba(124,58,237,0.055) 1px, transparent 1px)
        `,
        backgroundSize: '64px 64px',
      }}
    />
  )
}

// ─── Shared: section badge ────────────────────────────────────────────────────

function SectionBadge({ children, color }: { children: React.ReactNode; color?: string }) {
  return (
    <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-white/10 bg-white/[0.04] backdrop-blur-sm w-fit">
      <span
        className="w-2 h-2 rounded-full shrink-0"
        style={{
          background: color ?? 'linear-gradient(135deg, #7C3AED, #06B6D4)',
        }}
      />
      <span className="text-sm font-medium font-body text-white/65 tracking-wide">
        {children}
      </span>
    </div>
  )
}

// ─── Sub-service card ─────────────────────────────────────────────────────────

function SubServiceCard({ sub, color }: { sub: SubService; color: string }) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      variants={cardEntry}
      whileHover={{ y: -6, transition: { type: 'spring', stiffness: 280, damping: 22 } }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
    >
      <div
        className="h-full flex flex-col gap-4 p-6 rounded-2xl backdrop-blur-sm"
        style={{
          background: hovered ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.025)',
          border: `1px solid ${hovered ? color + '44' : 'rgba(255,255,255,0.08)'}`,
          boxShadow: hovered
            ? `0 0 0 1px ${color}18, 0 0 40px ${color}12, 0 12px 40px rgba(0,0,0,0.35)`
            : '0 2px 16px rgba(0,0,0,0.18)',
          transition: 'background 0.3s ease, border-color 0.3s ease, box-shadow 0.35s ease',
        }}
      >
        {/* Title row */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <span
              className="w-2 h-2 rounded-full shrink-0 mt-[0.35rem]"
              style={{ backgroundColor: color }}
            />
            <h3 className="font-display font-semibold text-white text-[0.95rem] leading-snug">
              {sub.title}
            </h3>
          </div>
          <motion.div
            animate={hovered ? { x: 2, y: -2, opacity: 1 } : { x: 0, y: 0, opacity: 0.35 }}
            transition={{ type: 'spring', stiffness: 300, damping: 24 }}
            className="shrink-0"
          >
            <ArrowUpRight
              className="w-4 h-4 mt-0.5"
              style={{ color: hovered ? color : 'rgba(255,255,255,0.4)' }}
              strokeWidth={1.75}
            />
          </motion.div>
        </div>

        {/* Short description */}
        <p className="font-body text-white/48 text-sm leading-relaxed">
          {sub.shortDescription}
        </p>

        {/* Features */}
        <ul
          className="flex flex-col gap-2 mt-auto pt-3"
          style={{ borderTop: '1px solid rgba(255,255,255,0.055)' }}
        >
          {sub.features.slice(0, 3).map((feature) => (
            <li key={feature} className="flex items-start gap-2.5">
              <Check
                className="w-3.5 h-3.5 shrink-0 mt-[0.12rem]"
                style={{ color: color + 'bb' }}
                strokeWidth={2.5}
              />
              <span className="font-body text-white/42 text-xs leading-snug">{feature}</span>
            </li>
          ))}
        </ul>

        {/* Use cases — if present */}
        {sub.useCases.length > 0 && (
          <p
            className="font-body text-white/28 text-[0.68rem] leading-snug pt-1"
            style={{ borderTop: '1px solid rgba(255,255,255,0.04)' }}
          >
            e.g.&nbsp;{sub.useCases[0]}
          </p>
        )}
      </div>
    </motion.div>
  )
}

// ─── Feature card ─────────────────────────────────────────────────────────────

function FeatureCard({ text, color }: { text: string; color: string }) {
  return (
    <motion.div
      variants={fadeUp}
      className="flex items-start gap-3.5 p-4 rounded-xl"
      style={{
        background: 'rgba(255,255,255,0.025)',
        border: '1px solid rgba(255,255,255,0.07)',
      }}
    >
      <div
        className="flex items-center justify-center w-8 h-8 rounded-lg shrink-0"
        style={{
          background: `${color}16`,
          border: `1px solid ${color}28`,
        }}
      >
        <Zap className="w-4 h-4" style={{ color }} strokeWidth={1.75} />
      </div>
      <p className="font-body text-white/62 text-sm leading-snug pt-1.5">{text}</p>
    </motion.div>
  )
}

// ─── Main client component ────────────────────────────────────────────────────

export default function ServicePageClient({ service }: { service: Service }) {
  const Icon = ICON_MAP[service.icon] ?? Bot

  return (
    <div style={{ backgroundColor: '#0A0A0A' }}>

      {/* ══════════════════════════════════════════════════════ HERO */}
      <section
        className="relative pt-10 pb-24 lg:pt-4 lg:pb-28 overflow-hidden"
        style={{ backgroundColor: '#0A0A0A' }}
      >
        <GridOverlay />

        {/* Center glow using the service accent color */}
        <div
          aria-hidden="true"
          className="absolute -top-24 left-1/2 -translate-x-1/2 w-[760px] h-[560px] pointer-events-none"
          style={{
            background: `radial-gradient(circle, ${service.color}1e 0%, rgba(124,58,237,0.07) 45%, transparent 68%)`,
            filter: 'blur(88px)',
          }}
        />
        {/* Bottom-right cyan bleed */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 right-0 w-[400px] h-[400px] pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(6,182,212,0.09) 0%, transparent 65%)',
            filter: 'blur(72px)',
          }}
        />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Back link */}
          <motion.div
            initial={{ opacity: 0, x: -14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="mb-12"
          >
            {/* <Link
              href="/#services"
              className="inline-flex items-center gap-2 text-sm font-body text-white/40 hover:text-white/75 transition-colors duration-200"
            >
              <ArrowLeft className="w-3.5 h-3.5" strokeWidth={2} />
              Back to Services
            </Link> */}
          </motion.div>

          {/* Hero content — centered */}
          <motion.div
            className="flex flex-col items-center text-center gap-7"
            initial="hidden"
            animate="visible"
            variants={stagger(0.1)}
          >
            {/* Category badge */}
            <motion.div variants={fadeIn}>
              <SectionBadge color={service.color}>{service.category}</SectionBadge>
            </motion.div>

            {/* Large icon */}
            <motion.div
              variants={fadeUp}
              className="flex items-center justify-center w-[4.75rem] h-[4.75rem] rounded-2xl"
              style={{
                background: `${service.color}18`,
                border: `1.5px solid ${service.color}38`,
                boxShadow: `0 0 52px ${service.color}22`,
              }}
            >
              <Icon className="w-8 h-8" style={{ color: service.color }} strokeWidth={1.5} />
            </motion.div>

            {/* Title */}
            <motion.h1
              variants={fadeUp}
              className="font-display font-bold text-white leading-[1.06] tracking-tight text-4xl sm:text-5xl lg:text-[3.2rem] max-w-3xl"
            >
              {service.title}
            </motion.h1>

            {/* Full description */}
            <motion.p
              variants={fadeUp}
              className="font-body text-white/55 text-lg leading-relaxed max-w-2xl"
            >
              {service.fullDescription}
            </motion.p>

            {/* Pricing + Timeline meta chips */}
            <motion.div variants={fadeUp} className="flex flex-wrap justify-center gap-3">
              <div
                className="flex items-center gap-2.5 px-5 py-2.5 rounded-xl"
                style={{
                  background: `${service.color}12`,
                  border: `1px solid ${service.color}28`,
                }}
              >
                <Banknote className="w-4 h-4 shrink-0" style={{ color: service.color }} strokeWidth={1.75} />
                <div className="text-left">
                  <p className="font-body text-white/38 text-[0.6rem] uppercase tracking-widest leading-none mb-0.5">
                    Pricing
                  </p>
                  <p className="font-body font-semibold text-white text-sm leading-none">
                    {service.pricing}
                  </p>
                </div>
              </div>

              <div
                className="flex items-center gap-2.5 px-5 py-2.5 rounded-xl"
                style={{
                  background: 'rgba(6,182,212,0.08)',
                  border: '1px solid rgba(6,182,212,0.22)',
                }}
              >
                <Clock className="w-4 h-4 text-cyan-400 shrink-0" strokeWidth={1.75} />
                <div className="text-left">
                  <p className="font-body text-white/38 text-[0.6rem] uppercase tracking-widest leading-none mb-0.5">
                    Timeline
                  </p>
                  <p className="font-body font-semibold text-white text-sm leading-none">
                    {service.timeline}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* CTA buttons */}
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-3 pt-1">
              <a
                href={CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-full text-sm font-semibold font-body text-white bg-primary-500 hover:bg-primary-400 transition-all duration-200 glow"
              >
                Book Free Strategy Call
              </a>
              <a
                href="#sub-services"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold font-body text-white/68 border border-white/15 hover:border-white/30 hover:text-white hover:bg-white/[0.05] transition-all duration-200"
              >
                View Sub-Services
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2.5} />
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════ SUB-SERVICES */}
      <section
        id="sub-services"
        className="relative py-24 overflow-hidden"
        style={{ backgroundColor: '#111827' }}
      >
        {/* Accent glow */}
        <div
          aria-hidden="true"
          className="absolute -top-32 right-0 w-[520px] h-[520px] pointer-events-none"
          style={{
            background: `radial-gradient(circle, ${service.color}0e 0%, transparent 65%)`,
            filter: 'blur(80px)',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-24 -left-20 w-[400px] h-[400px] pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(6,182,212,0.07) 0%, transparent 65%)',
            filter: 'blur(72px)',
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            className="flex flex-col items-center text-center gap-4 mb-14"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={stagger(0.1)}
          >
            <motion.div variants={fadeIn}>
              <SectionBadge color={service.color}>What's Included</SectionBadge>
            </motion.div>
            <motion.h2
              variants={fadeUp}
              className="font-display font-bold text-white text-3xl sm:text-4xl tracking-tight leading-[1.1] max-w-2xl"
            >
              Everything Inside{' '}
              <span className="gradient-text">{service.title}</span>
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="font-body text-white/48 text-base max-w-[520px] leading-relaxed"
            >
              Each system below is a standalone automation you can deploy independently or as part of a full-stack build.
            </motion.p>
          </motion.div>

          {/* Sub-service grid */}
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={stagger(0.07)}
          >
            {service.subServices.map((sub) => (
              <SubServiceCard key={sub.id} sub={sub} color={service.color} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* ════════════════════════════════════════════ CORE CAPABILITIES */}
      <section
        className="relative py-24 overflow-hidden"
        style={{ backgroundColor: '#0A0A0A' }}
      >
        <GridOverlay />
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[640px] h-[420px] pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(124,58,237,0.1) 0%, transparent 65%)',
            filter: 'blur(80px)',
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            className="flex flex-col items-center text-center gap-4 mb-14"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={stagger(0.1)}
          >
            <motion.div variants={fadeIn}>
              <SectionBadge>Core Capabilities</SectionBadge>
            </motion.div>
            <motion.h2
              variants={fadeUp}
              className="font-display font-bold text-white text-3xl sm:text-4xl tracking-tight leading-[1.1] max-w-xl"
            >
              What This System Can Do
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="font-body text-white/48 text-base leading-relaxed max-w-[500px]"
            >
              A full overview of the capabilities built into every {service.title} engagement.
            </motion.p>
          </motion.div>

          {/* Feature grid */}
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={stagger(0.07)}
          >
            {service.features.map((feature) => (
              <FeatureCard key={feature} text={feature} color={service.color} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════ BUSINESS IMPACT */}
      <section
        className="relative py-24 overflow-hidden"
        style={{ backgroundColor: '#111827' }}
      >
        <div
          aria-hidden="true"
          className="absolute -top-20 left-0 w-[420px] h-[420px] pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(6,182,212,0.09) 0%, transparent 65%)',
            filter: 'blur(72px)',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-16 right-0 w-[380px] h-[380px] pointer-events-none"
          style={{
            background: `radial-gradient(circle, ${service.color}0c 0%, transparent 65%)`,
            filter: 'blur(72px)',
          }}
        />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            className="flex flex-col items-center text-center gap-4 mb-14"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={stagger(0.1)}
          >
            <motion.div variants={fadeIn}>
              <SectionBadge>Business Impact</SectionBadge>
            </motion.div>
            <motion.h2
              variants={fadeUp}
              className="font-display font-bold text-white text-3xl sm:text-4xl tracking-tight leading-[1.1]"
            >
              Why Businesses Choose This
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="font-body text-white/48 text-base leading-relaxed max-w-[480px]"
            >
              Real outcomes — measurable time savings, reduced overhead, and revenue growth.
            </motion.p>
          </motion.div>

          {/* Benefits list */}
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={stagger(0.09)}
          >
            {service.benefits.map((benefit, i) => (
              <motion.div
                key={benefit}
                variants={slideLeft}
                className="flex items-start gap-4 p-5 rounded-2xl"
                style={{
                  background: 'rgba(255,255,255,0.025)',
                  border: '1px solid rgba(255,255,255,0.07)',
                }}
              >
                {/* Numbered badge */}
                <div
                  className="flex items-center justify-center w-10 h-10 rounded-xl shrink-0 font-display font-bold text-sm leading-none"
                  style={{
                    background: `${service.color}16`,
                    border: `1px solid ${service.color}30`,
                    color: service.color,
                  }}
                >
                  {String(i + 1).padStart(2, '0')}
                </div>
                <p className="font-body text-white/65 text-sm leading-relaxed pt-2">
                  {benefit}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═════════════════════════════════════════════════════ PROCESS */}
      <section
        className="relative py-24 overflow-hidden"
        style={{ backgroundColor: '#0A0A0A' }}
      >
        <GridOverlay />
        <div
          aria-hidden="true"
          className="absolute top-1/2 -translate-y-1/2 right-0 w-[420px] h-[600px] pointer-events-none"
          style={{
            background: `radial-gradient(circle, ${service.color}0c 0%, transparent 65%)`,
            filter: 'blur(80px)',
          }}
        />

        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            className="flex flex-col items-center text-center gap-4 mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={stagger(0.1)}
          >
            <motion.div variants={fadeIn}>
              <SectionBadge>How We Deliver</SectionBadge>
            </motion.div>
            <motion.h2
              variants={fadeUp}
              className="font-display font-bold text-white text-3xl sm:text-4xl tracking-tight leading-[1.1]"
            >
              Our Delivery Process
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="font-body text-white/48 text-base leading-relaxed max-w-[440px]"
            >
              A structured, fast engagement — from first call to live automation.
            </motion.p>
          </motion.div>

          {/* Timeline steps */}
          <motion.div
            className="relative flex flex-col"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={stagger(0.13)}
          >
            {/* Vertical connector line */}
            <div
              aria-hidden="true"
              className="absolute left-[1.55rem] top-12 bottom-12 w-px pointer-events-none"
              style={{
                background: `linear-gradient(to bottom, ${service.color}50, rgba(6,182,212,0.28), transparent)`,
              }}
            />

            {service.process.map((step) => (
              <motion.div
                key={step.step}
                variants={fadeUp}
                className="relative flex items-start gap-6 pb-10 last:pb-0"
              >
                {/* Step number */}
                <div
                  className="relative z-10 flex items-center justify-center w-[3.1rem] h-[3.1rem] rounded-2xl shrink-0 font-display font-bold text-base"
                  style={{
                    background: `${service.color}18`,
                    border: `1.5px solid ${service.color}48`,
                    color: service.color,
                    boxShadow: `0 0 22px ${service.color}18`,
                  }}
                >
                  {String(step.step).padStart(2, '0')}
                </div>

                {/* Step card */}
                <div
                  className="flex-1 p-5 rounded-2xl mt-0.5"
                  style={{
                    background: 'rgba(255,255,255,0.025)',
                    border: '1px solid rgba(255,255,255,0.07)',
                  }}
                >
                  <h3 className="font-display font-semibold text-white text-base mb-2 leading-snug">
                    {step.title}
                  </h3>
                  <p className="font-body text-white/50 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════ CTA */}
      <section
        className="relative py-28 overflow-hidden"
        style={{ backgroundColor: '#111827' }}
      >
        {/* Centered radial blend using service color + cyan */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(ellipse 55% 55% at 50% 50%, ${service.color}12 0%, rgba(6,182,212,0.06) 50%, transparent 75%)`,
          }}
        />
        <GridOverlay />

        <div className="relative z-10 max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            className="flex flex-col items-center gap-7"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={stagger(0.1)}
          >
            {/* Icon */}
            <motion.div
              variants={fadeIn}
              className="flex items-center justify-center w-14 h-14 rounded-2xl"
              style={{
                background: `${service.color}16`,
                border: `1px solid ${service.color}32`,
                boxShadow: `0 0 36px ${service.color}1c`,
              }}
            >
              <Icon className="w-6 h-6" style={{ color: service.color }} strokeWidth={1.5} />
            </motion.div>

            {/* Headline */}
            <motion.h2
              variants={fadeUp}
              className="font-display font-bold text-white text-3xl sm:text-4xl tracking-tight leading-[1.1]"
            >
              Ready to automate{' '}
              <br className="hidden sm:block" />
              <span className="gradient-text">{service.title}?</span>
            </motion.h2>

            {/* Body */}
            <motion.p
              variants={fadeUp}
              className="font-body text-white/50 text-base leading-relaxed max-w-md"
            >
              Let's map your workflows and build an AI automation system designed around your business.
            </motion.p>

            {/* Buttons */}
            <motion.div
              variants={fadeUp}
              className="flex flex-col sm:flex-row gap-3 w-full justify-center"
            >
              <a
                href={CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-full text-sm font-semibold font-body text-white bg-primary-500 hover:bg-primary-400 transition-all duration-200 glow"
              >
                Book a Free Strategy Call
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

    </div>
  )
}
