'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Pill, Plus, Bell, BellOff, Check, Trash2, Clock, History } from 'lucide-react'
import { useSpeech } from '@/hooks/useSpeech'
import { MOCK_MEDICINES } from '@/lib/mockData'
import toast from 'react-hot-toast'

interface Medicine {
  id: number
  name: string
  dosage: string
  time: string
  frequency: string
  taken: boolean
  color: string
}

export default function MedicineReminder() {
  const { speak } = useSpeech()
  const [medicines, setMedicines] = useState<Medicine[]>(MOCK_MEDICINES)
  const [showAdd, setShowAdd] = useState(false)
  const [form, setForm] = useState({ name: '', dosage: '', time: '08:00', frequency: 'Daily' })
  const [activeTab, setActiveTab] = useState<'today' | 'history'>('today')

  const COLORS = ['#3b82f6', '#10b981', '#8b5cf6', '#f59e0b', '#ec4899', '#ef4444', '#06b6d4']

  const addMedicine = () => {
    if (!form.name) return
    const newMed: Medicine = {
      id: Date.now(),
      name: form.name,
      dosage: form.dosage || '1 tablet',
      time: form.time,
      frequency: form.frequency,
      taken: false,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
    }
    setMedicines(m => [...m, newMed])
    setForm({ name: '', dosage: '', time: '08:00', frequency: 'Daily' })
    setShowAdd(false)
    toast.success(`${form.name} reminder added!`)
    speak(`Reminder set for ${form.name} at ${form.time}`)
  }

  const markTaken = (id: number) => {
    setMedicines(m => m.map(med =>
      med.id === id ? { ...med, taken: true } : med
    ))
    const med = medicines.find(m => m.id === id)
    if (med) {
      toast.success(`${med.name} marked as taken`)
      speak(`${med.name} marked as taken.`)
    }
  }

  const deleteMed = (id: number) => {
    setMedicines(m => m.filter(med => med.id !== id))
    toast('Medicine removed')
  }

  const pending = medicines.filter(m => !m.taken)
  const taken = medicines.filter(m => m.taken)
  const adherence = medicines.length > 0 ? Math.round((taken.length / medicines.length) * 100) : 0

  return (
    <div className="page-transition space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-bold text-2xl text-white flex items-center gap-2">
            <Pill size={24} className="text-emerald-400" /> Medicine Reminder
          </h1>
          <p className="text-slate-400 text-sm mt-1">Track your medications and receive voice reminders</p>
        </div>
        <button onClick={() => setShowAdd(!showAdd)} id="add-medicine-btn"
          className="btn-primary text-sm px-4 py-2.5 flex items-center gap-2"
          style={{ background: 'linear-gradient(135deg,#059669,#10b981)' }}>
          <Plus size={16} /> Add Medicine
        </button>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-3 gap-3">
        <div className="glass rounded-xl p-4 border border-white/5 text-center">
          <div className="text-2xl font-bold text-white">{medicines.length}</div>
          <div className="text-xs text-slate-500 mt-1">Total</div>
        </div>
        <div className="glass rounded-xl p-4 border border-white/5 text-center">
          <div className="text-2xl font-bold text-emerald-400">{taken.length}</div>
          <div className="text-xs text-slate-500 mt-1">Taken Today</div>
        </div>
        <div className="glass rounded-xl p-4 border border-white/5 text-center">
          <div className="text-2xl font-bold gradient-text">{adherence}%</div>
          <div className="text-xs text-slate-500 mt-1">Adherence</div>
        </div>
      </div>

      {/* Adherence bar */}
      <div className="glass rounded-xl p-4 border border-white/5">
        <div className="flex justify-between text-xs text-slate-400 mb-2">
          <span>Today's adherence</span>
          <span>{adherence}%</span>
        </div>
        <div className="h-2 bg-white/10 rounded-full">
          <motion.div initial={{ width: 0 }} animate={{ width: `${adherence}%` }}
            className="h-full rounded-full bg-gradient-to-r from-emerald-600 to-teal-400" />
        </div>
      </div>

      {/* Add Medicine Form */}
      <AnimatePresence>
        {showAdd && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
            className="glass rounded-2xl p-5 border border-emerald-500/20">
            <h3 className="text-sm font-semibold text-white mb-4">Add New Medicine</h3>
            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Medicine Name</label>
                <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  placeholder="e.g., Paracetamol"
                  className="w-full glass rounded-xl px-3 py-2.5 text-sm text-white border border-white/10 focus:border-emerald-500/50 focus:outline-none"
                  style={{ background: 'rgba(255,255,255,0.04)' }} />
              </div>
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Dosage</label>
                <input value={form.dosage} onChange={e => setForm(f => ({ ...f, dosage: e.target.value }))}
                  placeholder="e.g., 500mg"
                  className="w-full glass rounded-xl px-3 py-2.5 text-sm text-white border border-white/10 focus:border-emerald-500/50 focus:outline-none"
                  style={{ background: 'rgba(255,255,255,0.04)' }} />
              </div>
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Time</label>
                <input type="time" value={form.time} onChange={e => setForm(f => ({ ...f, time: e.target.value }))}
                  className="w-full glass rounded-xl px-3 py-2.5 text-sm text-white border border-white/10 focus:outline-none"
                  style={{ background: 'rgba(255,255,255,0.04)', colorScheme: 'dark' }} />
              </div>
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Frequency</label>
                <select value={form.frequency} onChange={e => setForm(f => ({ ...f, frequency: e.target.value }))}
                  className="w-full glass rounded-xl px-3 py-2.5 text-sm text-white border border-white/10 focus:outline-none"
                  style={{ background: 'rgba(15,22,40,0.9)' }}>
                  {['Daily', 'Twice Daily', 'Three Times Daily', 'Weekly', 'As Needed'].map(f => (
                    <option key={f} value={f}>{f}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex gap-2 mt-4">
              <button onClick={addMedicine}
                className="btn-primary text-sm px-6 py-2.5"
                style={{ background: 'linear-gradient(135deg,#059669,#10b981)' }}>Save Reminder</button>
              <button onClick={() => setShowAdd(false)} className="text-sm text-slate-400 hover:text-white px-4 py-2.5">Cancel</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tabs */}
      <div className="flex gap-2">
        {[{ id: 'today', label: `Pending (${pending.length})` }, { id: 'history', label: `Taken (${taken.length})` }].map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id as any)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              activeTab === tab.id ? 'text-white' : 'glass text-slate-400 border border-white/5'
            }`}
            style={activeTab === tab.id ? { background: 'linear-gradient(135deg,rgba(5,150,105,0.3),rgba(16,185,129,0.2))', border: '1px solid rgba(16,185,129,0.4)' } : {}}>
            {tab.label}
          </button>
        ))}
      </div>

      {/* Medicine List */}
      <div className="space-y-3">
        <AnimatePresence>
          {(activeTab === 'today' ? pending : taken).map((med, i) => (
            <motion.div key={med.id}
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: -20 }}
              transition={{ delay: i * 0.05 }}
              className={`glass rounded-xl p-4 border border-white/5 flex items-center gap-4 ${med.taken ? 'opacity-60' : ''}`}>
              {/* Color indicator */}
              <div className="w-2 h-12 rounded-full flex-shrink-0" style={{ background: med.color }} />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-white font-semibold">{med.name}</span>
                  {med.taken && <Check size={14} className="text-emerald-400" />}
                </div>
                <div className="text-sm text-slate-400">{med.dosage} · {med.frequency}</div>
                <div className="flex items-center gap-1 text-xs text-slate-500 mt-0.5">
                  <Clock size={11} /> {med.time}
                </div>
              </div>
              <div className="flex items-center gap-2">
                {!med.taken && (
                  <button onClick={() => markTaken(med.id)} id={`take-${med.id}`}
                    className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg font-medium transition-all"
                    style={{ background: 'rgba(16,185,129,0.2)', color: '#10b981', border: '1px solid rgba(16,185,129,0.4)' }}>
                    <Check size={12} /> Take
                  </button>
                )}
                <button onClick={() => deleteMed(med.id)}
                  className="p-1.5 glass glass-hover rounded-lg text-slate-500 hover:text-red-400 transition-colors">
                  <Trash2 size={13} />
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        {(activeTab === 'today' ? pending : taken).length === 0 && (
          <div className="text-center py-10 text-slate-500">
            <Pill size={36} className="mx-auto mb-3 opacity-30" />
            <p className="text-sm">{activeTab === 'today' ? 'All medicines taken! 🎉' : 'No medicines taken yet'}</p>
          </div>
        )}
      </div>
    </div>
  )
}
