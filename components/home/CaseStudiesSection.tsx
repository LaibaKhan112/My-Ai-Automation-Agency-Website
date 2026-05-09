'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useInView, type Variants } from 'framer-motion'
import {
  ArrowUpRight,
  TrendingUp,
  Clock,
  DollarSign,
  Bot,
  Repeat,
  Users,
  Sparkles,
  Zap,
  ShieldCheck,
} from 'lucide-react'

// ── Types ─────────────────────────────────────────────────────────────────────

interface CaseStudy {
  id: number
  industry: string
  metric: string
  metricLabel: string
  description: string
  tags: string[]
  icon: React.ElementType
  accent: string
  accentAlt: string
}

interface Stat {
  label: string
  value: number
  suffix: string
  prefix?: string
}

// ── Data ──────────────────────────────────────────────────────────────────────

const CASE_STUDIES: CaseStudy[] = [
  {
    id: 1,
    industry: 'Ecommerce',
    metric: '80%',
    metricLabel: 'Time Saved',
    description:
      'Automated customer support, order tracking, abandoned cart follow-ups, and product recommendation flows for a scaling ecommerce brand.',
    tags: ['Shopify', 'OpenAI', 'n8n', 'Klaviyo'],
    icon: Clock,
    accent: '#A855F7',
    accentAlt: '#7C3AED',
  },
  {
    id: 2,
    industry: 'Real Estate',
    metric: '3.4×',
    metricLabel: 'Qualified Leads',
    description:
      'Built an AI lead qualification system that captured, scored, and routed hot prospects — then booked viewings automatically.',
    tags: ['CRM', 'WhatsApp', 'Calendar AI', 'Lead Scoring'],
    icon: TrendingUp,
    accent: '#06B6D4',
    accentAlt: '#0EA5E9',
  },
  {
    id: 3,
    industry: 'Healthcare Clinic',
    metric: '65%',
    metricLabel: 'Less Admin Work',
    description:
      'Appointment reminders, intake automation, missed-call follow-ups, and patient query handling — all running without staff involvement.',
    tags: ['Twilio', 'Google Sheets', 'Email', 'Calendar'],
    icon: ShieldCheck,
    accent: '#22D3EE',
    accentAlt: '#06B6D4',
  },
  {
    id: 4,
    industry: 'Marketing Agency',
    metric: '240+',
    metricLabel: 'Hours Saved / Month',
    description:
      'Automated reporting, client updates, lead enrichment, CRM entry, and recurring tasks across a full portfolio of client accounts.',
    tags: ['Airtable', 'Zapier', 'OpenAI', 'HubSpot'],
    icon: Bot,
    accent: '#818CF8',
    accentAlt: '#6366F1',
  },
  {
    id: 5,
    industry: 'Service Business',
    metric: '92%',
    metricLabel: 'Faster Response',
    description:
      'Launched an AI support assistant connected to FAQs, Gmail, and WhatsApp — answers customers instantly and escalates edge cases.',
    tags: ['Claude', 'Gmail', 'WhatsApp', 'RAG'],
    icon: Zap,
    accent: '#F472B6',
    accentAlt: '#EC4899',
  },
  {
    id: 6,
    industry: 'Online Education',
    metric: '$2.4M',
    metricLabel: 'Revenue Generated',
    description:
      'End-to-end automated onboarding, student support, payment reminders, and progress tracking for a fast-growing e-learning platform.',
    tags: ['Make.com', 'Airtable', 'Email', 'OpenAI'],
    icon: Sparkles,
    accent: '#34D399',
    accentAlt: '#10B981',
  },
]

const STATS: Stat[] = [
  { label: 'Clients Served',        value: 50,  suffix: '+' },
  { label: 'Revenue Generated',     value: 10,  suffix: 'M+', prefix: '$' },
  { label: 'Automations Deployed',  value: 200, suffix: '+' },
  { label: 'Client Retention',      value: 98,  suffix: '%' },
]

// ── Motion config ─────────────────────────────────────────────────────────────

const EASE = [0.22, 1, 0.36, 1] as const

const fadeUp: Variants = {
  hidden:  { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
}

const fadeIn: Variants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.5, ease: 'easeOut' as const } },
}

const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.06 } },
}

// ── CountUp ───────────────────────────────────────────────────────────────────

function CountUp({ stat, index }: { stat: Stat; index: number }) {
  const ref = useRef<HTMLDivElement | null>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [val, setVal] = useState(0)

  useEffect(() => {
    if (!inView) return
    let id: number
    const duration = 1800
    const start = performance.now()
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setVal(Math.round(stat.value * eased))
      if (p < 1) id = requestAnimationFrame(tick)
    }
    const t = setTimeout(() => { id = requestAnimationFrame(tick) }, index * 140)
    return () => { clearTimeout(t); cancelAnimationFrame(id) }
  }, [inView, stat.value, index])

  return (
    <motion.div
      ref={ref}
      variants={fadeUp}
      className="flex flex-col items-center gap-1 text-center"
    >
      <span className="font-body text-3xl sm:text-4xl font-bold tracking-tight text-white leading-none">
        {stat.prefix}{val}{stat.suffix}
      </span>
      <span className="font-body text-xs uppercase tracking-[0.15em] text-white/38 mt-1">
        {stat.label}
      </span>
    </motion.div>
  )
}

// ── Card ──────────────────────────────────────────────────────────────────────

function Card({ item }: { item: CaseStudy }) {
  const [hovered, setHovered] = useState(false)
  const Icon = item.icon

  return (
    <motion.article
      variants={fadeUp}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="group relative h-full"
    >
      {/* Outer glow on hover */}
      <div
        aria-hidden
        className="absolute inset-0 rounded-2xl transition-opacity duration-500 pointer-events-none"
        style={{
          boxShadow: hovered ? `0 0 60px ${item.accent}30, 0 0 120px ${item.accent}14` : 'none',
          opacity: hovered ? 1 : 0,
        }}
      />

      {/* Gradient border */}
      <div
        className="relative h-full rounded-2xl transition-all duration-500"
        style={{
          padding: '1px',
          background: hovered
            ? `linear-gradient(135deg, ${item.accent}, ${item.accentAlt}55, rgba(255,255,255,0.06))`
            : 'linear-gradient(135deg, rgba(255,255,255,0.10), rgba(255,255,255,0.03))',
        }}
      >
        {/* Card body */}
        <div
          className="relative h-full overflow-hidden rounded-2xl flex flex-col"
          style={{
            background: 'linear-gradient(160deg, #141414 0%, #0c0c0c 100%)',
          }}
        >
          {/* Top accent bar */}
          <div
            className="h-[3px] w-full shrink-0 transition-opacity duration-300"
            style={{
              background: `linear-gradient(90deg, ${item.accent}, ${item.accentAlt})`,
              opacity: hovered ? 1 : 0.45,
            }}
          />

          {/* Ambient glow blob */}
          <div
            aria-hidden
            className="absolute -right-16 -top-16 h-44 w-44 rounded-full pointer-events-none transition-opacity duration-500"
            style={{
              background: `radial-gradient(circle, ${item.accent}20 0%, transparent 70%)`,
              filter: 'blur(24px)',
              opacity: hovered ? 1 : 0.5,
            }}
          />

          {/* Dot grid */}
          <div
            aria-hidden
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.055) 1px, transparent 1px)`,
              backgroundSize: '28px 28px',
              opacity: 0.7,
            }}
          />

          <div className="relative z-10 flex flex-col flex-1 p-6 sm:p-7">
            {/* Industry + icon */}
            <div className="flex items-center justify-between gap-3">
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-body text-xs font-semibold"
                style={{
                  background: `${item.accent}14`,
                  border: `1px solid ${item.accent}30`,
                  color: item.accent,
                }}
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: item.accent }}
                />
                {item.industry}
              </span>

              <motion.div
                animate={hovered ? { rotate: 0, scale: 1.1 } : { rotate: -6, scale: 1 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="flex h-9 w-9 items-center justify-center rounded-xl shrink-0"
                style={{
                  background: `${item.accent}14`,
                  border: `1px solid ${item.accent}28`,
                }}
              >
                <Icon className="h-4 w-4" style={{ color: item.accent }} strokeWidth={1.8} />
              </motion.div>
            </div>

            {/* Metric — hero number */}
            <div className="mt-8 mb-1">
              <p
                className="font-body leading-none tracking-tight font-bold text-4xl lg:text-[2.8rem]"
                style={{
                  background: `linear-gradient(125deg, #ffffff 20%, ${item.accent} 65%, ${item.accentAlt} 100%)`,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                {item.metric}
              </p>
              <p
                className="mt-2.5 font-body text-[0.65rem] uppercase tracking-[0.2em] font-semibold"
                style={{ color: `${item.accent}99` }}
              >
                {item.metricLabel}
              </p>
            </div>

            {/* Divider */}
            <div
              className="my-5 h-px w-full"
              style={{ background: 'linear-gradient(90deg, rgba(255,255,255,0.07), transparent)' }}
            />

            {/* Description */}
            <p className="font-body text-sm leading-relaxed text-white/50 flex-1">
              {item.description}
            </p>

            {/* Tags */}
            <div className="mt-5 flex flex-wrap gap-1.5">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-body text-[0.65rem] font-medium text-white/38"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Read More */}
            <div
              className="mt-6 pt-4 border-t"
              style={{ borderColor: 'rgba(255,255,255,0.06)' }}
            >
              <span
                className="inline-flex items-center gap-1.5 font-body text-sm font-semibold cursor-pointer transition-colors duration-200"
                style={{ color: hovered ? item.accent : 'rgba(255,255,255,0.40)' }}
              >
                Read Case Study
                <motion.span
                  animate={hovered ? { x: 3, y: -3 } : { x: 0, y: 0 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                >
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
                </motion.span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  )
}

// ── Section ───────────────────────────────────────────────────────────────────

export default function CaseStudiesSection() {
  return (
    <section
      id="case-studies"
      className="relative overflow-hidden py-24 lg:py-32"
      style={{ backgroundColor: '#0A0A0A' }}
    >
      {/* Background ambience */}
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <div
          className="absolute -top-40 left-1/2 -translate-x-1/2 h-[700px] w-[900px]"
          style={{
            background:
              'radial-gradient(ellipse, rgba(124,58,237,0.13) 0%, rgba(6,182,212,0.05) 45%, transparent 70%)',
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
        {/* Subtle dot grid over whole section */}
        <div
          className="absolute inset-0 opacity-[0.22]"
          style={{
            backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.12) 1px, transparent 1px)`,
            backgroundSize: '48px 48px',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 md:px-12 lg:px-16">

        {/* ── Header ── */}
        <motion.div
          className="mx-auto max-w-2xl text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={stagger}
        >
          <motion.div variants={fadeIn}>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 font-body text-xs font-medium tracking-widest text-white/55 uppercase backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-br from-purple-500 to-cyan-400" />
              Results &amp; Case Studies
            </span>
          </motion.div>

          <motion.h2
            variants={fadeUp}
            className="mt-5 font-display text-3xl sm:text-4xl lg:text-[3.2rem] font-bold leading-[1.08] tracking-tight text-white"
          >
            Real Results,{' '}
            <span className="gradient-text">Real Businesses</span>
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="mt-5 font-body text-base leading-relaxed text-white/44"
          >
            Practical AI automation systems built to cut manual work, accelerate
            revenue, and run silently in the background — 24/7.
          </motion.p>
        </motion.div>

        {/* ── Stats strip ── */}
        <motion.div
          className="relative mt-14 rounded-2xl overflow-hidden"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={stagger}
          style={{
            background: 'linear-gradient(135deg, rgba(255,255,255,0.04), rgba(255,255,255,0.015))',
            border: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          {/* Strip inner glow */}
          <div
            aria-hidden
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(90deg, rgba(124,58,237,0.06) 0%, transparent 40%, rgba(6,182,212,0.06) 100%)',
            }}
          />

          <div className="relative grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/[0.06]">
            {STATS.map((stat, i) => (
              <div key={stat.label} className="py-8 px-6 sm:px-8">
                <CountUp stat={stat} index={i} />
              </div>
            ))}
          </div>
        </motion.div>

        {/* ── Cards ── */}
        <motion.div
          className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={stagger}
        >
          {CASE_STUDIES.map((item) => (
            <Card key={item.id} item={item} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
