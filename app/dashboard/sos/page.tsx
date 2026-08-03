'use client'
import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { AlertTriangle, Phone, MapPin, Mic, X, CheckCircle, Plus, Trash2, Shield } from 'lucide-react'
import { useSpeech } from '@/hooks/useSpeech'
import { useGeolocation } from '@/hooks/useGeolocation'
import { MOCK_EMERGENCY_CONTACTS } from '@/lib/mockData'
import toast from 'react-hot-toast'

export default function EmergencySOS() {
  const { speak, startListening, isListening } = useSpeech()
  const { position } = useGeolocation()
  const [sosActive, setSosActive] = useState(false)
  const [countdown, setCountdown] = useState(5)
  const [sent, setSent] = useState(false)
  const [contacts, setContacts] = useState(MOCK_EMERGENCY_CONTACTS)
  const [showAddContact, setShowAddContact] = useState(false)
  const [newContact, setNewContact] = useState({ name: '', phone: '', relation: 'Family' })
  const timerRef = useRef<any>(null)

  // Voice trigger for "Help me"
  const listenForHelp = () => {
    startListening((transcript) => {
      if (transcript.toLowerCase().includes('help') || transcript.toLowerCase().includes('sos')) {
        triggerSOS()
      }
    })
  }

  const triggerSOS = () => {
    setSosActive(true)
    setSent(false)
    setCountdown(5)
    speak('Emergency SOS activated. Sending alert in 5 seconds. Say cancel to stop.')
  }

  const cancelSOS = () => {
    clearInterval(timerRef.current)
    setSosActive(false)
    setCountdown(5)
    speak('SOS cancelled.')
    toast('SOS Cancelled')
  }

  useEffect(() => {
    if (sosActive && !sent) {
      timerRef.current = setInterval(() => {
        setCountdown(c => {
          if (c <= 1) {
            clearInterval(timerRef.current)
            setSent(true)
            setSosActive(false)
            speak(`Emergency alert sent to ${contacts.length} contacts. Your location has been shared.`)
            toast.success('🆘 Emergency alert sent!')
            return 0
          }
          speak(`${c - 1}`)
          return c - 1
        })
      }, 1000)
    }
    return () => clearInterval(timerRef.current)
  }, [sosActive, sent])

  const addContact = () => {
    if (!newContact.name || !newContact.phone) return
    setContacts(c => [...c, { ...newContact, id: Date.now(), avatar: newContact.name[0].toUpperCase() }])
    setNewContact({ name: '', phone: '', relation: 'Family' })
    setShowAddContact(false)
    toast.success('Contact added!')
  }

  return (
    <div className="page-transition space-y-5">
      <div>
        <h1 className="font-display font-bold text-2xl text-white flex items-center gap-2">
          <AlertTriangle size={24} className="text-red-400" /> Emergency SOS
        </h1>
        <p className="text-slate-400 text-sm mt-1">One-touch emergency alert to your contacts</p>
      </div>

      {/* SOS Button */}
      <div className="flex flex-col items-center py-8">
        {!sosActive && !sent ? (
          <div className="relative flex items-center justify-center mb-6">
            {/* Outer ring decoration */}
            <div className="absolute w-64 h-64 rounded-full border border-red-500/20 animate-ping" style={{ animationDuration: '3s' }} />
            <div className="absolute w-52 h-52 rounded-full border border-red-500/30 animate-ping" style={{ animationDuration: '2.5s', animationDelay: '0.5s' }} />
            <motion.button
              id="sos-button"
              onClick={triggerSOS}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative w-44 h-44 rounded-full flex flex-col items-center justify-center text-white font-bold shadow-2xl glow-red cursor-pointer z-10"
              style={{ background: 'linear-gradient(135deg,#dc2626,#b91c1c)' }}
              aria-label="Emergency SOS Button">
              <AlertTriangle size={40} className="mb-2" />
              <span className="text-xl font-black tracking-wider">SOS</span>
              <span className="text-xs font-normal mt-1 opacity-80">Hold to send</span>
            </motion.button>
          </div>
        ) : sosActive ? (
          <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }}
            className="flex flex-col items-center gap-4 mb-6">
            <div className="relative w-48 h-48 rounded-full flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg,#dc2626,#b91c1c)' }}>
              <div className="absolute inset-0 rounded-full bg-red-500 sos-ring" />
              <div className="absolute inset-0 rounded-full bg-red-600 sos-ring" style={{ animationDelay: '0.5s' }} />
              <div className="text-white text-center z-10">
                <div className="text-6xl font-black">{countdown}</div>
                <div className="text-sm mt-1">Sending in…</div>
              </div>
            </div>
            <button onClick={cancelSOS} id="cancel-sos-btn"
              className="flex items-center gap-2 px-8 py-3 rounded-xl text-white font-semibold"
              style={{ background: 'rgba(55,65,81,0.8)', border: '1px solid rgba(255,255,255,0.2)' }}>
              <X size={18} /> Cancel SOS
            </button>
          </motion.div>
        ) : (
          <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }}
            className="flex flex-col items-center gap-3 mb-6">
            <div className="w-32 h-32 rounded-full flex items-center justify-center"
              style={{ background: 'rgba(16,185,129,0.2)', border: '2px solid rgba(16,185,129,0.5)' }}>
              <CheckCircle size={48} className="text-emerald-400" />
            </div>
            <p className="text-emerald-400 font-semibold">Alert Sent!</p>
            <p className="text-slate-400 text-sm text-center max-w-xs">
              Emergency contacts notified. Location shared with {contacts.length} contacts.
            </p>
            <button onClick={() => setSent(false)} className="btn-primary text-sm px-6 py-2.5">Reset</button>
          </motion.div>
        )}

        {/* Voice activation */}
        <button onClick={listenForHelp}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${
            isListening ? 'text-red-300' : 'text-slate-400 hover:text-white'
          }`}
          style={{
            background: isListening ? 'rgba(239,68,68,0.1)' : 'rgba(255,255,255,0.04)',
            border: isListening ? '1px solid rgba(239,68,68,0.4)' : '1px solid rgba(255,255,255,0.08)'
          }}>
          <Mic size={16} className={isListening ? 'text-red-400 animate-pulse' : ''} />
          {isListening ? 'Listening for "Help me"…' : 'Voice Activation: Say "Help me"'}
        </button>
      </div>

      {/* Location Card */}
      <div className="glass rounded-xl p-4 border border-white/5 flex items-center gap-3">
        <MapPin size={18} className="text-blue-400 flex-shrink-0" />
        <div>
          <div className="text-xs text-slate-500">Location to be shared</div>
          <div className="text-sm text-white">{position?.address?.split(',').slice(0, 3).join(',') || 'Acquiring GPS location…'}</div>
          {position && <div className="text-xs text-slate-500">{position.lat.toFixed(5)}, {position.lng.toFixed(5)}</div>}
        </div>
      </div>

      {/* Emergency Contacts */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-white flex items-center gap-2">
            <Shield size={14} className="text-red-400" /> Emergency Contacts
          </h2>
          <button onClick={() => setShowAddContact(!showAddContact)}
            className="text-xs text-slate-400 hover:text-white flex items-center gap-1">
            <Plus size={12} /> Add
          </button>
        </div>

        <AnimatePresence>
          {showAddContact && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
              className="glass rounded-xl p-4 border border-red-500/20 mb-3">
              <div className="grid grid-cols-2 gap-2 mb-3">
                <input value={newContact.name} onChange={e => setNewContact(n => ({ ...n, name: e.target.value }))}
                  placeholder="Name" className="glass rounded-lg px-3 py-2 text-sm text-white border border-white/10 focus:outline-none"
                  style={{ background: 'rgba(255,255,255,0.04)' }} />
                <input value={newContact.phone} onChange={e => setNewContact(n => ({ ...n, phone: e.target.value }))}
                  placeholder="Phone number" className="glass rounded-lg px-3 py-2 text-sm text-white border border-white/10 focus:outline-none"
                  style={{ background: 'rgba(255,255,255,0.04)' }} />
              </div>
              <div className="flex gap-2">
                <button onClick={addContact} className="btn-primary text-xs px-4 py-2"
                  style={{ background: 'linear-gradient(135deg,#dc2626,#b91c1c)' }}>Add Contact</button>
                <button onClick={() => setShowAddContact(false)} className="text-xs text-slate-400 px-3 py-2">Cancel</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="space-y-2">
          {contacts.map((c, i) => (
            <motion.div key={c.id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.07 }}
              className="glass rounded-xl p-3 border border-white/5 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0"
                style={{ background: 'linear-gradient(135deg,#dc2626,#b91c1c)' }}>
                {c.avatar}
              </div>
              <div className="flex-1">
                <div className="text-sm text-white font-medium">{c.name}</div>
                <div className="text-xs text-slate-500">{c.phone} · {c.relation}</div>
              </div>
              <div className="flex gap-2">
                <a href={`tel:${c.phone}`}
                  className="p-2 rounded-lg text-emerald-400 hover:bg-emerald-400/10 transition-colors"
                  aria-label={`Call ${c.name}`}>
                  <Phone size={14} />
                </a>
                <button onClick={() => setContacts(cs => cs.filter(x => x.id !== c.id))}
                  className="p-2 rounded-lg text-slate-500 hover:text-red-400 transition-colors">
                  <Trash2 size={13} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
