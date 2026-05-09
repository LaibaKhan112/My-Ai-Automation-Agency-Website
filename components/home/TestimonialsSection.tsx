'use client'

import { motion, type Variants } from 'framer-motion'
import { Star } from 'lucide-react'

// ── Testimonial data ───────────────────────────────────────────────────────────
// Edit this array to customize testimonials shown in the marquee.

interface Testimonial {
  id: number
  name: string
  role: string
  company: string
  text: string
  industry: string
  avatar: string
  avatarColor: string
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: 'Sarah Mitchell',
    role: 'CEO',
    company: 'BrightCart',
    text: "ElanorAI automated our entire customer support flow and abandoned cart sequences. We're recovering 3× more abandoned carts without lifting a finger, and our team spends zero time on repetitive tickets.",
    industry: 'Ecommerce',
    avatar: 'SM',
    avatarColor: '#7C3AED',
  },
  {
    id: 2,
    name: 'James Thornton',
    role: 'Founder',
    company: 'Apex Realty Group',
    text: 'Our lead qualification used to take hours of manual follow-up. Now an AI system screens, scores, and books viewings for us — our agents only speak to qualified, ready-to-buy prospects.',
    industry: 'Real Estate',
    avatar: 'JT',
    avatarColor: '#06B6D4',
  },
  {
    id: 3,
    name: 'Dr. Priya Kapoor',
    role: 'Practice Manager',
    company: 'Kapoor Wellness Clinic',
    text: "Appointment reminders, intake forms, and missed-call follow-ups are fully automated. It's saved us over 20 hours of admin work per week and patients love the instant responses.",
    industry: 'Healthcare',
    avatar: 'PK',
    avatarColor: '#22D3EE',
  },
  {
    id: 4,
    name: 'Marcus Adeyemi',
    role: 'Operations Director',
    company: 'Prism Digital Agency',
    text: 'We had 14 client accounts with manual reporting and CRM updates. ElanorAI built us an automation stack that handles all of it — our team now focuses on strategy, not admin.',
    industry: 'Marketing',
    avatar: 'MA',
    avatarColor: '#818CF8',
  },
  {
    id: 5,
    name: 'Lisa Baxter',
    role: 'Owner',
    company: 'CleanPro Services',
    text: "Our WhatsApp and email inquiries are handled by an AI assistant 24/7. It books jobs, sends quotes, and only escalates complex requests. Response time went from hours to seconds.",
    industry: 'Service Business',
    avatar: 'LB',
    avatarColor: '#F472B6',
  },
  {
    id: 6,
    name: 'Ryan Chen',
    role: 'COO',
    company: 'EduPath Online',
    text: 'Student onboarding, payment follow-ups, and progress tracking were a nightmare to manage manually. With ElanorAI, everything runs automatically and we scaled enrollment by 60%.',
    industry: 'Education',
    avatar: 'RC',
    avatarColor: '#34D399',
  },
  {
    id: 7,
    name: 'Fatima Al-Hassan',
    role: 'Head of Growth',
    company: 'NovaBoutique',
    text: 'The AI product recommendation and post-purchase email flows ElanorAI built increased our average order value by 28%. The setup was fast and the results showed up within the first week.',
    industry: 'Ecommerce',
    avatar: 'FA',
    avatarColor: '#FB923C',
  },
  {
    id: 8,
    name: 'David Lim',
    role: 'Managing Director',
    company: 'Lim Property Partners',
    text: 'Lead response used to be a 2-hour delay. Now prospects get instant personalized WhatsApp messages and our calendar fills itself. Our closing rate has noticeably improved.',
    industry: 'Real Estate',
    avatar: 'DL',
    avatarColor: '#A78BFA',
  },
  {
    id: 9,
    name: 'Nadia Okafor',
    role: 'Clinic Director',
    company: 'Okafor Dental Care',
    text: 'We were losing patients to no-shows and slow follow-ups. ElanorAI built a reminder and rebooking system that cut our no-show rate by half within the first month of going live.',
    industry: 'Healthcare',
    avatar: 'NO',
    avatarColor: '#2DD4BF',
  },
  {
    id: 10,
    name: 'Tom Wallace',
    role: 'Founder',
    company: 'Growth Pulse Marketing',
    text: 'Our team was spending 30% of their time on client reporting. That is now fully automated — reports go out on schedule, formatted perfectly, with zero human involvement needed.',
    industry: 'Marketing',
    avatar: 'TW',
    avatarColor: '#60A5FA',
  },
  {
    id: 11,
    name: 'Grace Hernandez',
    role: 'Business Owner',
    company: 'Hernandez Landscaping',
    text: "We're a small team but the AI handles our leads, follow-ups, and job scheduling like we have a full office staff. It paid for itself within the first two weeks.",
    industry: 'Service Business',
    avatar: 'GH',
    avatarColor: '#F9A8D4',
  },
  {
    id: 12,
    name: 'Carlos Reyes',
    role: 'Founder',
    company: 'CodePath Academy',
    text: 'ElanorAI set up automated onboarding sequences, course completion reminders, and upsell flows. Student engagement went up and our team finally has time to focus on course quality.',
    industry: 'Education',
    avatar: 'CR',
    avatarColor: '#86EFAC',
  },
]

// ── Motion variants (matches other sections) ───────────────────────────────────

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
  hidden:   {},
  visible:  { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
}

// ── Star rating ────────────────────────────────────────────────────────────────

function StarRating() {
  return (
    <div className="flex items-center gap-0.5" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className="h-3.5 w-3.5"
          style={{ fill: '#A855F7', color: '#A855F7' }}
          strokeWidth={0}
        />
      ))}
    </div>
  )
}

// ── Testimonial card ───────────────────────────────────────────────────────────

function TestimonialCard({ item }: { item: Testimonial }) {
  return (
    <article
      className="testimonial-card relative shrink-0 w-[288px] sm:w-[330px] lg:w-[360px] rounded-2xl p-5 sm:p-6 flex flex-col gap-4 cursor-default"
      style={{
        background:
          'linear-gradient(135deg, rgba(255,255,255,0.055) 0%, rgba(255,255,255,0.018) 100%)',
        border: '1px solid rgba(255,255,255,0.09)',
        backdropFilter: 'blur(12px)',
      }}
    >
      {/* Stars */}
      <StarRating />

      {/* Quote */}
      <p className="font-body text-sm leading-relaxed text-white/52 flex-1">
        &ldquo;{item.text}&rdquo;
      </p>

      {/* Divider */}
      <div
        className="h-px w-full shrink-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(255,255,255,0.08) 0%, transparent 100%)',
        }}
      />

      {/* Author row */}
      <div className="flex items-center gap-3">
        {/* Avatar */}
        <div
          className="shrink-0 h-9 w-9 rounded-full flex items-center justify-center font-body text-[0.625rem] font-bold tracking-wide text-white select-none"
          style={{
            background: `linear-gradient(135deg, ${item.avatarColor}cc 0%, ${item.avatarColor}55 100%)`,
            border: `1px solid ${item.avatarColor}40`,
          }}
        >
          {item.avatar}
        </div>

        {/* Name + role */}
        <div className="flex flex-col min-w-0 flex-1">
          <span className="font-body text-sm font-semibold text-white/85 truncate leading-snug">
            {item.name}
          </span>
          <span className="font-body text-[0.68rem] text-white/36 truncate leading-snug">
            {item.role}, {item.company}
          </span>
        </div>

        {/* Industry badge */}
        <span
          className="shrink-0 rounded-full px-2.5 py-1 font-body text-[0.6rem] font-medium text-white/35 leading-none"
          style={{
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.07)',
          }}
        >
          {item.industry}
        </span>
      </div>
    </article>
  )
}

// ── Section ────────────────────────────────────────────────────────────────────

export default function TestimonialsSection() {
  // First row: testimonials 1–6, second row: 7–12
  const row1 = TESTIMONIALS.slice(0, 6)
  const row2 = TESTIMONIALS.slice(6, 12)

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden py-24 lg:py-32"
      style={{ backgroundColor: '#0A0A0A' }}
    >
      {/* ── Background ambience ── */}
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 h-[600px] w-[1000px]"
          style={{
            background:
              'radial-gradient(ellipse, rgba(124,58,237,0.13) 0%, rgba(6,182,212,0.05) 45%, transparent 70%)',
            filter: 'blur(100px)',
          }}
        />
        <div
          className="absolute bottom-0 left-0 h-[440px] w-[640px]"
          style={{
            background:
              'radial-gradient(circle, rgba(6,182,212,0.07) 0%, transparent 65%)',
            filter: 'blur(80px)',
          }}
        />
        <div
          className="absolute bottom-0 right-0 h-[360px] w-[480px]"
          style={{
            background:
              'radial-gradient(circle, rgba(124,58,237,0.06) 0%, transparent 65%)',
            filter: 'blur(80px)',
          }}
        />
        {/* Subtle dot grid */}
        <div
          className="absolute inset-0 opacity-[0.18]"
          style={{
            backgroundImage:
              'radial-gradient(circle, rgba(255,255,255,0.12) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
      </div>

      {/* ── Section header ── */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 md:px-12 lg:px-16">
        <motion.div
          className="mx-auto max-w-2xl text-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={stagger}
        >
          {/* Badge */}
          <motion.div variants={fadeIn}>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 font-body text-xs font-medium tracking-widest text-white/55 uppercase backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-br from-purple-500 to-cyan-400" />
              Client Love
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h2
            variants={fadeUp}
            className="mt-5 font-display text-3xl sm:text-4xl lg:text-[3.2rem] font-bold leading-[1.08] tracking-tight text-white"
          >
            What Our Clients Say About Working With{' '}
            <span className="gradient-text">ElanorAI</span>
          </motion.h2>

          {/* Subheading */}
          <motion.p
            variants={fadeUp}
            className="mt-5 font-body text-base leading-relaxed text-white/44"
          >
            Real feedback from businesses using AI automation to save time,
            reduce manual work, and scale operations.
          </motion.p>
        </motion.div>
      </div>

      {/* ── Marquee wrapper ── */}
      {/*
        Full-width (not constrained to max-w-7xl) so cards bleed edge-to-edge.
        overflow-hidden on the section prevents horizontal page scroll.
      */}
      <div className="relative flex flex-col gap-5">

        {/* Left fade mask */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 z-10"
          style={{
            width: 'clamp(60px, 8vw, 140px)',
            background: 'linear-gradient(to right, #0A0A0A 0%, transparent 100%)',
          }}
        />

        {/* Right fade mask */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 z-10"
          style={{
            width: 'clamp(60px, 8vw, 140px)',
            background: 'linear-gradient(to left, #0A0A0A 0%, transparent 100%)',
          }}
        />

        {/* Row 1 — scrolls left (right → left) */}
        <div className="marquee-row overflow-hidden">
          <div className="marquee-inner-left flex gap-4 w-max px-2">
            {/* Duplicated so the loop is seamless */}
            {[...row1, ...row1].map((item, i) => (
              <TestimonialCard key={`r1-${i}`} item={item} />
            ))}
          </div>
        </div>

        {/* Row 2 — scrolls right (left → right) */}
        <div className="marquee-row overflow-hidden">
          <div className="marquee-inner-right flex gap-4 w-max px-2">
            {/* Duplicated so the loop is seamless */}
            {[...row2, ...row2].map((item, i) => (
              <TestimonialCard key={`r2-${i}`} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
