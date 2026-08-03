'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  Camera, Eye, FileText, Navigation2, Mic, Users, IndianRupee,
  Pill, AlertTriangle, MapPin, Settings, Wifi, Battery, Satellite,
  Brain, ThermometerSun, Clock, Phone, CalendarDays, Layers
} from 'lucide-react'
import { useGeolocation } from '@/hooks/useGeolocation'
import { MOCK_WEATHER, MOCK_SCHEDULE, MOCK_EMERGENCY_CONTACTS } from '@/lib/mockData'
import { NAV_ITEMS } from '@/lib/constants'

const iconComponents: Record<string, any> = {
  LayoutDashboard: Layers, Camera, Eye, FileText, Navigation2, Mic,
  Users, IndianRupee, Pill, AlertTriangle, MapPin, Settings,
}

const moduleColors = [
  'from-purple-600 to-blue-600', 'from-blue-600 to-cyan-600', 'from-cyan-600 to-teal-600',
  'from-violet-600 to-purple-600', 'from-pink-600 to-rose-600', 'from-indigo-600 to-blue-600',
  'from-amber-600 to-orange-600', 'from-emerald-600 to-teal-600', 'from-red-600 to-pink-600',
  'from-sky-600 to-blue-600', 'from-green-600 to-emerald-600', 'from-slate-600 to-zinc-600',
]

function StatusCard({ icon: Icon, label, value, color, pulse }: any) {
  return (
    <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
      className="glass rounded-xl p-4 border border-white/5 flex items-center gap-3">
      <div className={`w-10 h-10 rounded-lg flex items-center justify-center bg-gradient-to-br ${color}`}>
        <Icon size={18} className="text-white" />
      </div>
      <div>
        <div className="text-xs text-slate-500 mb-0.5">{label}</div>
        <div className={`text-sm font-semibold flex items-center gap-1.5 ${pulse ? 'text-emerald-400' : 'text-white'}`}>
          {pulse && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 pulse-dot" />}
          {value}
        </div>
      </div>
    </motion.div>
  )
}

export default function DashboardHome() {
  const { position, loading: gpsLoading } = useGeolocation()
  const [time, setTime] = useState('')
  const [date, setDate] = useState('')
  const [battery, setBattery] = useState(78)

  useEffect(() => {
    const update = () => {
      const now = new Date()
      setTime(now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' }))
      setDate(now.toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }))
    }
    update()
    const t = setInterval(update, 1000)
    return () => clearInterval(t)
  }, [])

  const modules = NAV_ITEMS.filter(n => n.id !== 'dashboard')

  return (
    <div className="space-y-6 page-transition">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-white">Dashboard</h1>
          <p className="text-slate-400 text-sm mt-1">{date}</p>
        </div>
        <div className="glass rounded-xl px-5 py-3 border border-white/5 text-center">
          <div className="font-display font-bold text-3xl gradient-text">{time}</div>
        </div>
      </div>

      {/* Status Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <StatusCard icon={Wifi} label="Internet" value="Online" color="from-emerald-600 to-teal-600" pulse />
        <StatusCard icon={Satellite} label="GPS" value={gpsLoading ? 'Acquiring…' : 'Active'} color="from-blue-600 to-cyan-600" pulse={!gpsLoading} />
        <StatusCard icon={Battery} label="Battery" value={`${battery}%`} color="from-yellow-600 to-amber-600" />
        <StatusCard icon={Camera} label="Camera" value="Ready" color="from-purple-600 to-violet-600" />
        <StatusCard icon={Brain} label="AI Status" value="Online" color="from-violet-600 to-purple-600" pulse />
        <StatusCard icon={Navigation2} label="Navigation" value="Standby" color="from-sky-600 to-blue-600" />
      </div>

      {/* Location + Weather Row */}
      <div className="grid md:grid-cols-2 gap-4">
        {/* Current Location */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="glass rounded-2xl p-5 border border-white/5">
          <div className="flex items-center gap-2 mb-3">
            <MapPin size={16} className="text-blue-400" />
            <span className="text-sm font-semibold text-white">Current Location</span>
          </div>
          {gpsLoading ? (
            <div className="space-y-2">
              <div className="skeleton h-4 w-3/4" />
              <div className="skeleton h-3 w-full" />
            </div>
          ) : (
            <>
              <p className="text-slate-300 text-sm leading-relaxed">
                {position?.address || 'Connaught Place, New Delhi, India'}
              </p>
              {position && (
                <p className="text-slate-500 text-xs mt-2">
                  {position.lat.toFixed(4)}, {position.lng.toFixed(4)} · ±{Math.round(position.accuracy)}m
                </p>
              )}
            </>
          )}
        </motion.div>

        {/* Weather */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
          className="glass rounded-2xl p-5 border border-white/5">
          <div className="flex items-center gap-2 mb-3">
            <ThermometerSun size={16} className="text-orange-400" />
            <span className="text-sm font-semibold text-white">Weather</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-4xl">{MOCK_WEATHER.icon}</span>
            <div>
              <div className="text-3xl font-bold text-white">{MOCK_WEATHER.temp}°C</div>
              <div className="text-slate-400 text-sm">{MOCK_WEATHER.condition}</div>
            </div>
            <div className="ml-auto text-xs text-slate-500 space-y-1">
              <div>Humidity: {MOCK_WEATHER.humidity}%</div>
              <div>Wind: {MOCK_WEATHER.wind}</div>
              <div>Feels: {MOCK_WEATHER.feelsLike}°C</div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Schedule + Emergency Contact */}
      <div className="grid md:grid-cols-2 gap-4">
        {/* Today's Schedule */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="glass rounded-2xl p-5 border border-white/5">
          <div className="flex items-center gap-2 mb-4">
            <CalendarDays size={16} className="text-purple-400" />
            <span className="text-sm font-semibold text-white">Today's Schedule</span>
          </div>
          <div className="space-y-3">
            {MOCK_SCHEDULE.map((item, i) => (
              <div key={i} className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 transition-colors">
                <span className="text-xs text-slate-500 w-12 flex-shrink-0">{item.time}</span>
                <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: 'linear-gradient(#7c3aed,#3b82f6)' }} />
                <div className="flex-1 min-w-0">
                  <div className="text-sm text-white truncate">{item.activity}</div>
                  {item.location && <div className="text-xs text-slate-500">{item.location}</div>}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Emergency Contacts */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
          className="glass rounded-2xl p-5 border border-white/5">
          <div className="flex items-center gap-2 mb-4">
            <Phone size={16} className="text-red-400" />
            <span className="text-sm font-semibold text-white">Emergency Contacts</span>
          </div>
          <div className="space-y-3">
            {MOCK_EMERGENCY_CONTACTS.map((c, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
                  style={{ background: 'linear-gradient(135deg,#7c3aed,#3b82f6)' }}>
                  {c.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm text-white">{c.name}</div>
                  <div className="text-xs text-slate-500">{c.phone}</div>
                </div>
                <a href={`tel:${c.phone}`} className="p-2 rounded-lg hover:bg-white/10 text-emerald-400 transition-colors"
                  aria-label={`Call ${c.name}`}>
                  <Phone size={14} />
                </a>
              </div>
            ))}
          </div>
          <Link href="/dashboard/sos"
            className="mt-4 w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-white text-sm font-semibold transition-all"
            style={{ background: 'linear-gradient(135deg,rgba(239,68,68,0.3),rgba(239,68,68,0.1))', border: '1px solid rgba(239,68,68,0.3)' }}>
            <AlertTriangle size={14} className="text-red-400" />
            Open Emergency SOS
          </Link>
        </motion.div>
      </div>

      {/* AI Modules Grid */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Brain size={16} className="text-purple-400" />
          <h2 className="text-sm font-semibold text-white">AI Modules</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3">
          {modules.map((item, i) => {
            const Icon = iconComponents[item.icon] || Camera
            const isEmergency = item.id === 'sos'
            return (
              <motion.div key={item.id}
                initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
                <Link href={item.href} aria-label={item.label}
                  className="module-card glass rounded-2xl p-4 border border-white/5 flex flex-col items-center gap-3 text-center block"
                  style={isEmergency ? { borderColor: 'rgba(239,68,68,0.3)' } : {}}>
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br ${isEmergency ? 'from-red-600 to-rose-700' : moduleColors[i]}`}>
                    <Icon size={20} className="text-white" />
                  </div>
                  <span className="text-xs font-medium text-slate-300 leading-tight">{item.label}</span>
                </Link>
              </motion.div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
