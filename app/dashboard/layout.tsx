'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard, Camera, Eye, FileText, Navigation2, Mic,
  Users, IndianRupee, Pill, AlertTriangle, MapPin, Settings,
  ChevronLeft, ChevronRight, Wifi, Battery, Satellite, Brain,
  Menu, X
} from 'lucide-react'
import { NAV_ITEMS } from '@/lib/constants'

const iconComponents: Record<string, any> = {
  LayoutDashboard, Camera, Eye, FileText, Navigation2, Mic,
  Users, IndianRupee, Pill, AlertTriangle, MapPin, Settings,
}

function StatusBar() {
  const [time, setTime] = useState('')
  const [battery, setBattery] = useState(78)
  useEffect(() => {
    const update = () => setTime(new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }))
    update()
    const t = setInterval(update, 1000)
    return () => clearInterval(t)
  }, [])
  return (
    <div className="flex items-center gap-3 text-xs text-slate-400">
      <div className="flex items-center gap-1"><Wifi size={12} className="text-emerald-400" /><span>Online</span></div>
      <div className="flex items-center gap-1"><Satellite size={12} className="text-blue-400" /><span>GPS</span></div>
      <div className="flex items-center gap-1"><Battery size={12} className="text-yellow-400" /><span>{battery}%</span></div>
      <div className="flex items-center gap-1"><Brain size={12} className="text-purple-400" /><span>AI Ready</span></div>
      <span className="text-slate-300 font-medium">{time}</span>
    </div>
  )
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: '#020510' }}>
      {/* Desktop Sidebar */}
      <motion.aside
        animate={{ width: collapsed ? 72 : 260 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="hidden md:flex flex-col h-full border-r border-white/5 flex-shrink-0"
        style={{ background: 'rgba(10,14,26,0.95)', backdropFilter: 'blur(20px)' }}
      >
        {/* Logo */}
        <div className={`flex items-center gap-3 p-4 border-b border-white/5 ${collapsed ? 'justify-center' : ''}`}>
          <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 glow-purple"
            style={{ background: 'linear-gradient(135deg,#7c3aed,#3b82f6)' }}>
            <Eye size={18} className="text-white" />
          </div>
          <AnimatePresence>
            {!collapsed && (
              <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="font-display font-bold text-sm gradient-text-purple whitespace-nowrap">
                VisionGuide AI
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        {/* Nav Items */}
        <nav className="flex-1 py-4 overflow-y-auto">
          {NAV_ITEMS.map(item => {
            const Icon = iconComponents[item.icon] || Camera
            const isActive = pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href))
            const isEmergency = item.id === 'sos'
            return (
              <Link key={item.id} href={item.href}
                className={`flex items-center gap-3 mx-2 mb-1 px-3 py-2.5 rounded-xl transition-all duration-200 group
                  ${isActive
                    ? 'text-white'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }
                  ${collapsed ? 'justify-center' : ''}
                `}
                style={isActive ? {
                  background: isEmergency
                    ? 'linear-gradient(135deg, rgba(239,68,68,0.3), rgba(239,68,68,0.15))'
                    : 'linear-gradient(135deg, rgba(124,58,237,0.3), rgba(59,130,246,0.15))',
                  borderLeft: isEmergency ? '3px solid #ef4444' : '3px solid #7c3aed',
                } : {}}
                aria-label={item.label}
                title={collapsed ? item.label : undefined}
              >
                <Icon size={18} className={`flex-shrink-0 ${isEmergency && !isActive ? 'text-red-400' : ''}`} />
                <AnimatePresence>
                  {!collapsed && (
                    <motion.span initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }}
                      className="text-sm font-medium whitespace-nowrap">
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </Link>
            )
          })}
        </nav>

        {/* Collapse toggle */}
        <button onClick={() => setCollapsed(!collapsed)}
          className="flex items-center justify-center p-3 border-t border-white/5 text-slate-400 hover:text-white transition-colors"
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}>
          {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </motion.aside>

      {/* Mobile Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 bg-black/60 z-40 md:hidden" />
        )}
      </AnimatePresence>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.aside initial={{ x: -280 }} animate={{ x: 0 }} exit={{ x: -280 }}
            transition={{ type: 'spring', damping: 25 }}
            className="fixed left-0 top-0 h-full w-64 z-50 md:hidden flex flex-col border-r border-white/5"
            style={{ background: 'rgba(10,14,26,0.98)', backdropFilter: 'blur(20px)' }}>
            <div className="flex items-center justify-between p-4 border-b border-white/5">
              <span className="font-display font-bold gradient-text-purple">VisionGuide AI</span>
              <button onClick={() => setMobileOpen(false)} className="text-slate-400 hover:text-white p-1">
                <X size={20} />
              </button>
            </div>
            <nav className="flex-1 py-4 overflow-y-auto">
              {NAV_ITEMS.map(item => {
                const Icon = iconComponents[item.icon] || Camera
                const isActive = pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href))
                return (
                  <Link key={item.id} href={item.href} onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-3 mx-2 mb-1 px-3 py-2.5 rounded-xl text-sm font-medium transition-all
                      ${isActive ? 'text-white' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
                    style={isActive ? { background: 'linear-gradient(135deg,rgba(124,58,237,0.3),rgba(59,130,246,0.15))', borderLeft: '3px solid #7c3aed' } : {}}>
                    <Icon size={18} />
                    {item.label}
                  </Link>
                )
              })}
            </nav>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-white/5"
          style={{ background: 'rgba(10,14,26,0.8)', backdropFilter: 'blur(20px)' }}>
          <div className="flex items-center gap-3">
            <button onClick={() => setMobileOpen(true)} className="md:hidden p-2 text-slate-400 hover:text-white">
              <Menu size={20} />
            </button>
            <div className="hidden sm:block text-sm text-slate-400">
              <span className="text-slate-500">AI Assistant</span>
              <span className="mx-2">·</span>
              <span className="text-emerald-400">All Systems Online</span>
            </div>
          </div>
          <StatusBar />
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6">
          <motion.div key={pathname} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}>
            {children}
          </motion.div>
        </main>
      </div>

      {/* Floating AI Assistant Button */}
      <motion.div
        className="fixed bottom-6 right-6 z-30"
        animate={{ y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <Link href="/dashboard/voice" aria-label="Open Voice Assistant"
          className="w-14 h-14 rounded-full flex items-center justify-center shadow-lg glow-purple relative"
          style={{ background: 'linear-gradient(135deg,#7c3aed,#3b82f6)' }}>
          <Mic size={22} className="text-white" />
          <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-emerald-400 border-2 border-navy-900 pulse-dot" />
        </Link>
      </motion.div>
    </div>
  )
}
