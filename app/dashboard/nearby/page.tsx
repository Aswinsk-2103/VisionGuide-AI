'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPin, Phone, Navigation2, Star, Clock, Search, Hospital, Shield, Bus, Cross, Building2 } from 'lucide-react'
import { useSpeech } from '@/hooks/useSpeech'
import { MOCK_NEARBY_PLACES, NEARBY_CATEGORIES } from '@/lib/mockData'
import { useGeolocation } from '@/hooks/useGeolocation'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'

const categoryIcons: Record<string, any> = { Hospital, Shield, Bus, Cross, Building2 }
const allPlaces = MOCK_NEARBY_PLACES

type CategoryKey = keyof typeof MOCK_NEARBY_PLACES

export default function NearbyPlaces() {
  const [activeCategory, setActiveCategory] = useState<CategoryKey>('hospital')
  const [search, setSearch] = useState('')
  const { speak } = useSpeech()
  const { position } = useGeolocation()
  const router = useRouter()

  const places = (allPlaces[activeCategory] || []).filter((p: any) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  )

  const announce = (place: any) => {
    speak(`${place.name} is ${place.distance} away, to your ${place.direction}.`)
  }

  const navigate = (place: any) => {
    toast.success(`Navigating to ${place.name}`)
    router.push('/dashboard/navigation')
  }

  return (
    <div className="page-transition space-y-5">
      <div>
        <h1 className="font-display font-bold text-2xl text-white flex items-center gap-2">
          <MapPin size={24} className="text-sky-400" /> Nearby Places
        </h1>
        <p className="text-slate-400 text-sm mt-1">Find essential services around you</p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
        <input value={search} onChange={e => setSearch(e.target.value)}
          placeholder="Search nearby places…"
          className="w-full glass rounded-xl pl-9 pr-4 py-3 text-sm text-white placeholder-slate-500 border border-white/10 focus:border-sky-500/50 focus:outline-none"
          style={{ background: 'rgba(255,255,255,0.04)' }} />
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2">
        {NEARBY_CATEGORIES.map(cat => {
          const Icon = categoryIcons[cat.icon] || MapPin
          return (
            <button key={cat.id} onClick={() => setActiveCategory(cat.id as CategoryKey)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                activeCategory === cat.id ? 'text-white' : 'glass text-slate-400 hover:text-white border border-white/5'
              }`}
              style={activeCategory === cat.id ? {
                background: 'linear-gradient(135deg,rgba(14,165,233,0.3),rgba(59,130,246,0.2))',
                border: '1px solid rgba(14,165,233,0.4)'
              } : {}}>
              <Icon size={14} /> {cat.label}
            </button>
          )
        })}
      </div>

      {/* Places List */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <AnimatePresence>
          {places.map((place: any, i: number) => (
            <motion.div key={place.id}
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }} transition={{ delay: i * 0.07 }}
              className="glass module-card rounded-2xl p-5 border border-white/5">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-semibold text-white text-sm">{place.name}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={`w-2 h-2 rounded-full ${place.open ? 'bg-emerald-400' : 'bg-red-400'}`} />
                    <span className={`text-xs ${place.open ? 'text-emerald-400' : 'text-red-400'}`}>
                      {place.open ? 'Open' : 'Closed'}
                    </span>
                    {place.rating && (
                      <div className="flex items-center gap-0.5 text-xs text-yellow-400">
                        <Star size={10} fill="currentColor" /> {place.rating}
                      </div>
                    )}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sky-400 font-bold text-sm">{place.distance}</div>
                  <div className="text-slate-500 text-xs">{place.direction}</div>
                </div>
              </div>
              <div className="flex gap-2 mt-3">
                <button onClick={() => announce(place)}
                  className="flex-1 py-2 rounded-lg text-xs font-medium transition-all glass glass-hover text-slate-300">
                  📢 Announce
                </button>
                <button onClick={() => navigate(place)}
                  className="flex-1 py-2 rounded-lg text-xs font-medium text-white"
                  style={{ background: 'linear-gradient(135deg,rgba(14,165,233,0.4),rgba(59,130,246,0.3))', border: '1px solid rgba(14,165,233,0.4)' }}>
                  🗺 Navigate
                </button>
                {place.phone && (
                  <a href={`tel:${place.phone}`}
                    className="px-3 py-2 rounded-lg glass glass-hover text-emerald-400 flex items-center"
                    aria-label={`Call ${place.name}`}>
                    <Phone size={12} />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        {places.length === 0 && (
          <div className="col-span-3 text-center py-12 text-slate-500">
            <MapPin size={36} className="mx-auto mb-3 opacity-30" />
            <p className="text-sm">No places found</p>
          </div>
        )}
      </div>

      {/* Current location reminder */}
      <div className="glass rounded-xl p-3 border border-white/5 flex items-center gap-3 text-xs text-slate-400">
        <MapPin size={14} className="text-sky-400" />
        Results near: {position?.address?.split(',').slice(0, 2).join(',') || 'Connaught Place, New Delhi'}
      </div>
    </div>
  )
}
