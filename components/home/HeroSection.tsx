'use client'

import { motion, type Variants } from 'framer-motion'
import Link from 'next/link'
import { SplineScene } from '@/components/ui/SplineScene'

// ─── Stats ─────────────────────────────────────────────────────────────────

const STATS = [
  { value: '50+',  label: 'Clients' },
  { value: '200+', label: 'Automations' },
  { value: '3M+',  label: 'Tasks Automated' },
]

// ─── Framer Motion variants ─────────────────────────────────────────────────

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.13, delayChildren: 0.05 } },
}

const fadeUp: Variants = {
  hidden:   { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
  },
}

const fadeIn: Variants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.55, ease: 'easeOut' } },
}

// ─── Component ──────────────────────────────────────────────────────────────

export default function HeroSection() {
  return (
    <section
      className="relative overflow-hidden"
      style={{ backgroundColor: '#0A0A0A' }}
    >

      {/* ── Subtle grid lines ──────────────────────────────────────────── */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(124,58,237,0.07) 1px, transparent 1px),
            linear-gradient(90deg, rgba(124,58,237,0.07) 1px, transparent 1px)
          `,
          backgroundSize: '64px 64px',
        }}
      />

      {/* ── Atmospheric glow — top-left (purple) ────────────────────────── */}
      <div
        aria-hidden="true"
        className="absolute -top-20 -left-32 w-[620px] h-[640px] pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(124,58,237,0.20) 0%, transparent 65%)',
          filter: 'blur(72px)',
        }}
      />

      {/* ── Atmospheric glow — bottom-right (cyan) ──────────────────────── */}
      <div
        aria-hidden="true"
        className="absolute -bottom-32 -right-32 w-[560px] h-[560px] pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(6,182,212,0.14) 0%, transparent 65%)',
          filter: 'blur(72px)',
        }}
      />

      {/* ── Content ─────────────────────────────────────────────────────── */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-8 md:px-12 lg:px-16 pt-8 pb-16 lg:min-h-screen lg:flex lg:items-center lg:py-0">
        <div className="grid lg:grid-cols-2 gap-6 lg:gap-10 items-center w-full">

          {/* ── Left column — text (order-2 on mobile so robot shows first) ── */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-5 lg:gap-7 lg:pr-6 order-2 lg:order-1"
          >

            {/* Badge */}
            <motion.div variants={fadeIn}>
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-white/10 bg-white/[0.04] backdrop-blur-sm w-fit">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                <span className="text-sm font-medium font-body text-white/75 tracking-wide">
                  AI-Powered Automation
                </span>
              </div>
            </motion.div>

            {/* Heading */}
            <motion.h1
              variants={fadeUp}
              className="font-display font-bold text-white leading-[1.06] tracking-tight text-3xl sm:text-4xl lg:text-[2.8rem]"
            >
              We Build{' '}
              <span className="gradient-text">AI Systems</span>
              <br />
              That Work While
              <br />
              You Sleep
            </motion.h1>

            {/* Subheading */}
            <motion.p
              variants={fadeUp}
              className="font-body text-base lg:text-lg text-white/55 leading-relaxed max-w-[500px]"
            >
              Automate your operations, customer support, lead generation, and
              ecommerce workflows with intelligent AI systems built to save time
              and scale revenue.
            </motion.p>

            {/* Buttons */}
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <a
                href="https://calendly.com/laibalodhi777/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 rounded-full text-sm font-semibold font-body text-white bg-primary-500 hover:bg-primary-400 transition-all duration-200 glow"
              >
                Book Free Strategy Call
              </a>

              <Link
                href="#case-studies"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold font-body text-white/75 border border-white/15 hover:border-white/30 hover:text-white hover:bg-white/[0.05] transition-all duration-200"
              >
                See Our Work
                <svg
                  className="w-3.5 h-3.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={fadeUp}
              className="flex items-start justify-center md:justify-start gap-0 pt-1 border-t border-white/[0.08]"
            >
              {STATS.map((stat, i) => (
                <div
                  key={stat.label}
                  className={`flex flex-col items-center md:items-start text-center md:text-left${
                    i !== STATS.length - 1
                      ? ' pr-4 mr-4 sm:pr-7 sm:mr-7 border-r border-white/[0.1]'
                      : ''
                  }`}
                >
                  <span className="font-display text-[1.4rem] sm:text-[1.85rem] font-extrabold leading-none gradient-text">
                    {stat.value}
                  </span>
                  <span className="mt-1.5 text-[0.62rem] sm:text-[0.7rem] font-body text-white/45 uppercase tracking-[0.1em]">
                    {stat.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* ── Right column — 3D visual (order-1 on mobile so it shows first) ── */}
          <motion.div
            initial={{ opacity: 0, x: 48 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="relative flex items-center justify-center h-[280px] sm:h-[380px] lg:h-[620px] order-1 lg:order-2"
          >
            {/* Radial glow behind the scene */}
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'radial-gradient(ellipse 75% 75% at 50% 50%, rgba(124,58,237,0.24) 0%, rgba(6,182,212,0.10) 42%, transparent 70%)',
              }}
            />

            {/* Secondary inner glow ring */}
            <div
              aria-hidden="true"
              className="absolute inset-[10%] pointer-events-none rounded-full"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(124,58,237,0.10) 0%, transparent 65%)',
                filter: 'blur(32px)',
              }}
            />

            {/* Floating container */}
            <motion.div
              animate={{ y: [0, -16, 0] }}
              transition={{ duration: 5, ease: 'easeInOut', repeat: Infinity }}
              className="relative w-full h-full"
            >
              <SplineScene
                scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
                className="w-full h-full"
              />
            </motion.div>

            {/* Corner accent — top-left (purple) */}
            <div
              aria-hidden="true"
              className="absolute top-5 left-5 w-9 h-9 pointer-events-none"
              style={{
                borderTop:  '1.5px solid rgba(124,58,237,0.55)',
                borderLeft: '1.5px solid rgba(124,58,237,0.55)',
                borderRadius: '3px 0 0 0',
              }}
            />

            {/* Corner accent — bottom-right (cyan) */}
            <div
              aria-hidden="true"
              className="absolute bottom-5 right-5 w-9 h-9 pointer-events-none"
              style={{
                borderBottom: '1.5px solid rgba(6,182,212,0.55)',
                borderRight:  '1.5px solid rgba(6,182,212,0.55)',
                borderRadius: '0 0 3px 0',
              }}
            />
          </motion.div>

        </div>
      </div>
    </section>
  )
}
