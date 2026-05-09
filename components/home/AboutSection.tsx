'use client'

import { motion, cubicBezier, type Variants } from 'framer-motion'
import {
  Brain, Zap, HeartHandshake, BadgeCheck,
  Network, Workflow, Cpu, Bot,
  ShoppingCart, Mail, FileSpreadsheet,
  MessageCircle, Camera, Users,
  LayoutGrid, CalendarDays,
} from 'lucide-react'

// ─── Shared easing ───────────────────────────────────────────────────────────

const ease = cubicBezier(0.22, 1, 0.36, 1)

// ─── Left-side animation variants ────────────────────────────────────────────

const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.55, ease: 'easeOut' as const } },
}

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease } },
}

const slideLeft: Variants = {
  hidden: { opacity: 0, x: -28 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.65, ease } },
}

// ─── Feature data ─────────────────────────────────────────────────────────────

const FEATURES = [
  {
    icon: Brain,
    title: 'Custom AI Solutions',
    desc: 'Every workflow is engineered from scratch around your unique operations — no templates, no shortcuts.',
  },
  {
    icon: Zap,
    title: 'Fast Delivery',
    desc: 'From discovery to go-live in days, not months. We move fast and iterate alongside you.',
  },
  {
    icon: HeartHandshake,
    title: 'Ongoing Support',
    desc: 'Post-launch monitoring and dedicated care keep your automations running at peak performance.',
  },
  {
    icon: BadgeCheck,
    title: '100% Satisfaction',
    desc: "We refine until it's exactly right. Your success is the only metric we care about.",
  },
]

// ─── Tool-node data (hub-and-spoke diagram, 460 × 420 viewBox) ───────────────
//
//   Positions are the center-point of each node card in the 460×420 viewport.
//   Cards are 72px wide × 52px tall, so half-extents are 36px / 26px.
//   The connector lines are drawn from the engine center (230, 210) to each node.

const NODES = [
  // ── Top row ──────────────────────────────────────────────────────────
  { id: 'n8n',       name: 'n8n',           icon: Workflow,       color: '#EF6322', x: 76,  y: 46  },
  { id: 'openai',    name: 'OpenAI',         icon: Cpu,            color: '#10A37F', x: 230, y: 26  },
  { id: 'claude',    name: 'Claude',         icon: Bot,            color: '#D97706', x: 384, y: 46  },
  // ── Left column ──────────────────────────────────────────────────────
  { id: 'shopify',   name: 'Shopify',        icon: ShoppingCart,   color: '#96BF48', x: 36,  y: 148 },
  { id: 'gmail',     name: 'Gmail',          icon: Mail,           color: '#EA4335', x: 36,  y: 218 },
  { id: 'sheets',    name: 'G. Sheets',      icon: FileSpreadsheet,color: '#34A853', x: 36,  y: 288 },
  // ── Right column ─────────────────────────────────────────────────────
  { id: 'whatsapp',  name: 'WhatsApp',       icon: MessageCircle,  color: '#25D366', x: 424, y: 148 },
  { id: 'instagram', name: 'Instagram',      icon: Camera,         color: '#E1306C', x: 424, y: 218 },
  { id: 'hubspot',   name: 'HubSpot',        icon: Users,          color: '#FF7A59', x: 424, y: 288 },
  // ── Bottom row ───────────────────────────────────────────────────────
  { id: 'zapier',    name: 'Zapier',         icon: Zap,            color: '#FF4A00', x: 76,  y: 382 },
  { id: 'airtable',  name: 'Airtable',       icon: LayoutGrid,     color: '#18BFFF', x: 230, y: 398 },
  { id: 'calendar',  name: 'Calendar',       icon: CalendarDays,   color: '#4285F4', x: 384, y: 382 },
]

// Engine card center in the 460×420 viewBox
const CX = 230
const CY = 210

// ─── Component ───────────────────────────────────────────────────────────────

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative py-24 lg:py-24 overflow-hidden"
      style={{ backgroundColor: '#111827' }}
    >
      {/* ── Atmospheric glows ──────────────────────────────────────────────── */}
      <div
        aria-hidden="true"
        className="absolute -top-24 right-0 w-[520px] h-[520px] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(124,58,237,0.14) 0%, transparent 68%)',
          filter: 'blur(80px)',
        }}
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-24 -left-20 w-[420px] h-[420px] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(6,182,212,0.10) 0%, transparent 68%)',
          filter: 'blur(80px)',
        }}
      />

      {/* ── Content ────────────────────────────────────────────────────────── */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 md:px-12 lg:px-16">
        <div className="grid lg:grid-cols-2 gap-4 lg:gap-12 items-center">

          {/* ── Left column ──────────────────────────────────────────────── */}
          <motion.div
            className="flex flex-col gap-7"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
            }}
          >
            {/* Badge */}
            <motion.div variants={fadeIn}>
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-white/10 bg-white/[0.04] backdrop-blur-sm w-fit">
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ background: 'linear-gradient(135deg, #7C3AED, #06B6D4)' }}
                />
                <span className="text-sm font-medium font-body text-white/65 tracking-wide">
                  Who We Are
                </span>
              </div>
            </motion.div>

            {/* Headline */}
            <motion.h2
              variants={fadeUp}
              className="font-display font-bold text-white leading-[1.1] tracking-tight text-3xl sm:text-4xl lg:text-[2.6rem]"
            >
              We help Businesses{' '}
              <br className="hidden sm:block" />
              <span className="gradient-text">with Intelligent</span>
              {' '}Automation
            </motion.h2>

            {/* Paragraph */}
            <motion.p
              variants={fadeUp}
              className="font-body text-white/55 leading-relaxed text-base max-w-[500px]"
            >
              ElanorAI is an AI automation agency that designs and deploys custom
              workflows for businesses ready to operate at scale. From lead generation
              to customer support, we automate the repetitive so your team can focus
              on what truly moves the needle.
            </motion.p>

            {/* Feature cards */}
            <motion.div
              className="flex flex-col gap-3"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.09 } },
              }}
            >
              {FEATURES.map((f) => (
                <motion.div
                  key={f.title}
                  variants={slideLeft}
                  className="group flex items-start gap-4 p-4 rounded-xl border border-white/[0.07] bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/[0.13] transition-all duration-300"
                >
                  <div
                    className="shrink-0 flex items-center justify-center w-10 h-10 rounded-lg transition-all duration-300 group-hover:scale-110"
                    style={{
                      background: 'rgba(124,58,237,0.16)',
                      border: '1px solid rgba(124,58,237,0.28)',
                    }}
                  >
                    <f.icon className="w-5 h-5 text-purple-400" strokeWidth={1.75} />
                  </div>
                  <div className="min-w-0">
                    <p className="font-body font-semibold text-white text-sm mb-0.5 leading-snug">
                      {f.title}
                    </p>
                    <p className="font-body text-white/45 text-sm leading-snug">
                      {f.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* ── Right column — AI Automation Stack diagram ───────────────── */}
          <motion.div
            className="relative flex items-center justify-center"
            initial={{ opacity: 0, x: 48 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1], delay: 0.18 }}
          >
            {/* Floating wrapper */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 7.5, ease: 'easeInOut', repeat: Infinity }}
              className="relative w-full max-w-[460px] mx-auto"
            >

              {/* ── Desktop diagram ─────────────────────────────────────── */}
              <div
                className="hidden sm:block relative w-full overflow-visible"
                style={{ aspectRatio: '460 / 420' }}
              >
                {/* Grid background */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 rounded-2xl"
                  style={{
                    backgroundImage: `
                      linear-gradient(rgba(124,58,237,0.055) 1px, transparent 1px),
                      linear-gradient(90deg, rgba(124,58,237,0.055) 1px, transparent 1px)
                    `,
                    backgroundSize: '38px 38px',
                  }}
                />

                {/* Center radial glow */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'radial-gradient(ellipse 52% 48% at 50% 50%, rgba(124,58,237,0.18) 0%, rgba(6,182,212,0.08) 58%, transparent 76%)',
                  }}
                />

                {/* ── SVG: connector lines + endpoint dots ─────────────── */}
                <svg
                  viewBox="0 0 460 420"
                  className="absolute inset-0 w-full h-full"
                  style={{ zIndex: 2 }}
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="aboutLineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.45" />
                      <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.45" />
                    </linearGradient>
                  </defs>

                  {/* Lines */}
                  {NODES.map((node, i) => (
                    <motion.line
                      key={`line-${node.id}`}
                      x1={CX} y1={CY}
                      x2={node.x} y2={node.y}
                      stroke="url(#aboutLineGrad)"
                      strokeWidth="1"
                      strokeDasharray="5 4"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 + i * 0.04, duration: 0.5 }}
                    />
                  ))}

                  {/* Endpoint dots — one per node */}
                  {NODES.map((node, i) => (
                    <motion.circle
                      key={`dot-${node.id}`}
                      cx={node.x}
                      cy={node.y}
                      r="3"
                      fill={node.color}
                      fillOpacity="0.55"
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.65 + i * 0.04, duration: 0.35 }}
                    />
                  ))}

                  {/* Center dot */}
                  <motion.circle
                    cx={CX} cy={CY} r="4"
                    fill="rgba(124,58,237,0.55)"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3, duration: 0.4 }}
                  />
                </svg>

                {/* ── Central engine card ───────────────────────────────── */}
                <motion.div
                  className="absolute z-10"
                  style={{
                    left: `${(CX / 460) * 100}%`,
                    top: `${(CY / 420) * 100}%`,
                    transform: 'translate(-50%, -50%)',
                  }}
                  initial={{ opacity: 0, scale: 0.7 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.28, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                >
                  {/* Outer pulse ring */}
                  <motion.div
                    aria-hidden="true"
                    className="absolute -inset-3 rounded-[22px] pointer-events-none"
                    style={{ border: '1px solid rgba(124,58,237,0.3)' }}
                    animate={{ opacity: [0.3, 0.8, 0.3] }}
                    transition={{ duration: 2.8, ease: 'easeInOut', repeat: Infinity }}
                  />

                  <div
                    className="relative flex flex-col items-center gap-2.5 text-center px-5 py-4 rounded-2xl"
                    style={{
                      width: '180px',
                      background:
                        'linear-gradient(145deg, rgba(124,58,237,0.26) 0%, rgba(6,182,212,0.12) 100%)',
                      border: '1px solid rgba(124,58,237,0.50)',
                      boxShadow:
                        '0 0 28px rgba(124,58,237,0.32), 0 0 8px rgba(6,182,212,0.15), inset 0 1px 0 rgba(255,255,255,0.09)',
                    }}
                  >
                    {/* Icon */}
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                      style={{
                        background:
                          'linear-gradient(135deg, rgba(124,58,237,0.45) 0%, rgba(6,182,212,0.25) 100%)',
                        border: '1px solid rgba(124,58,237,0.55)',
                      }}
                    >
                      <Network className="w-5 h-5 text-purple-300" strokeWidth={1.5} />
                    </div>

                    {/* Title */}
                    <div>
                      <p className="font-display font-bold text-white text-sm leading-none">
                        ElanorAI
                      </p>
                      <p className="font-body text-white/45 text-[0.6rem] mt-1 leading-tight">
                        Automation Engine
                      </p>
                    </div>

                    {/* Status */}
                    <div className="flex items-center gap-1.5">
                      <span className="relative flex h-1.5 w-1.5 shrink-0">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      </span>
                      <span className="font-body text-emerald-400/75 text-[0.58rem] tracking-wide">
                        Active
                      </span>
                    </div>
                  </div>
                </motion.div>

                {/* ── Tool nodes ───────────────────────────────────────── */}
                {NODES.map((node, i) => {
                  const Icon = node.icon
                  return (
                    <motion.div
                      key={node.id}
                      className="absolute z-10"
                      style={{
                        left: `${(node.x / 460) * 100}%`,
                        top: `${(node.y / 420) * 100}%`,
                        transform: 'translate(-50%, -50%)',
                      }}
                      initial={{ opacity: 0, scale: 0.6 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.52 + i * 0.07, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      whileHover={{ scale: 1.14, zIndex: 20 }}
                    >
                      <div
                        className="flex flex-col items-center gap-1.5 px-2 py-2 rounded-xl cursor-default transition-shadow duration-300"
                        style={{
                          width: '72px',
                          background: `color-mix(in srgb, ${node.color} 8%, transparent)`,
                          border: `1px solid ${node.color}35`,
                          backdropFilter: 'blur(8px)',
                          boxShadow: `0 0 12px ${node.color}18`,
                        }}
                      >
                        {/* Icon badge */}
                        <div
                          className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                          style={{
                            background: `${node.color}22`,
                            border: `1px solid ${node.color}45`,
                          }}
                        >
                          <Icon
                            className="w-4 h-4"
                            style={{ color: node.color }}
                            strokeWidth={1.75}
                          />
                        </div>
                        {/* Label */}
                        <span
                          className="font-body text-white/60 text-center leading-tight"
                          style={{ fontSize: '0.56rem' }}
                        >
                          {node.name}
                        </span>
                      </div>
                    </motion.div>
                  )
                })}
              </div>

              {/* ── Mobile fallback — wrapped badge chips ────────────────── */}
              <div className="sm:hidden flex flex-wrap gap-2 justify-center pt-4">
                {/* Engine label */}
                <div
                  className="w-full flex justify-center mb-3"
                >
                  <div
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full"
                    style={{
                      background: 'rgba(124,58,237,0.18)',
                      border: '1px solid rgba(124,58,237,0.45)',
                    }}
                  >
                    <Network className="w-4 h-4 text-purple-400" strokeWidth={1.5} />
                    <span className="font-display font-semibold text-white text-sm">
                      ElanorAI Automation Engine
                    </span>
                  </div>
                </div>

                {NODES.map((node, i) => {
                  const Icon = node.icon
                  return (
                    <motion.div
                      key={node.id}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.08 + i * 0.05, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-full"
                      style={{
                        background: `${node.color}10`,
                        border: `1px solid ${node.color}28`,
                      }}
                    >
                      <Icon
                        className="w-3.5 h-3.5 shrink-0"
                        style={{ color: node.color }}
                        strokeWidth={2}
                      />
                      <span className="font-body text-white/60 text-xs">{node.name}</span>
                    </motion.div>
                  )
                })}
              </div>

            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
