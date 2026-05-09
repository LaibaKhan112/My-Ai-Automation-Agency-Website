'use client'

import { motion, type Variants } from 'framer-motion'
import Link from 'next/link'
import {
  Mail,
  MapPin,
  Calendar,
  ArrowUpRight,
  Bot,
  Sparkles,
} from 'lucide-react'

// Inline SVG brand icons (lucide-react doesn't ship social brand icons)
function IconLinkedin({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

function IconTwitterX({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

function IconInstagram({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
    </svg>
  )
}

// ── Customise all links, email, and URLs here ────────────────────────────────

const NAV_LINKS = [
  { label: 'Home',         href: '/'              },
  { label: 'Services',     href: '/services'      },
  { label: 'About',        href: '/#about'        },
  { label: 'Case Studies', href: '/#case-studies' },
  { label: 'Testimonials', href: '/#testimonials' },
  { label: 'Contact',      href: '/contact'       },
]

const SERVICE_LINKS = [
  { label: 'Ecommerce Automation',      href: '/services/ecommerce-automation'   },
  { label: 'AI Customer Support',       href: '/services/ai-customer-support'    },
  { label: 'Lead Generation',           href: '/services/lead-generation-automation' },
  { label: 'AI Voice Agents',           href: '/services/ai-voice-agents'        },
  { label: 'Email Automation',          href: '/services/email-automation'       },
  { label: 'WhatsApp Automation',       href: '/services/whatsapp-automation'    },
]

const SOCIAL_LINKS = [
  { label: 'LinkedIn',  href: 'https://linkedin.com',  Icon: IconLinkedin  },
  { label: 'X/Twitter', href: 'https://x.com',         Icon: IconTwitterX  },
  { label: 'Instagram', href: 'https://instagram.com', Icon: IconInstagram },
]

const CALENDLY = 'https://calendly.com/laibalodhi777/30min'

const CONTACT = {
  email:      'hello@elanorai.com',
  location:   'Remote / Worldwide',
  bookingUrl: CALENDLY,
}

// ── Motion variants ───────────────────────────────────────────────────────────

const EASE = [0.22, 1, 0.36, 1] as const

const fadeUp: Variants = {
  hidden:  { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.72, ease: EASE } },
}

const fadeIn: Variants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.5, ease: 'easeOut' as const } },
}

const stagger: Variants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
}

// ── CTA Strip ─────────────────────────────────────────────────────────────────

function CTAStrip() {
  return (
    <div className="relative py-20 lg:py-28 overflow-hidden">
      {/* Atmospheric glow behind card */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
      >
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[560px] w-[900px]"
          style={{
            background:
              'radial-gradient(ellipse, rgba(124,58,237,0.18) 0%, rgba(6,182,212,0.07) 50%, transparent 72%)',
            filter: 'blur(110px)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 md:px-12 lg:px-16">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={fadeUp}
          className="rounded-3xl border border-white/10 px-8 py-12 lg:px-16 lg:py-16
                     flex flex-col lg:flex-row items-center gap-10 lg:gap-16"
          style={{
            background:
              'linear-gradient(135deg, rgba(255,255,255,0.055) 0%, rgba(255,255,255,0.018) 100%)',
            backdropFilter: 'blur(20px)',
            boxShadow:
              '0 0 0 1px rgba(124,58,237,0.14), 0 0 80px rgba(124,58,237,0.10), inset 0 1px 0 rgba(255,255,255,0.07)',
          }}
        >
          {/* Corner accent — top-left */}
          <div
            aria-hidden
            className="absolute top-5 left-5 w-8 h-8 pointer-events-none"
            style={{
              borderTop:  '1.5px solid rgba(124,58,237,0.50)',
              borderLeft: '1.5px solid rgba(124,58,237,0.50)',
              borderRadius: '3px 0 0 0',
            }}
          />
          {/* Corner accent — bottom-right */}
          <div
            aria-hidden
            className="absolute bottom-5 right-5 w-8 h-8 pointer-events-none"
            style={{
              borderBottom: '1.5px solid rgba(6,182,212,0.50)',
              borderRight:  '1.5px solid rgba(6,182,212,0.50)',
              borderRadius: '0 0 3px 0',
            }}
          />

          {/* Text */}
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 mb-4">
              <Sparkles className="h-3.5 w-3.5 text-[#A660F5]" strokeWidth={1.8} />
              <span className="font-body text-[0.65rem] font-medium tracking-[0.15em] uppercase text-white/40">
                Let&apos;s Build Together
              </span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.2rem] font-bold leading-[1.1] tracking-tight text-white mb-4">
              Ready to Build Your{' '}
              <span className="gradient-text">AI Automation System?</span>
            </h2>
            <p className="font-body text-sm sm:text-base leading-relaxed text-white/45 max-w-xl lg:max-w-none">
              Let&apos;s map your workflows and create automations that save time,
              reduce manual work, and help your business scale.
            </p>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 shrink-0">
            <a
              href={CONTACT.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full
                         font-body text-sm font-semibold text-white
                         bg-[#7C3AED] hover:bg-[#6D28D9]
                         transition-all duration-200 glow whitespace-nowrap"
            >
              <Calendar className="h-4 w-4 shrink-0" strokeWidth={2} />
              Book a Free Strategy Call
            </a>
            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full
                         font-body text-sm font-semibold text-white/70
                         border border-white/15 hover:border-white/30 hover:text-white hover:bg-white/[0.05]
                         transition-all duration-200 whitespace-nowrap"
            >
              Explore Services
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

// ── Column heading ────────────────────────────────────────────────────────────

function ColHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="font-display text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-white/35 mb-5">
      {children}
    </h3>
  )
}

// ── Nav link shared style ─────────────────────────────────────────────────────

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="font-body text-sm text-white/52 hover:text-[#A660F5] transition-colors duration-150 leading-snug"
    >
      {children}
    </Link>
  )
}

// ── Main footer grid ──────────────────────────────────────────────────────────

function FooterGrid() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 md:px-12 lg:px-16 pb-16">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
        variants={stagger}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8"
      >

        {/* ── Column 1: Brand ── */}
        <motion.div variants={fadeUp} className="flex flex-col gap-5">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 w-fit group">
            <div
              className="flex items-center justify-center h-8 w-8 rounded-lg shrink-0"
              style={{
                background: 'linear-gradient(135deg, #7C3AED 0%, #06B6D4 100%)',
                boxShadow: '0 0 14px rgba(124,58,237,0.35)',
              }}
            >
              <Bot className="h-4 w-4 text-white" strokeWidth={2} />
            </div>
            <span className="font-display text-lg font-bold text-white group-hover:gradient-text transition-all duration-200">
              ElanorAI
            </span>
          </Link>

          {/* Description */}
          <p className="font-body text-sm leading-relaxed text-white/42 max-w-[240px]">
            AI automation systems for businesses that want faster operations,
            smarter workflows, and scalable growth.
          </p>

          {/* Badge */}
          <div className="inline-flex items-center gap-2 w-fit rounded-full border border-white/[0.09] bg-white/[0.04] px-3.5 py-1.5">
            <span
              className="h-1.5 w-1.5 rounded-full shrink-0"
              style={{ background: 'linear-gradient(135deg, #7C3AED, #06B6D4)' }}
            />
            <span className="font-body text-[0.62rem] font-medium tracking-wide text-white/40 uppercase">
              AI Automation Agency
            </span>
          </div>
        </motion.div>

        {/* ── Column 2: Navigation ── */}
        <motion.div variants={fadeUp} className="flex flex-col">
          <ColHeading>Navigation</ColHeading>
          <nav className="flex flex-col gap-3" aria-label="Footer navigation">
            {NAV_LINKS.map((link) => (
              <FooterLink key={link.label} href={link.href}>
                {link.label}
              </FooterLink>
            ))}
          </nav>
        </motion.div>

        {/* ── Column 3: Services ── */}
        <motion.div variants={fadeUp} className="flex flex-col">
          <ColHeading>Services</ColHeading>
          <nav className="flex flex-col gap-3" aria-label="Services navigation">
            {SERVICE_LINKS.map((link) => (
              <FooterLink key={link.label} href={link.href}>
                {link.label}
              </FooterLink>
            ))}
          </nav>
        </motion.div>

        {/* ── Column 4: Contact ── */}
        <motion.div variants={fadeUp} className="flex flex-col">
          <ColHeading>Contact</ColHeading>

          <div className="flex flex-col gap-4 mb-6">
            {/* Email */}
            <a
              href={`mailto:${CONTACT.email}`}
              className="flex items-center gap-2.5 font-body text-sm text-white/52 hover:text-[#A660F5] transition-colors duration-150 group"
            >
              <Mail
                className="h-3.5 w-3.5 shrink-0 text-[#7C3AED] group-hover:text-[#A660F5] transition-colors duration-150"
                strokeWidth={1.8}
              />
              {CONTACT.email}
            </a>

            {/* Location */}
            <div className="flex items-center gap-2.5 font-body text-sm text-white/42">
              <MapPin
                className="h-3.5 w-3.5 shrink-0 text-[#06B6D4]"
                strokeWidth={1.8}
              />
              {CONTACT.location}
            </div>

            {/* Book a call */}
            <a
              href={CONTACT.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 font-body text-sm font-medium text-[#7C3AED] hover:text-[#A660F5] transition-colors duration-150 group"
            >
              <Calendar
                className="h-3.5 w-3.5 shrink-0 group-hover:text-[#A660F5] transition-colors duration-150"
                strokeWidth={1.8}
              />
              Book a Call
              <ArrowUpRight className="h-3 w-3 shrink-0 ml-0.5" strokeWidth={2} />
            </a>
          </div>

          {/* Social links */}
          <ColHeading>Follow Us</ColHeading>
          <div className="flex items-center gap-3">
            {SOCIAL_LINKS.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex items-center justify-center h-8 w-8 rounded-lg
                           border border-white/[0.09] bg-white/[0.04]
                           text-white/40 hover:text-[#A660F5] hover:border-[#7C3AED]/40 hover:bg-[#7C3AED]/[0.08]
                           transition-all duration-200"
              >
                <Icon className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        </motion.div>

      </motion.div>
    </div>
  )
}

// ── Bottom bar ────────────────────────────────────────────────────────────────

function BottomBar() {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={fadeIn}
      className="border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 md:px-12 lg:px-16 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="font-body text-xs text-white/28 text-center sm:text-left">
          © 2025 ElanorAI. All rights reserved.
        </p>
        <div className="flex items-center gap-5">
          {/* Update these hrefs with real policy page routes */}
          <Link
            href="/privacy"
            className="font-body text-xs text-white/28 hover:text-white/55 transition-colors duration-150"
          >
            Privacy Policy
          </Link>
          <Link
            href="/terms"
            className="font-body text-xs text-white/28 hover:text-white/55 transition-colors duration-150"
          >
            Terms of Service
          </Link>
        </div>
      </div>
    </motion.div>
  )
}

// ── Footer ────────────────────────────────────────────────────────────────────

export default function Footer() {
  return (
    <footer
      className="relative overflow-hidden border-t border-white/[0.06]"
      style={{ backgroundColor: '#0A0A0A' }}
    >
      {/* Ambient glow — bottom-left */}
      <div
        aria-hidden
        className="absolute bottom-0 left-0 h-[500px] w-[500px] pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(124,58,237,0.06) 0%, transparent 65%)',
          filter: 'blur(80px)',
        }}
      />
      {/* Ambient glow — top-right */}
      <div
        aria-hidden
        className="absolute top-0 right-0 h-[400px] w-[400px] pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(6,182,212,0.05) 0%, transparent 65%)',
          filter: 'blur(80px)',
        }}
      />
      {/* Dot grid */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none opacity-[0.12]"
        style={{
          backgroundImage:
            'radial-gradient(circle, rgba(255,255,255,0.12) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="relative z-10">
        <CTAStrip />

        {/* Divider */}
        <div
          className="max-w-7xl mx-auto px-4 sm:px-8 md:px-12 lg:px-16 mb-16"
          aria-hidden
        >
          <div
            className="h-px w-full"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.08) 20%, rgba(255,255,255,0.08) 80%, transparent 100%)',
            }}
          />
        </div>

        <FooterGrid />
        <BottomBar />
      </div>
    </footer>
  )
}
