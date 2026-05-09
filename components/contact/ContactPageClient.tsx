'use client'

import { useState } from 'react'
import { motion, AnimatePresence, type Variants } from 'framer-motion'
import Link from 'next/link'
import {
  Send, Mail, MapPin, Clock, Calendar,
  ArrowUpRight, Loader2, Sparkles, ChevronDown,
} from 'lucide-react'

// ── Constants ──────────────────────────────────────────────────────────────────

const CALENDLY = 'https://calendly.com/laibalodhi777/30min'

const SERVICE_OPTIONS = [
  'Ecommerce Automation',
  'AI Customer Support',
  'Lead Generation',
  'AI Voice Agents',
  'Email Automation',
  'WhatsApp Automation',
  'CRM Automation',
  'AI Chatbots',
  'Appointment Booking',
  'Other',
]

const BUDGET_OPTIONS = [
  'Under $1K',
  '$1K–$3K',
  '$3K–$5K',
  '$5K+',
  "Let's Discuss",
]

const BENEFITS = [
  '30-minute focused session',
  'No sales pressure',
  'Get a free automation roadmap',
]

// ── Types ──────────────────────────────────────────────────────────────────────

interface FormData {
  name: string
  email: string
  company: string
  phone: string
  service: string
  budget: string
  message: string
}

interface FormErrors {
  name?: string
  email?: string
  message?: string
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

const slideLeft: Variants = {
  hidden:  { opacity: 0, x: -52 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.88, ease: EASE } },
}

const slideRight: Variants = {
  hidden:  { opacity: 0, x: 52 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.88, ease: EASE } },
}

const stagger: Variants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.065, delayChildren: 0.08 } },
}

const fieldEntry: Variants = {
  hidden:  { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.52, ease: EASE } },
}

// ── WhatsApp SVG ───────────────────────────────────────────────────────────────

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}

// ── Field wrapper ──────────────────────────────────────────────────────────────

function Field({
  label, id, error, required, children,
}: {
  label: string
  id: string
  error?: string
  required?: boolean
  children: React.ReactNode
}) {
  return (
    <motion.div variants={fieldEntry} className="flex flex-col gap-1.5">
      <label htmlFor={id} className="font-body text-sm font-medium text-white/65">
        {label}
        {required && <span className="text-purple-400/90 ml-0.5">*</span>}
      </label>
      {children}
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-body text-xs text-red-400/90 mt-0.5"
        >
          {error}
        </motion.p>
      )}
    </motion.div>
  )
}

const inputBase = 'w-full rounded-xl px-4 py-3 font-body text-sm text-white placeholder-white/22 bg-[#1F2937] border transition-all duration-200 outline-none'
const inputNormal = 'border-[#374151] focus:border-purple-500/60 focus:ring-2 focus:ring-purple-500/20'
const inputError  = 'border-red-500/55 focus:border-red-400/70 focus:ring-2 focus:ring-red-500/15'

function inputCls(err?: string) {
  return `${inputBase} ${err ? inputError : inputNormal}`
}

// ── Success state ──────────────────────────────────────────────────────────────

function SuccessState() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.93 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.55, ease: EASE }}
      className="flex flex-col items-center justify-center text-center gap-7 py-20 px-4"
    >
      <div className="relative flex items-center justify-center">
        <motion.div
          aria-hidden
          className="absolute rounded-full pointer-events-none"
          style={{ inset: '-14px', border: '1.5px solid rgba(124,58,237,0.35)' }}
          animate={{ opacity: [0.35, 0.85, 0.35], scale: [1, 1.14, 1] }}
          transition={{ duration: 2.6, ease: 'easeInOut', repeat: Infinity }}
        />
        <motion.div
          aria-hidden
          className="absolute rounded-full pointer-events-none"
          style={{ inset: '-28px', border: '1px solid rgba(124,58,237,0.13)' }}
          animate={{ opacity: [0.13, 0.38, 0.13], scale: [1, 1.06, 1] }}
          transition={{ duration: 3.4, ease: 'easeInOut', repeat: Infinity, delay: 0.5 }}
        />
        <div
          className="relative w-[84px] h-[84px] rounded-full flex items-center justify-center"
          style={{
            background: 'linear-gradient(135deg, rgba(124,58,237,0.22) 0%, rgba(6,182,212,0.10) 100%)',
            border: '1.5px solid rgba(124,58,237,0.52)',
            boxShadow: '0 0 44px rgba(124,58,237,0.26), 0 0 12px rgba(6,182,212,0.10)',
          }}
        >
          <svg viewBox="0 0 44 44" fill="none" className="w-11 h-11" aria-hidden>
            <defs>
              <linearGradient id="ckGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#7C3AED" />
                <stop offset="100%" stopColor="#06B6D4" />
              </linearGradient>
            </defs>
            <motion.path
              d="M11 22 L19 30 L33 14"
              stroke="url(#ckGrad)"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.65, ease: EASE, delay: 0.25 }}
            />
          </svg>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <h3 className="font-display font-bold text-white text-2xl sm:text-[1.85rem] tracking-tight leading-tight">
          Message Sent!
        </h3>
        <p className="font-body text-white/48 text-base leading-relaxed max-w-[340px] mx-auto">
          Thanks for reaching out. We'll review your project and get back to you
          within 2 hours.
        </p>
      </div>

      <div
        className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full"
        style={{
          background: 'rgba(16,185,129,0.09)',
          border: '1px solid rgba(16,185,129,0.22)',
        }}
      >
        <span className="relative flex h-1.5 w-1.5 shrink-0">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
        </span>
        <Clock className="w-3.5 h-3.5 text-emerald-400/75" strokeWidth={1.8} />
        <span className="font-body text-emerald-400/75 text-xs tracking-wide">
          We typically reply within 2 hours
        </span>
      </div>
    </motion.div>
  )
}

// ── Contact Form ───────────────────────────────────────────────────────────────

function ContactForm() {
  const [form, setForm] = useState<FormData>({
    name: '', email: '', company: '', phone: '',
    service: '', budget: '', message: '',
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  function onChange(key: keyof FormData) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setForm((prev) => ({ ...prev, [key]: e.target.value }))
      if (errors[key as keyof FormErrors]) {
        setErrors((prev) => ({ ...prev, [key]: undefined }))
      }
    }
  }

  function validate(): boolean {
    const errs: FormErrors = {}
    if (!form.name.trim()) errs.name = 'Full name is required.'
    if (!form.email.trim()) {
      errs.email = 'Email address is required.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      errs.email = 'Please enter a valid email address.'
    }
    if (!form.message.trim()) errs.message = 'Please include a message.'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)
    await new Promise((r) => setTimeout(r, 1800))
    setLoading(false)
    setSuccess(true)
  }

  const selectStyle = (val: string): React.CSSProperties => ({
    color: val ? '#ffffff' : 'rgba(255,255,255,0.22)',
  })

  return (
    <motion.div
      variants={slideLeft}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      className="rounded-2xl p-6 sm:p-8 lg:p-10"
      style={{
        background: 'linear-gradient(135deg, rgba(255,255,255,0.048) 0%, rgba(255,255,255,0.016) 100%)',
        border: '1px solid rgba(255,255,255,0.09)',
        backdropFilter: 'blur(16px)',
      }}
    >
      <AnimatePresence mode="wait">
        {success ? (
          <SuccessState key="success" />
        ) : (
          <motion.form
            key="form"
            onSubmit={handleSubmit}
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.28 } }}
            noValidate
          >
            <div className="mb-8">
              <h2 className="font-display font-bold text-white text-xl sm:text-2xl tracking-tight mb-2">
                Send Us a Message
              </h2>
              <p className="font-body text-white/42 text-sm leading-relaxed">
                Tell us about your project and we'll come back with a tailored automation plan.
              </p>
            </div>

            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 gap-5"
              variants={stagger}
              initial="hidden"
              animate="visible"
            >
              <Field label="Full Name" id="name" error={errors.name} required>
                <input
                  id="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Jane Smith"
                  value={form.name}
                  onChange={onChange('name')}
                  className={inputCls(errors.name)}
                />
              </Field>

              <Field label="Email Address" id="email" error={errors.email} required>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="jane@company.com"
                  value={form.email}
                  onChange={onChange('email')}
                  className={inputCls(errors.email)}
                />
              </Field>

              <Field label="Company Name" id="company">
                <input
                  id="company"
                  type="text"
                  autoComplete="organization"
                  placeholder="Acme Inc."
                  value={form.company}
                  onChange={onChange('company')}
                  className={`${inputBase} ${inputNormal}`}
                />
              </Field>

              <Field label="Phone Number" id="phone">
                <input
                  id="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="+1 (555) 000-0000 — optional"
                  value={form.phone}
                  onChange={onChange('phone')}
                  className={`${inputBase} ${inputNormal}`}
                />
              </Field>

              <Field label="Service Interest" id="service">
                <div className="relative">
                  <select
                    id="service"
                    value={form.service}
                    onChange={onChange('service')}
                    className={`${inputBase} ${inputNormal} appearance-none pr-10 cursor-pointer`}
                    style={selectStyle(form.service)}
                  >
                    <option value="" disabled hidden>Select a service…</option>
                    {SERVICE_OPTIONS.map((o) => (
                      <option key={o} value={o} style={{ background: '#1F2937', color: '#fff' }}>{o}</option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/28 pointer-events-none" strokeWidth={2} />
                </div>
              </Field>

              <Field label="Budget Range" id="budget">
                <div className="relative">
                  <select
                    id="budget"
                    value={form.budget}
                    onChange={onChange('budget')}
                    className={`${inputBase} ${inputNormal} appearance-none pr-10 cursor-pointer`}
                    style={selectStyle(form.budget)}
                  >
                    <option value="" disabled hidden>Select a range…</option>
                    {BUDGET_OPTIONS.map((o) => (
                      <option key={o} value={o} style={{ background: '#1F2937', color: '#fff' }}>{o}</option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/28 pointer-events-none" strokeWidth={2} />
                </div>
              </Field>

              <div className="sm:col-span-2">
                <Field label="Message" id="message" error={errors.message} required>
                  <textarea
                    id="message"
                    rows={4}
                    placeholder="Tell us about your business, what you want to automate, and the tools you currently use…"
                    value={form.message}
                    onChange={onChange('message')}
                    className={`${inputCls(errors.message)} resize-none`}
                  />
                </Field>
              </div>

              <motion.div variants={fieldEntry} className="sm:col-span-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl font-body text-sm font-semibold text-white transition-all duration-200 disabled:cursor-not-allowed"
                  style={{
                    background: loading
                      ? 'linear-gradient(135deg, rgba(124,58,237,0.65) 0%, rgba(91,33,182,0.65) 100%)'
                      : 'linear-gradient(135deg, #7C3AED 0%, #5B21B6 100%)',
                    boxShadow: loading
                      ? 'none'
                      : '0 0 28px rgba(124,58,237,0.36), 0 4px 16px rgba(0,0,0,0.32)',
                  }}
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin shrink-0" strokeWidth={2.5} />
                      Sending…
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 shrink-0" strokeWidth={2} />
                      Send Message
                    </>
                  )}
                </button>
              </motion.div>
            </motion.div>
          </motion.form>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

// ── Info Card ──────────────────────────────────────────────────────────────────

function InfoCard() {
  return (
    <motion.div
      variants={slideRight}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
    >
      <div
        className="rounded-2xl p-6 sm:p-8"
        style={{
          background: 'linear-gradient(145deg, rgba(124,58,237,0.11) 0%, rgba(6,182,212,0.045) 55%, rgba(255,255,255,0.02) 100%)',
          border: '1px solid rgba(124,58,237,0.20)',
        }}
      >
        <h2 className="font-display font-bold text-white text-xl tracking-tight mb-6">
          Prefer to talk directly?
        </h2>

        <a
          href="https://wa.me/923229343785"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 w-full px-5 py-3.5 rounded-xl font-body text-sm font-semibold text-white mb-5 transition-opacity duration-200 hover:opacity-90 active:scale-[0.985]"
          style={{
            background: 'linear-gradient(135deg, #25D366 0%, #128C7E 100%)',
            boxShadow: '0 0 22px rgba(37,211,102,0.20), 0 4px 14px rgba(0,0,0,0.28)',
            minHeight: '44px',
          }}
        >
          <WhatsAppIcon className="w-[18px] h-[18px] shrink-0" />
          Chat on WhatsApp
          <ArrowUpRight className="w-3.5 h-3.5 ml-auto shrink-0" strokeWidth={2} />
        </a>

        <div className="flex flex-col gap-3 mb-5">
          <a
            href="mailto:hello@elanorai.com"
            className="flex items-center gap-3 group w-fit"
          >
            <div
              className="flex items-center justify-center w-9 h-9 rounded-lg shrink-0"
              style={{ background: 'rgba(124,58,237,0.14)', border: '1px solid rgba(124,58,237,0.26)' }}
            >
              <Mail className="w-4 h-4 text-purple-400" strokeWidth={1.8} />
            </div>
            <span className="font-body text-sm text-white/58 group-hover:text-purple-400 transition-colors duration-150">
              hello@elanorai.com
            </span>
          </a>

          <div className="flex items-center gap-3">
            <div
              className="flex items-center justify-center w-9 h-9 rounded-lg shrink-0"
              style={{ background: 'rgba(6,182,212,0.10)', border: '1px solid rgba(6,182,212,0.20)' }}
            >
              <MapPin className="w-4 h-4 text-cyan-400" strokeWidth={1.8} />
            </div>
            <span className="font-body text-sm text-white/58">Remote / Worldwide</span>
          </div>
        </div>

        <div
          className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-full mb-6"
          style={{
            background: 'rgba(16,185,129,0.08)',
            border: '1px solid rgba(16,185,129,0.20)',
          }}
        >
          <span className="relative flex h-1.5 w-1.5 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </span>
          <Clock className="w-3.5 h-3.5 text-emerald-400/75 shrink-0" strokeWidth={1.8} />
          <span className="font-body text-emerald-400/75 text-xs tracking-wide">
            We reply within 2 hours
          </span>
        </div>

        <div
          className="h-px mb-6"
          style={{
            background: 'linear-gradient(90deg, rgba(124,58,237,0.35) 0%, rgba(6,182,212,0.15) 60%, transparent 100%)',
          }}
        />

        <div className="flex items-center gap-2 mb-4">
          <Calendar className="w-4 h-4 text-purple-400 shrink-0" strokeWidth={1.8} />
          <h3 className="font-display font-semibold text-white text-[1rem]">
            Book a Free Strategy Call
          </h3>
        </div>

        <ul className="flex flex-col gap-2.5 mb-6">
          {BENEFITS.map((b) => (
            <li key={b} className="flex items-center gap-3">
              <div
                className="flex items-center justify-center w-5 h-5 rounded-full shrink-0"
                style={{ background: 'rgba(124,58,237,0.16)', border: '1px solid rgba(124,58,237,0.32)' }}
              >
                <svg viewBox="0 0 12 12" fill="none" className="w-[11px] h-[11px]" aria-hidden>
                  <path
                    d="M2.5 6L4.9 8.5L9.5 3.5"
                    stroke="#A78BFA"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <span className="font-body text-sm text-white/58">{b}</span>
            </li>
          ))}
        </ul>

        <div
          className="rounded-xl p-6 flex flex-col items-center gap-4 text-center"
          style={{
            background: 'rgba(255,255,255,0.025)',
            border: '1px dashed rgba(124,58,237,0.32)',
          }}
        >
          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center"
            style={{
              background: 'rgba(124,58,237,0.14)',
              border: '1px solid rgba(124,58,237,0.28)',
            }}
          >
            <Calendar className="w-5 h-5 text-purple-400" strokeWidth={1.75} />
          </div>
          <div>
            <p className="font-display font-semibold text-white text-sm mb-1 leading-snug">
              Schedule a 30-Minute Call
            </p>
            <p className="font-body text-white/38 text-xs leading-relaxed">
              Pick a time that works for you — no commitment required
            </p>
          </div>
          <a
            href={CALENDLY}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-body text-sm font-semibold text-white transition-opacity duration-200 hover:opacity-88"
            style={{
              background: 'linear-gradient(135deg, #7C3AED 0%, #5B21B6 100%)',
              boxShadow: '0 0 22px rgba(124,58,237,0.28)',
              minHeight: '44px',
            }}
          >
            <Calendar className="w-3.5 h-3.5 shrink-0" strokeWidth={2} />
            Book via Calendly
          </a>
        </div>
      </div>
    </motion.div>
  )
}

// ── Page ───────────────────────────────────────────────────────────────────────

export default function ContactPageClient() {
  return (
    <div className="relative overflow-hidden min-h-screen" style={{ backgroundColor: '#0A0A0A' }}>

      {/* ── Background ──────────────────────────────────────────────────── */}
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <div
          className="absolute -top-48 left-1/2 -translate-x-1/2 h-[700px] w-[900px]"
          style={{
            background: 'radial-gradient(ellipse, rgba(124,58,237,0.15) 0%, rgba(6,182,212,0.05) 45%, transparent 70%)',
            filter: 'blur(100px)',
          }}
        />
        <div
          className="absolute bottom-0 right-0 h-[520px] w-[520px]"
          style={{
            background: 'radial-gradient(circle, rgba(6,182,212,0.07) 0%, transparent 65%)',
            filter: 'blur(80px)',
          }}
        />
        <div
          className="absolute bottom-0 left-0 h-[400px] w-[400px]"
          style={{
            background: 'radial-gradient(circle, rgba(124,58,237,0.06) 0%, transparent 65%)',
            filter: 'blur(80px)',
          }}
        />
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
        <div
          className="absolute inset-0 opacity-[0.16]"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.12) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
      </div>

      {/* ── Hero ────────────────────────────────────────────────────────── */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 md:px-12 lg:px-16 pt-16 pb-14 lg:pt-20 lg:pb-16">
        <motion.div
          className="flex flex-col items-center text-center gap-5"
          initial="hidden"
          animate="visible"
          variants={{
            hidden:  {},
            visible: { transition: { staggerChildren: 0.11, delayChildren: 0.05 } },
          }}
        >
          <motion.div variants={fadeIn}>
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-white/10 bg-white/[0.04] backdrop-blur-sm w-fit">
              <Sparkles className="w-3.5 h-3.5 text-purple-400" strokeWidth={1.8} />
              <span className="text-sm font-medium font-body text-white/65 tracking-wide">
                Get In Touch
              </span>
            </div>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="font-display font-bold text-white leading-[1.07] tracking-tight text-[2rem] sm:text-[2.6rem] lg:text-[3.4rem] max-w-3xl"
          >
            Let&apos;s Build Something{' '}
            <span className="gradient-text">Powerful Together</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="font-body text-white/46 text-base lg:text-lg leading-relaxed max-w-xl"
          >
            Tell us about your business and the tasks slowing you down. We&apos;ll map
            out an automation strategy built specifically around your goals.
          </motion.p>
        </motion.div>
      </div>

      {/* ── Two-column layout ────────────────────────────────────────────── */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 md:px-12 lg:px-16 pb-24 lg:pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] xl:grid-cols-[1fr_440px] gap-8 xl:gap-12 items-start">
          <ContactForm />
          <InfoCard />
        </div>
      </div>

    </div>
  )
}
