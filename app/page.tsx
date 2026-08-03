'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { useState, useEffect, useMemo } from 'react'
import {
  Camera, Eye, FileText, Navigation2, Mic, Users, IndianRupee,
  Pill, AlertTriangle, MapPin, Settings, ChevronDown, Star,
  Shield, Zap, Globe, ArrowRight, Play, CheckCircle, Menu, X
} from 'lucide-react'
import { FEATURES, STATS, TESTIMONIALS } from '@/lib/constants'

// --- Animated Counter ---
function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    let start = 0
    const end = value
    const duration = 2000
    const step = end / (duration / 16)
    const timer = setInterval(() => {
      start += step
      if (start >= end) { setCount(end); clearInterval(timer) }
      else setCount(Math.floor(start * 10) / 10)
    }, 16)
    return () => clearInterval(timer)
  }, [value])
  return <span>{value % 1 !== 0 ? count.toFixed(1) : Math.floor(count)}{suffix}</span>
}

// --- Feature Icon Map ---
const iconMap: Record<string, any> = {
  Camera, Eye, FileText, Navigation2, Mic, AlertTriangle
}

// --- Particle Background ---
// All Math.random() calls are inside useMemo so values are stable per-client render.
// The `mounted` guard ensures nothing is rendered on the server (no SSR/client mismatch).
function ParticleBg() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => { setMounted(true) }, [])

  const particles = useMemo(() =>
    [...Array(20)].map((_, i) => ({
      id: i,
      width: Math.random() * 4 + 2,
      height: Math.random() * 4 + 2,
      color: i % 3 === 0 ? '#8b5cf6' : i % 3 === 1 ? '#3b82f6' : '#06b6d4',
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      xMid: Math.random() * 20 - 10,
      duration: 3 + Math.random() * 4,
      delay: Math.random() * 3,
    }))
  , [])

  if (!mounted) return null

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full opacity-20"
          style={{
            width: p.width,
            height: p.height,
            background: p.color,
            left: p.left,
            top: p.top,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, p.xMid, 0],
            opacity: [0.1, 0.4, 0.1],
          }}
          transition={{ duration: p.duration, repeat: Infinity, delay: p.delay }}
        />
      ))}
      {/* Gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-10"
        style={{ background: 'radial-gradient(circle, #7c3aed 0%, transparent 70%)', filter: 'blur(60px)' }} />

      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-10"
        style={{ background: 'radial-gradient(circle, #3b82f6 0%, transparent 70%)', filter: 'blur(60px)' }} />
    </div>
  )
}

// --- AI Illustration SVG ---
function AIIllustration() {
  return (
    <motion.div className="relative w-full max-w-md mx-auto float" animate={{ y: [0, -15, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}>
      <svg viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full drop-shadow-2xl">
        {/* Background circle glow */}
        <circle cx="200" cy="200" r="180" fill="url(#bgGlow)" opacity="0.15" />
        {/* Person silhouette */}
        <ellipse cx="200" cy="320" rx="60" ry="20" fill="url(#shadowGrad)" opacity="0.4" />
        <rect x="170" y="240" width="60" height="90" rx="8" fill="url(#bodyGrad)" />
        {/* Cane */}
        <line x1="200" y1="290" x2="240" y2="370" stroke="#8b5cf6" strokeWidth="4" strokeLinecap="round" />
        <circle cx="240" cy="371" r="5" fill="#8b5cf6" />
        {/* Head */}
        <circle cx="200" cy="210" r="35" fill="url(#headGrad)" />
        {/* AI glasses */}
        <rect x="170" y="203" width="24" height="14" rx="6" fill="#0a0e1a" stroke="url(#glassGrad)" strokeWidth="2" />
        <rect x="206" y="203" width="24" height="14" rx="6" fill="#0a0e1a" stroke="url(#glassGrad)" strokeWidth="2" />
        <line x1="194" y1="210" x2="206" y2="210" stroke="url(#glassGrad)" strokeWidth="2" />
        {/* Lens glow */}
        <rect x="171" y="204" width="22" height="12" rx="5" fill="url(#lensGlow)" opacity="0.6" />
        <rect x="207" y="204" width="22" height="12" rx="5" fill="url(#lensGlow)" opacity="0.6" />
        {/* AI scanning rings */}
        <motion.circle cx="200" cy="210" r="60" stroke="#8b5cf6" strokeWidth="1.5" fill="none" opacity="0.6" strokeDasharray="8 4">
          <animateTransform attributeName="transform" type="rotate" from="0 200 210" to="360 200 210" dur="8s" repeatCount="indefinite" />
        </motion.circle>
        <motion.circle cx="200" cy="210" r="90" stroke="#3b82f6" strokeWidth="1" fill="none" opacity="0.3" strokeDasharray="6 6">
          <animateTransform attributeName="transform" type="rotate" from="360 200 210" to="0 200 210" dur="12s" repeatCount="indefinite" />
        </motion.circle>
        {/* Detection boxes */}
        <rect x="50" y="100" width="80" height="60" rx="4" stroke="#06b6d4" strokeWidth="1.5" fill="none" opacity="0.8" />
        <text x="55" y="96" fontSize="8" fill="#06b6d4" fontFamily="Inter">Person 94%</text>
        <rect x="260" y="80" width="90" height="50" rx="4" stroke="#f59e0b" strokeWidth="1.5" fill="none" opacity="0.8" />
        <text x="265" y="76" fontSize="8" fill="#f59e0b" fontFamily="Inter">Car 89%</text>
        {/* Signal lines from glasses */}
        <line x1="170" y1="210" x2="90" y2="130" stroke="#06b6d4" strokeWidth="1" strokeDasharray="4 3" opacity="0.6" />
        <line x1="230" y1="210" x2="305" y2="105" stroke="#f59e0b" strokeWidth="1" strokeDasharray="4 3" opacity="0.6" />
        {/* AI badge */}
        <rect x="280" y="250" width="90" height="50" rx="12" fill="url(#badgeGrad)" />
        <text x="295" y="270" fontSize="10" fill="white" fontWeight="600" fontFamily="Inter">AI Active</text>
        <text x="293" y="286" fontSize="8" fill="#a78bfa" fontFamily="Inter">99.9% uptime</text>
        {/* Sound waves */}
        <path d="M 155 150 Q 145 160 155 170" stroke="#ec4899" strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M 148 145 Q 132 160 148 175" stroke="#ec4899" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.6" />
        <defs>
          <radialGradient id="bgGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#7c3aed" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
          <linearGradient id="bodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1a2548" />
            <stop offset="100%" stopColor="#0f1628" />
          </linearGradient>
          <linearGradient id="headGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2a1a48" />
            <stop offset="100%" stopColor="#1a2038" />
          </linearGradient>
          <linearGradient id="glassGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#3b82f6" />
          </linearGradient>
          <linearGradient id="lensGlow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>
          <linearGradient id="badgeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(124,58,237,0.6)" />
            <stop offset="100%" stopColor="rgba(59,130,246,0.4)" />
          </linearGradient>
          <linearGradient id="shadowGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="transparent" />
            <stop offset="50%" stopColor="#7c3aed" />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>
        </defs>
      </svg>
    </motion.div>
  )
}

// --- Navbar ---
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])
  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.6 }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? 'glass shadow-glass py-3' : 'py-5'}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center glow-purple" style={{ background: 'linear-gradient(135deg,#7c3aed,#3b82f6)' }}>
            <Eye size={20} className="text-white" />
          </div>
          <span className="font-display font-bold text-lg gradient-text-purple">VisionGuide AI</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          {['Features', 'How It Works', 'Testimonials', 'Pricing'].map(item => (
            <a key={item} href={`#${item.toLowerCase().replace(/\s/g, '-')}`}
              className="text-slate-400 hover:text-white text-sm font-medium transition-colors">
              {item}
            </a>
          ))}
        </div>
        <div className="hidden md:flex items-center gap-3">
          <Link href="/dashboard" className="text-slate-300 hover:text-white text-sm font-medium px-4 py-2 transition-colors">Sign In</Link>
          <Link href="/dashboard" className="btn-primary text-sm px-5 py-2.5">Get Started</Link>
        </div>
        <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden p-2 text-slate-400 hover:text-white">
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {mobileOpen && (
        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
          className="md:hidden glass border-t border-white/5 px-4 py-4 space-y-3">
          {['Features', 'How It Works', 'Testimonials'].map(item => (
            <a key={item} href="#" className="block text-slate-400 hover:text-white py-2 text-sm">{item}</a>
          ))}
          <Link href="/dashboard" className="block btn-primary text-center text-sm py-3">Get Started →</Link>
        </motion.div>
      )}
    </motion.nav>
  )
}

// --- Hero Section ---
function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <ParticleBg />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 grid lg:grid-cols-2 gap-16 items-center relative z-10">
        <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, ease: 'easeOut' }}>
          {/* Badge */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-6 border-purple-500/30">
            <span className="w-2 h-2 rounded-full bg-emerald-400 pulse-dot" />
            <span className="text-sm text-slate-300 font-medium">AI-Powered · 50,000+ Users · WCAG 2.1 AA</span>
          </motion.div>
          <h1 className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl leading-tight mb-6">
            <span className="text-white">VisionGuide</span>
            <br />
            <span className="gradient-text">AI</span>
          </h1>
          <p className="text-xl sm:text-2xl text-slate-300 font-light mb-4 leading-relaxed">
            Your Intelligent Eyes, Powered by
            <span className="gradient-text-purple font-semibold"> Artificial Intelligence.</span>
          </p>
          <p className="text-slate-400 text-lg mb-10 leading-relaxed max-w-xl">
            Empowering visually impaired individuals with AI-powered navigation, object detection,
            voice assistance, OCR, and emergency support — so you can live independently with confidence.
          </p>
          <div className="flex flex-wrap gap-4 mb-12">
            <Link href="/dashboard" id="get-started-btn"
              className="btn-primary flex items-center gap-2 text-base px-8 py-4 rounded-xl glow-purple">
              Get Started <ArrowRight size={18} />
            </Link>
            <button id="learn-more-btn"
              onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
              className="flex items-center gap-2 glass glass-hover px-8 py-4 rounded-xl text-white font-semibold text-base border border-white/10">
              <Play size={16} className="text-purple-400" /> Learn More
            </button>
          </div>
          {/* Trust badges */}
          <div className="flex flex-wrap gap-6 text-sm text-slate-500">
            {['WCAG 2.1 AA', 'HIPAA Compliant', 'SOC 2 Certified', 'ISO 27001'].map(badge => (
              <div key={badge} className="flex items-center gap-1.5">
                <CheckCircle size={14} className="text-emerald-400" />
                <span>{badge}</span>
              </div>
            ))}
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.2 }}>
          <AIIllustration />
        </motion.div>
      </div>
      <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-500">
        <ChevronDown size={28} />
      </motion.div>
    </section>
  )
}

// --- Features Section ---
function FeaturesSection() {
  return (
    <section id="features" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.7 }} className="text-center mb-16">
          <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-4 border-blue-500/30">
            <Zap size={14} className="text-blue-400" />
            <span className="text-sm text-slate-300">Powered by Latest AI</span>
          </div>
          <h2 className="font-display font-bold text-4xl sm:text-5xl text-white mb-4">
            12 Powerful <span className="gradient-text">AI Modules</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Every feature is designed from the ground up for accessibility, speed, and reliability.
          </p>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feature, i) => {
            const Icon = iconMap[feature.icon] || Camera
            return (
              <motion.div key={i}
                initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.1 }}
                className="glass glass-hover module-card rounded-2xl p-6 border border-white/5">
                <div className={`w-12 h-12 rounded-xl mb-4 flex items-center justify-center bg-gradient-to-br ${feature.color}`}>
                  <Icon size={22} className="text-white" />
                </div>
                <h3 className="font-display font-semibold text-lg text-white mb-2">{feature.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{feature.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

// --- Stats Section ---
function StatsSection() {
  const [inView, setInView] = useState(false)
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div onViewportEnter={() => setInView(true)}
          className="glass rounded-3xl border border-white/5 p-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center"
          style={{ background: 'linear-gradient(135deg, rgba(124,58,237,0.08), rgba(59,130,246,0.05))' }}>
          {STATS.map((stat, i) => (
            <motion.div key={i} initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}>
              <div className="font-display font-bold text-5xl gradient-text mb-2">
                {inView ? <AnimatedCounter value={stat.value} suffix={stat.suffix} /> : '0'}
              </div>
              <div className="text-slate-400 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

// --- Testimonials Section ---
function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center mb-16">
          <h2 className="font-display font-bold text-4xl sm:text-5xl text-white mb-4">
            Loved by <span className="gradient-text">Real Users</span>
          </h2>
          <p className="text-slate-400 text-lg">Hear from those whose lives have been transformed.</p>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.15 }}
              className="glass rounded-2xl p-6 border border-white/5 flex flex-col gap-4">
              <div className="flex">
                {[...Array(t.rating)].map((_, j) => (
                  <Star key={j} size={16} className="text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-slate-300 text-sm leading-relaxed italic">"{t.quote}"</p>
              <div className="flex items-center gap-3 mt-auto pt-4 border-t border-white/5">
                <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm"
                  style={{ background: 'linear-gradient(135deg,#7c3aed,#3b82f6)' }}>
                  {t.avatar}
                </div>
                <div>
                  <div className="text-white font-medium text-sm">{t.name}</div>
                  <div className="text-slate-500 text-xs">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// --- CTA Section ---
function CTASection() {
  return (
    <section className="py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="glass rounded-3xl border border-purple-500/20 p-12 relative overflow-hidden"
          style={{ background: 'linear-gradient(135deg, rgba(124,58,237,0.12), rgba(59,130,246,0.08))' }}>
          <div className="absolute inset-0 opacity-5"
            style={{ background: 'radial-gradient(circle at 50% 50%, #7c3aed 0%, transparent 70%)' }} />
          <Shield size={48} className="mx-auto mb-6 text-purple-400" />
          <h2 className="font-display font-bold text-4xl sm:text-5xl text-white mb-4">
            Start Your <span className="gradient-text">Free Journey</span>
          </h2>
          <p className="text-slate-400 text-lg mb-8 max-w-2xl mx-auto">
            Join 50,000+ users already navigating life with confidence. No credit card required.
          </p>
          <Link href="/dashboard" id="cta-get-started"
            className="btn-primary inline-flex items-center gap-2 text-lg px-10 py-4 rounded-xl glow-purple">
            Launch VisionGuide AI <ArrowRight size={20} />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

// --- Footer ---
function Footer() {
  return (
    <footer className="border-t border-white/5 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg,#7c3aed,#3b82f6)' }}>
                <Eye size={16} className="text-white" />
              </div>
              <span className="font-display font-bold gradient-text-purple">VisionGuide AI</span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed">AI-powered vision assistance for a more inclusive world.</p>
          </div>
          {[
            { title: 'Product', links: ['Features', 'Dashboard', 'AI Modules', 'Pricing'] },
            { title: 'Support', links: ['Documentation', 'Help Center', 'Accessibility', 'Contact'] },
            { title: 'Legal', links: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'GDPR'] },
          ].map(col => (
            <div key={col.title}>
              <h4 className="text-white font-semibold mb-3 text-sm">{col.title}</h4>
              <ul className="space-y-2">
                {col.links.map(link => (
                  <li key={link}><a href="#" className="text-slate-500 hover:text-slate-300 text-sm transition-colors">{link}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-slate-600 text-sm">
          <span>© 2026 VisionGuide AI. All rights reserved.</span>
          <div className="flex items-center gap-2">
            <Globe size={14} />
            <span>Making the world accessible with AI</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

// --- Main Landing Page ---
export default function LandingPage() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <StatsSection />
      <TestimonialsSection />
      <CTASection />
      <Footer />
    </main>
  )
}
