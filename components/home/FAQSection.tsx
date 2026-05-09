'use client'

import { motion, type Variants } from 'framer-motion'
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/components/ui/accordion'

// ── FAQ data ───────────────────────────────────────────────────────────────────

const FAQ_ITEMS = [
  {
    id: 'q1',
    question: 'How long does it take to build an automation?',
    answer:
      'Most automations are live within 7–14 business days depending on complexity and the number of integrations involved. Simple single-step workflows can be delivered in as little as 3–5 days, while multi-system setups with custom logic may take 3–4 weeks. We agree on a clear timeline before any work begins.',
  },
  {
    id: 'q2',
    question: 'Do I need technical knowledge to use the systems you build?',
    answer:
      'No. Every automation we build is designed so your team can operate it without any coding or technical background. We hand over fully documented workflows and provide a walkthrough session so you\'re confident from day one.',
  },
  {
    id: 'q3',
    question: 'What platforms and tools do you integrate with?',
    answer:
      'We work with the tools most businesses already use — including HubSpot, Salesforce, GoHighLevel, Notion, Airtable, Slack, WhatsApp, Gmail, Shopify, Stripe, Calendly, and hundreds more via Zapier, Make, and direct APIs. If you use it, we can almost certainly connect it.',
  },
  {
    id: 'q4',
    question: 'Can you automate my existing software (CRM, email, etc.)?',
    answer:
      'Yes — we build around the tools you already have rather than asking you to switch platforms. Our team maps your current stack, identifies the manual steps slowing you down, and layers in automation that fits your existing workflow without disruption.',
  },
  {
    id: 'q5',
    question: 'How do I know if automation is right for my business?',
    answer:
      'If your team is spending more than a few hours a week on repetitive tasks like data entry, follow-up emails, appointment scheduling, or report generation, automation will almost certainly save you time and money. Book a free discovery call and we\'ll give you an honest assessment — no pressure.',
  },
  {
    id: 'q6',
    question: 'What happens if the automation breaks or has issues?',
    answer:
      'All automations include a 30-day post-launch support period where we fix any bugs or edge cases that surface at no extra cost. For ongoing peace of mind, our maintenance plans include proactive monitoring, error alerts, and same-day fixes for critical failures.',
  },
  {
    id: 'q7',
    question: 'Do you offer ongoing maintenance?',
    answer:
      'Yes. We offer monthly maintenance plans that cover performance monitoring, updates when your connected tools change their APIs, new trigger or logic adjustments, and priority support. Most clients treat it as essential infrastructure once the automation is handling critical parts of their business.',
  },
  {
    id: 'q8',
    question: 'How much can I realistically save with automation?',
    answer:
      'Our clients typically recover 10–30 hours of manual work per week per automation, translating to thousands of pounds saved in staff time each month. Beyond time, they also see measurable improvements in lead response speed, fewer missed follow-ups, and higher conversion rates that directly impact revenue.',
  },
  {
    id: 'q9',
    question: "What's the difference between your plans?",
    answer:
      'Our Starter plan covers a single focused automation — perfect for one pain point. Growth includes multiple connected workflows and priority support. Enterprise is a fully managed automation strategy with dedicated build time and ongoing optimisation. All plans include a discovery session and full handover documentation.',
  },
  {
    id: 'q10',
    question: 'Can I start with one automation and add more later?',
    answer:
      'Absolutely — this is actually the approach we recommend. Starting with one high-impact automation lets you see results quickly, build confidence in the system, and understand the ROI before scaling. Most clients expand to 3–5 automations within the first three months.',
  },
]

const col1 = FAQ_ITEMS.slice(0, 5)
const col2 = FAQ_ITEMS.slice(5, 10)

// ── Motion variants ────────────────────────────────────────────────────────────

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
  hidden:  {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
}

const colVariant: Variants = {
  hidden:  { opacity: 0, y: 24 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: EASE, delay },
  }),
}

// ── Single column of FAQ items ─────────────────────────────────────────────────

function FAQColumn({ items, delay }: { items: typeof FAQ_ITEMS; delay: number }) {
  return (
    <motion.div
      custom={delay}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      variants={colVariant}
      className="flex flex-col"
    >
      <Accordion
        className="w-full divide-y divide-white/[0.07]"
        multiple={false}
      >
        {items.map((item) => (
          <AccordionItem
            key={item.id}
            value={item.id}
            className="border-none py-1"
          >
            <AccordionTrigger
              className={[
                'group flex w-full items-start justify-between gap-4 rounded-xl px-5 py-4',
                'text-left text-[0.9rem] font-semibold leading-snug text-white/85',
                'hover:bg-white/[0.04] hover:no-underline',
                'transition-colors duration-200',
                // purple icon override
                '**:data-[slot=accordion-trigger-icon]:text-[#7C3AED]',
                '**:data-[slot=accordion-trigger-icon]:shrink-0',
                '**:data-[slot=accordion-trigger-icon]:size-[18px]',
              ].join(' ')}
            >
              {item.question}
            </AccordionTrigger>
            <AccordionContent className="px-5 pb-4">
              <p className="text-[0.85rem] leading-relaxed text-white/50">
                {item.answer}
              </p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </motion.div>
  )
}

// ── Section ────────────────────────────────────────────────────────────────────

export default function FAQSection() {
  return (
    <section
      id="faq"
      className="relative overflow-hidden py-24 lg:py-32"
      style={{ backgroundColor: '#0A0A0A' }}
    >
      {/* ── Background ambience ── */}
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[700px] w-[900px]"
          style={{
            background:
              'radial-gradient(ellipse, rgba(124,58,237,0.10) 0%, rgba(6,182,212,0.04) 50%, transparent 70%)',
            filter: 'blur(120px)',
          }}
        />
        <div
          className="absolute top-0 right-0 h-[400px] w-[500px]"
          style={{
            background:
              'radial-gradient(circle, rgba(6,182,212,0.05) 0%, transparent 65%)',
            filter: 'blur(80px)',
          }}
        />
        {/* Dot grid */}
        <div
          className="absolute inset-0 opacity-[0.15]"
          style={{
            backgroundImage:
              'radial-gradient(circle, rgba(255,255,255,0.12) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 md:px-12 lg:px-16">

        {/* ── Header ── */}
        <motion.div
          className="mx-auto max-w-2xl text-center mb-16 lg:mb-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={stagger}
        >
          <motion.div variants={fadeIn}>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 font-body text-xs font-medium tracking-widest text-white/55 uppercase backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-br from-purple-500 to-cyan-400" />
              FAQ
            </span>
          </motion.div>

          <motion.h2
            variants={fadeUp}
            className="mt-5 font-display text-3xl sm:text-4xl lg:text-[3.2rem] font-bold leading-[1.08] tracking-tight text-white"
          >
            Got Questions?{' '}
            <span className="gradient-text">We Have Answers.</span>
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="mt-5 font-body text-base leading-relaxed text-white/44"
          >
            Everything you need to know about working with ElanorAI — from
            timelines and tools to pricing and support.
          </motion.p>
        </motion.div>

        {/* ── Two-column grid ── */}
        <div
          className={[
            'rounded-2xl border border-white/[0.07] p-4 sm:p-6 lg:p-8',
            'grid grid-cols-1 lg:grid-cols-2 gap-0 lg:gap-8',
          ].join(' ')}
          style={{
            background:
              'linear-gradient(135deg, rgba(255,255,255,0.045) 0%, rgba(255,255,255,0.015) 100%)',
            backdropFilter: 'blur(16px)',
          }}
        >
          {/* Vertical divider (desktop only) */}
          <div
            aria-hidden
            className="hidden lg:block absolute top-8 bottom-8 left-1/2 w-px"
            style={{
              background:
                'linear-gradient(to bottom, transparent 0%, rgba(255,255,255,0.08) 20%, rgba(255,255,255,0.08) 80%, transparent 100%)',
              transform: 'translateX(-50%)',
            }}
          />

          <FAQColumn items={col1} delay={0} />

          {/* Horizontal divider (mobile only) */}
          <div
            aria-hidden
            className="lg:hidden h-px mx-4 my-2"
            style={{ background: 'rgba(255,255,255,0.07)' }}
          />

          <FAQColumn items={col2} delay={0.1} />
        </div>

        {/* ── CTA nudge ── */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: EASE, delay: 0.3 }}
          className="mt-10 text-center font-body text-sm text-white/38"
        >
          Still have questions?{' '}
          <a
            href="#contact"
            className="text-[#A660F5] hover:text-[#BF8EF8] underline underline-offset-2 transition-colors duration-150"
          >
            Get in touch — we&apos;re happy to help.
          </a>
        </motion.p>
      </div>
    </section>
  )
}
