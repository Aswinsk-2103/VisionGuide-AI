'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Users, Camera, Plus, Volume2, Loader2, UserCheck, UserX } from 'lucide-react'
import { useCamera } from '@/hooks/useCamera'
import { useSpeech } from '@/hooks/useSpeech'
import { recognizeFace } from '@/lib/mockAI'
import { MOCK_FACES } from '@/lib/mockData'
import toast from 'react-hot-toast'

export default function FaceRecognition() {
  const { videoRef, canvasRef, isActive, startCamera, stopCamera } = useCamera()
  const { speak } = useSpeech()
  const [faces, setFaces] = useState(MOCK_FACES)
  const [recognizing, setRecognizing] = useState(false)
  const [recognized, setRecognized] = useState<any>(null)
  const [showAdd, setShowAdd] = useState(false)
  const [newName, setNewName] = useState('')
  const [newRelation, setNewRelation] = useState('Family')

  const runRecognition = async () => {
    setRecognizing(true)
    setRecognized(null)
    try {
      const result = await recognizeFace()
      setRecognized(result)
      if (result) {
        speak(`${result.name} recognized. Your ${result.relation} is nearby.`)
        toast.success(`Recognized: ${result.name}`)
      } else {
        speak('Unknown person detected.')
        toast('Unknown person')
      }
    } finally {
      setRecognizing(false)
    }
  }

  const addFace = () => {
    if (!newName) return
    const colors = ['#ec4899', '#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444']
    setFaces(f => [...f, {
      id: f.length + 1,
      name: newName,
      relation: newRelation,
      avatar: newName[0].toUpperCase(),
      color: colors[Math.floor(Math.random() * colors.length)],
      lastSeen: 'Just added'
    }])
    setNewName('')
    setShowAdd(false)
    toast.success(`${newName} added to Face Library`)
  }

  return (
    <div className="page-transition space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-bold text-2xl text-white flex items-center gap-2">
            <Users size={24} className="text-amber-400" /> Face Recognition
          </h1>
          <p className="text-slate-400 text-sm mt-1">Identify family and friends automatically</p>
        </div>
        <button onClick={() => setShowAdd(!showAdd)} id="add-face-btn"
          className="btn-primary text-sm px-4 py-2.5 flex items-center gap-2">
          <Plus size={16} /> Add Face
        </button>
      </div>

      {/* Add Face Form */}
      <AnimatePresence>
        {showAdd && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
            className="glass rounded-2xl p-4 border border-white/5">
            <div className="flex flex-wrap gap-3 items-end">
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Name</label>
                <input value={newName} onChange={e => setNewName(e.target.value)} placeholder="Person's name"
                  className="glass rounded-xl px-3 py-2 text-sm text-white border border-white/10 focus:border-purple-500/50 focus:outline-none"
                  style={{ background: 'rgba(255,255,255,0.04)' }} />
              </div>
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Relation</label>
                <select value={newRelation} onChange={e => setNewRelation(e.target.value)}
                  className="glass rounded-xl px-3 py-2 text-sm text-white border border-white/10 focus:outline-none"
                  style={{ background: 'rgba(15,22,40,0.9)' }}>
                  {['Family', 'Friend', 'Doctor', 'Colleague', 'Neighbor'].map(r => (
                    <option key={r} value={r}>{r}</option>
                  ))}
                </select>
              </div>
              <button onClick={addFace} className="btn-primary text-sm px-5 py-2">Save</button>
              <button onClick={() => setShowAdd(false)} className="text-sm text-slate-400 hover:text-white px-3 py-2">Cancel</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid lg:grid-cols-3 gap-5">
        {/* Camera + Recognition */}
        <div className="lg:col-span-2 space-y-4">
          <div className="glass rounded-2xl border border-white/5 overflow-hidden">
            <div className="relative bg-black aspect-video">
              <video ref={videoRef} className="w-full h-full object-cover" muted playsInline />
              <canvas ref={canvasRef} className="hidden" />
              {!isActive && (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-500 gap-3">
                  <Users size={40} className="opacity-30" />
                  <p className="text-sm">Point camera at a face</p>
                </div>
              )}
              {recognizing && (
                <div className="absolute inset-0 flex items-center justify-center"
                  style={{ background: 'rgba(0,0,0,0.6)' }}>
                  <div className="text-center">
                    <div className="w-24 h-24 border-4 border-amber-500/30 border-t-amber-500 rounded-full animate-spin mx-auto mb-3" />
                    <p className="text-amber-300 text-sm">Analyzing face…</p>
                  </div>
                </div>
              )}
              {/* Recognition overlay */}
              {recognized && isActive && !recognizing && (
                <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
                  className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2"
                  style={{ width: 120, height: 140, border: '2px solid #10b981', borderRadius: 12, boxShadow: '0 0 20px rgba(16,185,129,0.5)' }}>
                  <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 glass px-3 py-1.5 rounded-lg text-xs text-emerald-300 whitespace-nowrap">
                    {recognized.name} · {recognized.confidence.toFixed(0)}%
                  </div>
                </motion.div>
              )}
            </div>
            <div className="p-4 flex gap-2">
              {!isActive
                ? <button onClick={startCamera} className="btn-primary text-sm px-5 py-2.5">Start Camera</button>
                : <button onClick={stopCamera} className="text-sm px-5 py-2.5 rounded-xl text-white font-semibold"
                  style={{ background: 'rgba(239,68,68,0.2)', border: '1px solid rgba(239,68,68,0.4)' }}>Stop</button>
              }
              <button onClick={runRecognition} disabled={!isActive || recognizing} id="recognize-btn"
                className="btn-primary text-sm px-5 py-2.5 flex items-center gap-2 disabled:opacity-40">
                {recognizing ? <Loader2 size={16} className="animate-spin" /> : <UserCheck size={16} />}
                {recognizing ? 'Recognizing…' : 'Recognize'}
              </button>
            </div>
          </div>

          {/* Recognition Result */}
          <AnimatePresence>
            {recognized !== null && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                className={`glass rounded-xl p-4 border flex items-center gap-4 ${
                  recognized ? 'border-emerald-500/30' : 'border-red-500/30'
                }`}
                style={{ background: recognized ? 'rgba(16,185,129,0.08)' : 'rgba(239,68,68,0.08)' }}>
                {recognized ? (
                  <>
                    <div className="w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold"
                      style={{ background: 'linear-gradient(135deg,#7c3aed,#3b82f6)' }}>
                      {recognized.name[0]}
                    </div>
                    <div>
                      <div className="text-white font-semibold">{recognized.name} recognized!</div>
                      <div className="text-emerald-400 text-sm">Your {recognized.relation} is nearby · {recognized.confidence.toFixed(1)}% confidence</div>
                    </div>
                    <UserCheck size={24} className="text-emerald-400 ml-auto" />
                  </>
                ) : (
                  <>
                    <UserX size={24} className="text-red-400" />
                    <div>
                      <div className="text-white font-semibold">Unknown Person</div>
                      <div className="text-red-400 text-sm">Face not in your library</div>
                    </div>
                  </>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Face Library */}
        <div className="space-y-3">
          <h2 className="text-sm font-semibold text-slate-300">Face Library ({faces.length})</h2>
          {faces.map((face, i) => (
            <motion.div key={face.id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="glass rounded-xl p-3 border border-white/5 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm"
                style={{ background: face.color, color: '#fff' }}>
                {face.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm text-white font-medium">{face.name}</div>
                <div className="text-xs text-slate-500">{face.relation} · {face.lastSeen}</div>
              </div>
              <button onClick={() => { speak(`${face.name}, your ${face.relation}`) }}
                className="p-1.5 glass glass-hover rounded-lg text-slate-400 hover:text-amber-400" aria-label={`Announce ${face.name}`}>
                <Volume2 size={13} />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
