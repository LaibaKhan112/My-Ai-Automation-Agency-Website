'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ShoppingCart, Bot, Users, PhoneCall, Mail,
  MessageCircle, Database, Workflow, Calendar,
  ChevronDown, ArrowUpRight, ChevronRight,
  type LucideIcon,
} from 'lucide-react'
import { getAllServices } from '@/lib/services-data'

// ── Constants ──────────────────────────────────────────────────────────────────

export const CALENDLY_URL = 'https://calendly.com/laibalodhi777/30min'

const ICON_MAP: Record<string, LucideIcon> = {
  ShoppingCart, Bot, Users, PhoneCall, Mail,
  MessageCircle, Database, Workflow, Calendar,
}

const MEGA_ITEMS = getAllServices().map((s) => ({
  title: s.title,
  slug:  s.slug,
  icon:  s.icon,
  color: s.color,
  subs:  s.subServices.slice(0, 3).map((sub) => sub.title),
}))

// ── Types ──────────────────────────────────────────────────────────────────────

interface NavLink {
  label: string
  href:  string
}

interface NavbarProps {
  links?: NavLink[]
}

const NAV_LINKS: NavLink[] = [
  { label: 'Home',         href: '/' },
  { label: 'Services',     href: '/services' },
  { label: 'About',        href: '/#about' },
  { label: 'Case Studies', href: '/#case-studies' },
  { label: 'Contact',      href: '/contact' },
]

// ── Component ──────────────────────────────────────────────────────────────────

export default function Navbar({ links = NAV_LINKS }: NavbarProps) {
  const [scrolled,           setScrolled]           = useState(false)
  const [mobileOpen,         setMobileOpen]         = useState(false)
  const [megaMenuOpen,       setMegaMenuOpen]       = useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setMegaMenuOpen(false)
  }, [pathname])

  useEffect(() => () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current)
  }, [])

  function openMegaMenu() {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current)
    setMegaMenuOpen(true)
  }

  function scheduleMegaMenuClose() {
    closeTimerRef.current = setTimeout(() => setMegaMenuOpen(false), 100)
  }

  function closeMegaMenu() {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current)
    setMegaMenuOpen(false)
  }

  function isActive(href: string) {
    if (href === '/') return pathname === '/'
    if (href.startsWith('#') || href.startsWith('/#')) return false
    return pathname === href || pathname.startsWith(href + '/')
  }

  return (
    <>
      {/* ── Fixed navbar ────────────────────────────────────────────────── */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={[
          'fixed top-0 inset-x-0 z-50 transition-all duration-300',
          scrolled || megaMenuOpen
            ? 'bg-[#0A0A0A]/95 backdrop-blur-md border-b border-white/[0.08]'
            : 'bg-transparent',
        ].join(' ')}
      >
        <div className="max-w-7xl mx-auto px-8 md:px-12 lg:px-16 h-20 flex items-center justify-between gap-8">

          {/* Logo */}
          <Link href="/" onClick={closeMegaMenu} className="shrink-0 flex items-center">
            <span className="font-display text-[1.4rem] font-bold tracking-tight leading-none">
              <span className="text-white">Elanor</span>
              <span className="gradient-text">AI</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <ul className="hidden md:flex items-center gap-8">
            {links.map((link) => {
              const active     = isActive(link.href)
              const isServices = link.href === '/services'

              return (
                <motion.li
                  key={link.href}
                  className="relative"
                  initial="idle"
                  whileHover="hover"
                  onMouseEnter={isServices ? openMegaMenu   : undefined}
                  onMouseLeave={isServices ? scheduleMegaMenuClose : undefined}
                >
                  <Link
                    href={link.href}
                    onClick={isServices ? closeMegaMenu : undefined}
                    className={[
                      'relative flex items-center gap-0.5 py-1 text-sm font-medium font-body transition-colors duration-150',
                      active || (isServices && megaMenuOpen) ? 'text-white' : 'text-white/60',
                    ].join(' ')}
                  >
                    <motion.span
                      variants={{
                        idle:  { color: active ? '#ffffff' : 'rgba(255,255,255,0.6)' },
                        hover: { color: '#ffffff' },
                      }}
                      transition={{ duration: 0.18 }}
                    >
                      {link.label}
                    </motion.span>

                    {isServices && (
                      <motion.span
                        animate={{ rotate: megaMenuOpen ? 180 : 0 }}
                        transition={{ duration: 0.22 }}
                        className="flex items-center"
                      >
                        <ChevronDown className="w-3.5 h-3.5 ml-0.5 shrink-0" strokeWidth={2} />
                      </motion.span>
                    )}

                    {/* Active: gradient underline */}
                    {active && (
                      <motion.span
                        layoutId="nav-active-line"
                        className="absolute -bottom-px left-0 right-0 h-px"
                        style={{ background: 'linear-gradient(90deg, #7C3AED 0%, #06B6D4 100%)' }}
                        transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                      />
                    )}

                    {/* Hover: white underline expands from left */}
                    {!active && (
                      <motion.span
                        variants={{ idle: { scaleX: 0 }, hover: { scaleX: 1 } }}
                        transition={{ duration: 0.22, ease: 'easeOut' }}
                        className="absolute -bottom-px left-0 right-0 h-px bg-white/25 origin-left"
                      />
                    )}
                  </Link>
                </motion.li>
              )
            })}
          </ul>

          {/* CTA + hamburger */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-primary-500 hover:bg-primary-400 transition-colors duration-200 glow"
            >
              Book a Call
            </a>

            {/* Hamburger */}
            <button
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((v) => !v)}
              className="md:hidden flex flex-col gap-[5px] p-2 -mr-2"
            >
              <motion.span
                animate={mobileOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.25 }}
                className="block h-0.5 w-6 bg-white rounded-full"
              />
              <motion.span
                animate={{ opacity: mobileOpen ? 0 : 1, scaleX: mobileOpen ? 0 : 1 }}
                transition={{ duration: 0.2 }}
                className="block h-0.5 w-6 bg-white rounded-full"
              />
              <motion.span
                animate={mobileOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.25 }}
                className="block h-0.5 w-6 bg-white rounded-full"
              />
            </button>
          </div>
        </div>

        {/* ── Mega menu ────────────────────────────────────────────────────── */}
        <AnimatePresence>
          {megaMenuOpen && (
            <motion.div
              key="mega"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              onMouseEnter={openMegaMenu}
              onMouseLeave={scheduleMegaMenuClose}
              className="absolute top-full left-0 right-0 border-b border-white/[0.08]"
              style={{
                background:    'rgba(10,10,10,0.97)',
                backdropFilter: 'blur(24px)',
              }}
            >
              <div className="max-w-7xl mx-auto px-8 md:px-12 lg:px-16 py-6">

                {/* 3-column services grid */}
                <div className="grid grid-cols-3 gap-1 mb-5">
                  {MEGA_ITEMS.map((item) => {
                    const Icon = ICON_MAP[item.icon] ?? Bot
                    return (
                      <Link
                        key={item.slug}
                        href={`/services/${item.slug}`}
                        onClick={closeMegaMenu}
                        className="group flex items-start gap-3.5 p-3.5 rounded-xl transition-colors duration-150 hover:bg-white/[0.05]"
                      >
                        {/* Icon badge */}
                        <div
                          className="flex items-center justify-center w-9 h-9 rounded-lg shrink-0 mt-0.5 transition-transform duration-200 group-hover:scale-105"
                          style={{
                            background: `${item.color}16`,
                            border:     `1px solid ${item.color}28`,
                          }}
                        >
                          <Icon
                            className="w-4 h-4"
                            style={{ color: item.color }}
                            strokeWidth={1.75}
                          />
                        </div>

                        {/* Text */}
                        <div className="min-w-0">
                          <p className="font-body font-semibold text-white/82 text-sm leading-snug mb-1.5 group-hover:text-white transition-colors duration-150">
                            {item.title}
                          </p>
                          <ul className="flex flex-col gap-0.5">
                            {item.subs.map((sub) => (
                              <li
                                key={sub}
                                className="font-body text-white/30 text-xs leading-snug truncate"
                              >
                                {sub}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </Link>
                    )
                  })}
                </div>

                {/* Bottom bar */}
                <div
                  className="flex items-center justify-between pt-4"
                  style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
                >
                  <p className="font-body text-white/28 text-xs">
                    AI automation systems built around your business
                  </p>
                  <Link
                    href="/services"
                    onClick={closeMegaMenu}
                    className="inline-flex items-center gap-1.5 font-body text-sm font-semibold text-purple-400 hover:text-purple-300 transition-colors duration-150"
                  >
                    View All Services
                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2.5} />
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* ── Mobile menu ──────────────────────────────────────────────────── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="mobile-scrim"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
            />

            <motion.aside
              key="mobile-panel"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-72 bg-dark-900 border-l border-white/[0.08] flex flex-col md:hidden"
              style={{ backgroundColor: '#0D0D0D' }}
            >
              {/* Panel header */}
              <div className="flex items-center justify-between px-6 h-20 border-b border-white/[0.08] shrink-0">
                <span className="font-display text-xl font-bold leading-none">
                  <span className="text-white">Elanor</span>
                  <span className="gradient-text">AI</span>
                </span>
                <button
                  aria-label="Close menu"
                  onClick={() => setMobileOpen(false)}
                  className="text-white/50 hover:text-white transition-colors p-1"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <path d="M18 6L6 18M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Nav links */}
              <nav className="flex-1 px-4 pt-4 overflow-y-auto">
                {links.map((link, i) => {
                  const active     = isActive(link.href)
                  const isServices = link.href === '/services'

                  return (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 + 0.08, duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    >
                      {isServices ? (
                        /* ── Services accordion ── */
                        <div className="mb-1">
                          <button
                            onClick={() => setMobileServicesOpen((v) => !v)}
                            className={[
                              'flex items-center w-full px-4 py-3.5 rounded-xl text-[0.95rem] font-medium transition-colors duration-200',
                              active || mobileServicesOpen
                                ? 'bg-primary-500/15 text-white border border-primary-500/20'
                                : 'text-white/60 hover:text-white hover:bg-white/[0.06]',
                            ].join(' ')}
                          >
                            {link.label}
                            <motion.span
                              animate={{ rotate: mobileServicesOpen ? 90 : 0 }}
                              transition={{ duration: 0.2 }}
                              className="ml-auto flex items-center"
                            >
                              <ChevronRight className="w-4 h-4" strokeWidth={2} />
                            </motion.span>
                          </button>

                          <AnimatePresence>
                            {mobileServicesOpen && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                                className="overflow-hidden"
                              >
                                <div className="pl-4 py-1 flex flex-col gap-0.5">
                                  {MEGA_ITEMS.map((item) => {
                                    const Icon = ICON_MAP[item.icon] ?? Bot
                                    return (
                                      <Link
                                        key={item.slug}
                                        href={`/services/${item.slug}`}
                                        className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-white/55 hover:text-white hover:bg-white/[0.05] transition-colors duration-150"
                                      >
                                        <div
                                          className="flex items-center justify-center w-7 h-7 rounded-lg shrink-0"
                                          style={{ background: `${item.color}16`, border: `1px solid ${item.color}28` }}
                                        >
                                          <Icon className="w-3.5 h-3.5" style={{ color: item.color }} strokeWidth={1.75} />
                                        </div>
                                        {item.title}
                                      </Link>
                                    )
                                  })}
                                  <Link
                                    href="/services"
                                    className="flex items-center gap-1.5 px-3 py-2.5 text-sm font-semibold text-purple-400 hover:text-purple-300 transition-colors duration-150"
                                  >
                                    View All Services
                                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2.5} />
                                  </Link>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      ) : (
                        <Link
                          href={link.href}
                          className={[
                            'flex items-center px-4 py-3.5 rounded-xl text-[0.95rem] font-medium transition-colors duration-200 mb-1',
                            active
                              ? 'bg-primary-500/15 text-white border border-primary-500/20'
                              : 'text-white/60 hover:text-white hover:bg-white/[0.06]',
                          ].join(' ')}
                        >
                          {link.label}
                          {active && (
                            <span className="ml-auto w-1.5 h-1.5 rounded-full bg-primary-500" />
                          )}
                        </Link>
                      )}
                    </motion.div>
                  )
                })}
              </nav>

              {/* Panel CTA */}
              <div className="px-6 pb-8 pt-4 border-t border-white/[0.08] shrink-0">
                <a
                  href={CALENDLY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-full py-3.5 rounded-full text-sm font-semibold text-white bg-primary-500 hover:bg-primary-400 transition-colors duration-200 glow"
                >
                  Book a Call
                </a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
