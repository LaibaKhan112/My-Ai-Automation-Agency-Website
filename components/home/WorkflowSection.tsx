'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence, cubicBezier, type Variants } from 'framer-motion'
import {
  Search, Brain, Cpu, Network, ShieldCheck, Zap,
  type LucideIcon,
} from 'lucide-react'

const EASE = cubicBezier(0.22, 1, 0.36, 1)

// ── Types ─────────────────────────────────────────────────────────────────────

interface Stage {
  id: string
  step: string
  label: string
  icon: LucideIcon
  color: string
  desc: string
}

interface Tech {
  name: string
  color: string
}

// ── Data ──────────────────────────────────────────────────────────────────────

const STAGES: Stage[] = [
  {
    id: 'discover', step: '01', label: 'Discover',
    icon: Search, color: '#7C3AED',
    desc: 'We analyze your current workflows, tools, bottlenecks, and repetitive tasks.',
  },
  {
    id: 'strategy', step: '02', label: 'Strategy',
    icon: Brain, color: '#9333EA',
    desc: 'We map the best automation opportunities and design a clear AI workflow plan.',
  },
  {
    id: 'build', step: '03', label: 'Build',
    icon: Cpu, color: '#06B6D4',
    desc: 'We create your custom AI system using tools like n8n, OpenAI, Claude, CRM, email, and business apps.',
  },
  {
    id: 'connect', step: '04', label: 'Connect',
    icon: Network, color: '#0EA5E9',
    desc: 'We integrate with Shopify, Gmail, WhatsApp, Google Sheets, HubSpot, Airtable, and Calendar.',
  },
  {
    id: 'test', step: '05', label: 'Test',
    icon: ShieldCheck, color: '#A855F7',
    desc: 'We test every workflow, trigger, condition, and response before going live.',
  },
  {
    id: 'launch', step: '06', label: 'Launch & Optimize',
    icon: Zap, color: '#22D3EE',
    desc: 'Your automation goes live, and we continuously improve it based on real business usage.',
  },
]

const TECH: Tech[] = [
  { name: 'OpenAI',         color: '#10A37F' },
  { name: 'Claude',         color: '#D97706' },
  { name: 'n8n',            color: '#EF6322' },
  { name: 'Make.com',       color: '#7C3AED' },
  { name: 'Zapier',         color: '#FF4A00' },
  { name: 'Airtable',       color: '#18BFFF' },
  { name: 'HubSpot',        color: '#FF7A59' },
  { name: 'Shopify',        color: '#96BF48' },
  { name: 'Gmail',          color: '#EA4335' },
  { name: 'WhatsApp',       color: '#25D366' },
  { name: 'Google Sheets',  color: '#34A853' },
  { name: 'Calendar',       color: '#4285F4' },
]

// ── Orbital geometry ──────────────────────────────────────────────────────────
// viewBox is 0–100, center at (50,50), radius 37 units

const ORBIT_R = 37

const NODE_POSITIONS = STAGES.map((_, i) => {
  const angle = (i / STAGES.length) * Math.PI * 2 - Math.PI / 2
  return {
    left: 50 + ORBIT_R * Math.cos(angle),
    top:  50 + ORBIT_R * Math.sin(angle),
  }
})

// ── Variants ──────────────────────────────────────────────────────────────────

const fadeIn: Variants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.5, ease: 'easeOut' as const } },
}

const fadeUp: Variants = {
  hidden:  { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.72, ease: EASE } },
}

const slideLeft: Variants = {
  hidden:  { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: EASE } },
}

// ── OrbitalDiagram ────────────────────────────────────────────────────────────

function OrbitalDiagram({
  activeId,
  onSelect,
}: {
  activeId: string
  onSelect: (id: string) => void
}) {
  const activeStage = STAGES.find((s) => s.id === activeId)!
  const ActiveIcon = activeStage.icon

  return (
    <div className="relative w-full aspect-square max-w-[560px] mx-auto select-none flex items-center justify-center">

      {/* Central radial glow */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 68% 68% at 50% 50%, rgba(124,58,237,0.16) 0%, rgba(6,182,212,0.07) 52%, transparent 72%)',
        }}
      />

      {/* SVG layer — rings + connection lines */}
      <svg
        viewBox="0 0 100 100"
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <linearGradient id="wfLineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%"   stopColor="#7C3AED" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.4" />
          </linearGradient>
        </defs>

        {/* Outermost faint ring */}
        <circle
          cx="50" cy="50" r="47"
          fill="none"
          stroke="rgba(255,255,255,0.03)"
          strokeWidth="0.2"
        />

        {/* Primary orbit ring — marching ants */}
        <motion.circle
          cx="50" cy="50" r={ORBIT_R}
          fill="none"
          stroke="rgba(124,58,237,0.22)"
          strokeWidth="0.3"
          strokeDasharray="2 3"
          animate={{ strokeDashoffset: [0, -20] }}
          transition={{ duration: 12, ease: 'linear', repeat: Infinity }}
        />

        {/* Inner decorative ring */}
        <motion.circle
          cx="50" cy="50" r="18"
          fill="none"
          stroke="rgba(6,182,212,0.13)"
          strokeWidth="0.25"
          strokeDasharray="1.5 4"
          animate={{ strokeDashoffset: [0, 15] }}
          transition={{ duration: 20, ease: 'linear', repeat: Infinity }}
        />

        {/* Connection lines — center to each node */}
        {NODE_POSITIONS.map((pos, i) => {
          const stage  = STAGES[i]
          const active = stage.id === activeId
          return (
            <motion.line
              key={stage.id}
              x1="50" y1="50"
              x2={pos.left} y2={pos.top}
              stroke={active ? stage.color : 'url(#wfLineGrad)'}
              strokeWidth={active ? '0.45' : '0.18'}
              strokeOpacity={active ? 0.72 : 0.28}
              strokeDasharray={active ? undefined : '1.5 3'}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 + i * 0.07, duration: 0.55 }}
            />
          )
        })}

        {/* Center pulse dot */}
        <motion.circle
          cx="50" cy="50" r="1.4"
          fill="rgba(124,58,237,0.75)"
          animate={{ r: [1.4, 2.0, 1.4], opacity: [0.75, 1, 0.75] }}
          transition={{ duration: 2.6, ease: 'easeInOut', repeat: Infinity }}
        />
      </svg>

      {/* Center engine card */}
      <div
        className="absolute z-10"
        style={{ left: '50%', top: '50%', transform: 'translate(-50%, -50%)' }}
      >
        {/* Pulse rings */}
        <motion.div
          aria-hidden
          className="absolute rounded-full pointer-events-none"
          style={{ inset: '-14px', border: '1px solid rgba(124,58,237,0.28)' }}
          animate={{ opacity: [0.28, 0.65, 0.28], scale: [1, 1.06, 1] }}
          transition={{ duration: 2.8, ease: 'easeInOut', repeat: Infinity }}
        />
        <motion.div
          aria-hidden
          className="absolute rounded-full pointer-events-none"
          style={{ inset: '-24px', border: '1px solid rgba(124,58,237,0.1)' }}
          animate={{ opacity: [0.1, 0.32, 0.1], scale: [1, 1.04, 1] }}
          transition={{ duration: 3.6, ease: 'easeInOut', repeat: Infinity, delay: 0.5 }}
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={activeId}
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center gap-2 text-center px-4 py-4 rounded-2xl"
            style={{
              width: '148px',
              background:
                'linear-gradient(145deg, rgba(124,58,237,0.22) 0%, rgba(6,182,212,0.08) 100%)',
              border: `1px solid ${activeStage.color}42`,
              boxShadow: `0 0 28px ${activeStage.color}22, 0 0 8px rgba(6,182,212,0.07), inset 0 1px 0 rgba(255,255,255,0.08)`,
            }}
          >
            {/* Stage icon */}
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
              style={{
                background: `${activeStage.color}1E`,
                border:     `1px solid ${activeStage.color}3C`,
              }}
            >
              <ActiveIcon
                className="w-4 h-4"
                style={{ color: activeStage.color }}
                strokeWidth={1.75}
              />
            </div>

            {/* Step number */}
            <p
              className="font-body text-[0.58rem] uppercase tracking-[0.15em] leading-none"
              style={{ color: activeStage.color }}
            >
              Step {activeStage.step}
            </p>

            {/* Stage name */}
            <p className="font-display font-bold text-white text-[0.78rem] leading-tight -mt-0.5">
              {activeStage.label}
            </p>

            {/* Description */}
            <p className="font-body text-white/40 text-[0.57rem] leading-snug line-clamp-3">
              {activeStage.desc}
            </p>

            {/* Footer */}
            <div
              className="mt-0.5 pt-1.5 w-full"
              style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
            >
              <p className="font-body text-white/20 text-[0.5rem] tracking-widest uppercase">
                ElanorAI Engine
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Orbital nodes */}
      {STAGES.map((stage, i) => {
        const pos      = NODE_POSITIONS[i]
        const Icon     = stage.icon
        const isActive = stage.id === activeId

        return (
          <motion.button
  key={stage.id}
  className="absolute z-20 flex flex-col items-center cursor-pointer"
  style={{
    left: `${pos.left}%`,
    top: `${pos.top}%`,
  }}
  initial={{ opacity: 0, scale: 0.5, x: '-50%', y: '-50%' }}
  whileInView={{ opacity: 1, scale: 1, x: '-50%', y: '-50%' }}
  viewport={{ once: true }}
  transition={{ delay: 0.35 + i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
  onClick={() => onSelect(stage.id)}
  whileHover={{ scale: 1.1, x: '-50%', y: '-50%' }}
  aria-label={`Step ${stage.step}: ${stage.label}`}
>
            {/* Active pulse ring */}
            {isActive && (
              <motion.div
                aria-hidden
                className="absolute rounded-full pointer-events-none"
                style={{ inset: '-7px', border: `1.5px solid ${stage.color}55` }}
                animate={{ opacity: [0.4, 0.9, 0.4], scale: [1, 1.18, 1] }}
                transition={{ duration: 2.0, ease: 'easeInOut', repeat: Infinity }}
              />
            )}

            {/* Node card */}
            <div
              className="flex flex-col items-center gap-1.5 px-2 py-2.5 rounded-xl transition-all duration-300"
              style={{
                width:        '68px',
                background:   isActive ? `${stage.color}1E` : 'rgba(255,255,255,0.03)',
                border:       `1px solid ${isActive ? stage.color + '50' : 'rgba(255,255,255,0.09)'}`,
                backdropFilter: 'blur(8px)',
                boxShadow:    isActive
                  ? `0 0 18px ${stage.color}28, 0 0 6px ${stage.color}10`
                  : '0 2px 8px rgba(0,0,0,0.22)',
              }}
            >
              <span
                className="font-body uppercase leading-none"
                style={{
                  fontSize: '0.48rem',
                  letterSpacing: '0.12em',
                  color: isActive ? stage.color : 'rgba(255,255,255,0.28)',
                }}
              >
                {stage.step}
              </span>

              <div
                className="w-7 h-7 rounded-lg flex items-center justify-center"
                style={{
                  background: isActive ? `${stage.color}25` : `${stage.color}0E`,
                  border:     `1px solid ${stage.color}${isActive ? '42' : '18'}`,
                }}
              >
                <Icon
                  className="w-3.5 h-3.5"
                  style={{ color: isActive ? stage.color : `${stage.color}88` }}
                  strokeWidth={1.75}
                />
              </div>

              <span
                className="font-body text-center leading-tight"
                style={{
                  fontSize: '0.5rem',
                  color:    isActive ? 'rgba(255,255,255,0.85)' : 'rgba(255,255,255,0.42)',
                  maxWidth: '62px',
                }}
              >
                {stage.label}
              </span>
            </div>
          </motion.button>
        )
      })}
    </div>
  )
}

// ── TechGrid ──────────────────────────────────────────────────────────────────

function TechGrid() {
  const [hovered, setHovered] = useState<string | null>(null)

  return (
    <motion.div
      className="flex flex-wrap gap-2.5 justify-center"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-40px' }}
      variants={{
        hidden:   {},
        visible:  { transition: { staggerChildren: 0.055, delayChildren: 0.1 } },
      }}
    >
      {TECH.map((tech) => {
        const isHov = hovered === tech.name
        return (
          <motion.div
            key={tech.name}
            variants={{
              hidden:  { opacity: 0, y: 14, scale: 0.88 },
              visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.48, ease: [0.22, 1, 0.36, 1] } },
            }}
            whileHover={{ scale: 1.07, transition: { type: 'spring', stiffness: 320, damping: 22 } }}
            onHoverStart={() => setHovered(tech.name)}
            onHoverEnd={() => setHovered(null)}
            className="px-4 py-2 rounded-xl cursor-default"
            style={{
              background:   isHov ? `${tech.color}14` : 'rgba(255,255,255,0.03)',
              border:       `1px solid ${isHov ? tech.color + '40' : 'rgba(255,255,255,0.08)'}`,
              backdropFilter: 'blur(8px)',
              boxShadow:    isHov ? `0 0 18px ${tech.color}1C` : 'none',
              transition:   'background 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease',
            }}
          >
            <span
              className="font-body text-xs font-medium"
              style={{ color: isHov ? 'rgba(255,255,255,0.82)' : 'rgba(255,255,255,0.48)' }}
            >
              {tech.name}
            </span>
          </motion.div>
        )
      })}
    </motion.div>
  )
}

// ── WorkflowSection ───────────────────────────────────────────────────────────

export default function WorkflowSection() {
  const [activeId, setActiveId] = useState<string>('discover')

  // Auto-cycle every 4 s; clicking any node resets the timer
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveId((prev) => {
        const idx = STAGES.findIndex((s) => s.id === prev)
        return STAGES[(idx + 1) % STAGES.length].id
      })
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section
      id="how-it-works"
      className="relative py-24 lg:py-32 overflow-hidden"
      style={{ backgroundColor: '#111827' }}
    >

      {/* Atmospheric glows */}
      <div
        aria-hidden
        className="absolute -top-28 -left-20 w-[600px] h-[600px] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(124,58,237,0.13) 0%, transparent 65%)',
          filter: 'blur(88px)',
        }}
      />
      <div
        aria-hidden
        className="absolute -bottom-28 right-0 w-[520px] h-[520px] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(6,182,212,0.09) 0%, transparent 65%)',
          filter: 'blur(80px)',
        }}
      />

      {/* Subtle grid */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(124,58,237,0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(124,58,237,0.05) 1px, transparent 1px)
          `,
          backgroundSize: '64px 64px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 md:px-12 lg:px-16">

        {/* ── Two-column layout ──────────────────────────────────────────────── */}
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-10 items-center">

          {/* ── Left: text + step list ─────────────────────────────────────── */}
          <motion.div
            className="flex flex-col gap-7"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={{
              hidden:  {},
              visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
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
                  How It Works
                </span>
              </div>
            </motion.div>

            {/* Headline */}
            <motion.h2
              variants={fadeUp}
              className="font-display font-bold text-white leading-[1.1] tracking-tight text-3xl sm:text-4xl lg:text-[2.6rem]"
            >
              From Manual Work to{' '}
              <br className="hidden sm:block" />
              <span className="gradient-text">Intelligent Automation</span>
            </motion.h2>

            {/* Subheading */}
            <motion.p
              variants={fadeUp}
              className="font-body text-white/50 text-base lg:text-[1.05rem] leading-relaxed max-w-[500px]"
            >
              We identify repetitive tasks, design the right AI workflow, connect your
              tools, test the system, and launch automations that work continuously in
              the background.
            </motion.p>

            {/* Step list — desktop only */}
            <motion.div
              className="hidden lg:flex flex-col gap-1.5"
              variants={{
                hidden:  {},
                visible: { transition: { staggerChildren: 0.07 } },
              }}
            >
              {STAGES.map((stage) => {
                const Icon     = stage.icon
                const isActive = stage.id === activeId
                return (
                  <motion.button
                    key={stage.id}
                    variants={slideLeft}
                    onClick={() => setActiveId(stage.id)}
                    className="group flex items-center gap-3 p-2.5 rounded-xl text-left w-full transition-all duration-300"
                    style={{
                      background: isActive ? `${stage.color}0E` : 'transparent',
                      border:     `1px solid ${isActive ? stage.color + '30' : 'rgba(255,255,255,0.04)'}`,
                    }}
                  >
                    {/* Icon badge */}
                    <div
                      className="flex items-center justify-center w-8 h-8 rounded-lg shrink-0 transition-all duration-300"
                      style={{
                        background: isActive ? `${stage.color}1E` : 'rgba(255,255,255,0.04)',
                        border:     `1px solid ${isActive ? stage.color + '3C' : 'rgba(255,255,255,0.07)'}`,
                      }}
                    >
                      <Icon
                        className="w-4 h-4"
                        style={{ color: isActive ? stage.color : 'rgba(255,255,255,0.3)' }}
                        strokeWidth={1.75}
                      />
                    </div>

                    {/* Step + label */}
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                      <span
                        className="font-body font-medium shrink-0"
                        style={{
                          fontSize: '0.68rem',
                          letterSpacing: '0.14em',
                          color: isActive ? stage.color : 'rgba(255,255,255,0.22)',
                        }}
                      >
                        {stage.step}
                      </span>
                      <span
                        className="font-body font-medium text-sm leading-snug"
                        style={{ color: isActive ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.42)' }}
                      >
                        {stage.label}
                      </span>
                    </div>

                    {/* Active bar */}
                    <motion.div
                      className="shrink-0 w-0.5 h-5 rounded-full ml-auto"
                      animate={{ opacity: isActive ? 1 : 0 }}
                      transition={{ duration: 0.2 }}
                      style={{
                        background: `linear-gradient(to bottom, ${stage.color}, ${stage.color}30)`,
                      }}
                    />
                  </motion.button>
                )
              })}
            </motion.div>
          </motion.div>

          {/* ── Right: orbital (sm+) / vertical list (mobile) ────────────── */}
          <motion.div
            className="relative flex items-center justify-center"
            initial={{ opacity: 0, x: 48 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          >
            {/* Orbital diagram — sm and up */}
            <div className="hidden sm:block w-full">
              <OrbitalDiagram activeId={activeId} onSelect={setActiveId} />
            </div>

            {/* Mobile vertical step cards */}
            <div className="sm:hidden w-full flex flex-col gap-3">
              {STAGES.map((stage, i) => {
                const Icon     = stage.icon
                const isActive = stage.id === activeId
                return (
                  <motion.div
                    key={stage.id}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.06 + i * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    onClick={() => setActiveId(stage.id)}
                    className="flex items-start gap-4 p-4 rounded-xl cursor-pointer transition-all duration-300"
                    style={{
                      background: isActive ? `${stage.color}0C` : 'rgba(255,255,255,0.02)',
                      border:     `1px solid ${isActive ? stage.color + '30' : 'rgba(255,255,255,0.07)'}`,
                    }}
                  >
                    <div
                      className="flex items-center justify-center w-10 h-10 rounded-xl shrink-0"
                      style={{
                        background: `${stage.color}18`,
                        border:     `1px solid ${stage.color}32`,
                      }}
                    >
                      <Icon className="w-5 h-5" style={{ color: stage.color }} strokeWidth={1.75} />
                    </div>
                    <div>
                      <p
                        className="font-body text-xs tracking-widest mb-0.5"
                        style={{ color: stage.color }}
                      >
                        Step {stage.step}
                      </p>
                      <p className="font-display font-semibold text-white text-sm mb-1 leading-snug">
                        {stage.label}
                      </p>
                      <p className="font-body text-white/40 text-xs leading-relaxed">
                        {stage.desc}
                      </p>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        </div>

        {/* ── Technology stack ──────────────────────────────────────────────── */}
        <div className="mt-20 lg:mt-24">

          {/* Divider label */}
          <motion.div
            className="flex items-center gap-4 mb-7"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              className="h-px flex-1 max-w-[80px]"
              style={{ background: 'linear-gradient(to right, transparent, rgba(124,58,237,0.4))' }}
            />
            <span className="font-body text-[0.7rem] uppercase tracking-[0.16em] text-white/28 whitespace-nowrap">
              Technologies We Connect
            </span>
            <div
              className="h-px flex-1"
              style={{ background: 'linear-gradient(to left, transparent, rgba(6,182,212,0.3))' }}
            />
          </motion.div>

          <TechGrid />
        </div>

      </div>
    </section>
  )
}
