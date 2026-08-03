'use client'
import dynamic from 'next/dynamic'
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Navigation2, Search, Volume2, MapPin, Bus, Landmark, Shield, Crosshair } from 'lucide-react'
import { useGeolocation } from '@/hooks/useGeolocation'
import { useSpeech } from '@/hooks/useSpeech'

// Dynamic import to avoid SSR issues with Leaflet
const MapView = dynamic(() => import('@/components/MapView'), { ssr: false, loading: () => (
  <div className="w-full h-full flex items-center justify-center bg-navy-900 rounded-2xl">
    <div className="text-center text-slate-500">
      <div className="w-10 h-10 border-2 border-blue-500/30 border-t-blue-500 rounded-full animate-spin mx-auto mb-3" />
      <p className="text-sm">Loading map…</p>
    </div>
  </div>
)})

const MOCK_DIRECTIONS = [
  { step: 1, instruction: 'Head north on MG Road toward Park Street', distance: '200m', icon: '↑' },
  { step: 2, instruction: 'Turn right onto Barakhamba Road', distance: '150m', icon: '→' },
  { step: 3, instruction: 'Continue straight for 300 meters', distance: '300m', icon: '↑' },
  { step: 4, instruction: 'Turn left at the traffic signal', distance: '50m', icon: '←' },
  { step: 5, instruction: 'Your destination is on the right', distance: '10m', icon: '🏁' },
]

export default function NavigationPage() {
  const { position, loading } = useGeolocation()
  const { speak } = useSpeech()
  const [destination, setDestination] = useState('')
  const [navigating, setNavigating] = useState(false)
  const [currentStep, setCurrentStep] = useState(0)

  const startNav = () => {
    if (!destination) return
    setNavigating(true)
    setCurrentStep(0)
    speak(`Starting navigation to ${destination}. ${MOCK_DIRECTIONS[0].instruction}`)
  }

  const nextStep = () => {
    if (currentStep < MOCK_DIRECTIONS.length - 1) {
      const next = currentStep + 1
      setCurrentStep(next)
      speak(MOCK_DIRECTIONS[next].instruction)
    } else {
      speak('You have reached your destination.')
      setNavigating(false)
    }
  }

  return (
    <div className="page-transition space-y-5 h-full">
      <div>
        <h1 className="font-display font-bold text-2xl text-white flex items-center gap-2">
          <Navigation2 size={24} className="text-violet-400" /> Smart Navigation
        </h1>
        <p className="text-slate-400 text-sm mt-1">GPS-powered walking directions with voice guidance</p>
      </div>

      {/* Search Bar */}
      <div className="flex gap-2">
        <div className="flex-1 relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input value={destination} onChange={e => setDestination(e.target.value)}
            placeholder="Search destination…" id="destination-input"
            className="w-full glass rounded-xl pl-9 pr-4 py-3 text-sm text-white placeholder-slate-500 border border-white/10 focus:border-purple-500/50 focus:outline-none"
            style={{ background: 'rgba(255,255,255,0.04)' }}
            onKeyDown={e => e.key === 'Enter' && startNav()}
          />
        </div>
        <button onClick={startNav} disabled={!destination} id="start-nav-btn"
          className="btn-primary px-5 py-2.5 text-sm flex items-center gap-2 disabled:opacity-40">
          <Navigation2 size={16} /> Go
        </button>
      </div>

      <div className="grid lg:grid-cols-3 gap-5">
        {/* Map */}
        <div className="lg:col-span-2 glass rounded-2xl border border-white/5 overflow-hidden" style={{ height: '400px' }}>
          <MapView position={position} />
        </div>

        {/* Directions Panel */}
        <div className="space-y-3">
          {/* GPS Status */}
          <div className="glass rounded-xl p-4 border border-white/5">
            <div className="flex items-center gap-2 mb-2">
              <Crosshair size={14} className="text-blue-400" />
              <span className="text-xs font-semibold text-slate-300">YOUR LOCATION</span>
            </div>
            {loading ? (
              <div className="skeleton h-4 w-3/4" />
            ) : (
              <p className="text-sm text-white">{position?.address?.split(',').slice(0, 2).join(',') || 'Acquiring GPS…'}</p>
            )}
          </div>

          {/* Navigation Steps */}
          {navigating ? (
            <div className="space-y-2">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-slate-400">DIRECTIONS TO {destination.toUpperCase()}</span>
                <button onClick={() => setNavigating(false)} className="text-xs text-red-400 hover:text-red-300">Stop</button>
              </div>
              {MOCK_DIRECTIONS.map((d, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 }}
                  className={`glass rounded-xl p-3 border transition-all ${
                    i === currentStep
                      ? 'border-purple-500/50 bg-purple-500/10'
                      : i < currentStep
                      ? 'border-emerald-500/20 opacity-50'
                      : 'border-white/5'
                  }`}>
                  <div className="flex items-start gap-3">
                    <span className="text-xl">{d.icon}</span>
                    <div>
                      <p className="text-sm text-white">{d.instruction}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{d.distance}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
              <button onClick={nextStep} className="w-full btn-primary py-2.5 text-sm">
                {currentStep < MOCK_DIRECTIONS.length - 1 ? '▶ Next Step' : '✓ Arrived'}
              </button>
            </div>
          ) : (
            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-400 mb-3">QUICK NAVIGATE</p>
              {['Home', 'Apollo Hospital', 'Nearest Bus Stop', 'Police Station'].map(dest => (
                <button key={dest}
                  onClick={() => { setDestination(dest); startNav() }}
                  className="w-full glass glass-hover rounded-xl px-4 py-3 text-left text-sm text-slate-300 hover:text-white border border-white/5 flex items-center gap-2 transition-all">
                  <MapPin size={14} className="text-purple-400" /> {dest}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
