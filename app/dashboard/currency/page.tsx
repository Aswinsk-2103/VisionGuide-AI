'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { IndianRupee, Camera, Volume2, Loader2, RefreshCw, History } from 'lucide-react'
import { useCamera } from '@/hooks/useCamera'
import { useSpeech } from '@/hooks/useSpeech'
import { detectCurrency } from '@/lib/mockAI'
import { CURRENCY_DENOMINATIONS } from '@/lib/constants'
import toast from 'react-hot-toast'

interface DetectionResult {
  denomination: number
  confidence: number
  time: string
}

export default function CurrencyDetector() {
  const { videoRef, canvasRef, isActive, startCamera, stopCamera } = useCamera()
  const { speak } = useSpeech()
  const [detecting, setDetecting] = useState(false)
  const [result, setResult] = useState<DetectionResult | null>(null)
  const [history, setHistory] = useState<DetectionResult[]>([])

  function now() {
    return new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
  }

  const detect = async () => {
    setDetecting(true)
    try {
      const res = await detectCurrency()
      const entry = { ...res, time: now() }
      setResult(entry)
      setHistory(h => [entry, ...h.slice(0, 9)])
      speak(`This is a ${res.denomination} rupee note.`)
      toast.success(`₹${res.denomination} detected!`)
    } finally {
      setDetecting(false)
    }
  }

  const noteInfo = result ? CURRENCY_DENOMINATIONS.find(d => d.value === result.denomination) : null

  return (
    <div className="page-transition space-y-5">
      <div>
        <h1 className="font-display font-bold text-2xl text-white flex items-center gap-2">
          <IndianRupee size={24} className="text-yellow-400" /> Currency Detector
        </h1>
        <p className="text-slate-400 text-sm mt-1">Identify Indian currency notes instantly</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-5">
        {/* Camera Panel */}
        <div className="lg:col-span-2 space-y-4">
          <div className="glass rounded-2xl border border-white/5 overflow-hidden">
            <div className="relative bg-black aspect-video">
              <video ref={videoRef} className="w-full h-full object-cover" muted playsInline />
              <canvas ref={canvasRef} className="hidden" />
              {!isActive && (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-500 gap-3">
                  <IndianRupee size={40} className="opacity-30" />
                  <p className="text-sm">Point camera at a currency note</p>
                </div>
              )}
              {detecting && (
                <div className="absolute inset-0 flex items-center justify-center"
                  style={{ background: 'rgba(0,0,0,0.6)' }}>
                  <div className="text-center">
                    <Loader2 size={36} className="text-yellow-400 animate-spin mx-auto mb-2" />
                    <p className="text-yellow-300 text-sm">Analyzing note…</p>
                  </div>
                </div>
              )}
              {/* Scanning overlay */}
              {isActive && !detecting && (
                <div className="absolute inset-4 border-2 rounded-xl pointer-events-none"
                  style={{ borderColor: 'rgba(251,191,36,0.5)' }}>
                  <div className="scan-line" style={{ background: 'linear-gradient(90deg,transparent,rgba(251,191,36,0.6),transparent)' }} />
                  <div className="absolute top-2 left-2 text-xs text-yellow-400 bg-black/50 px-2 py-1 rounded">Place note here</div>
                </div>
              )}
            </div>
            <div className="p-4 flex gap-2">
              {!isActive
                ? <button onClick={startCamera} className="btn-primary text-sm px-5 py-2.5">Start Camera</button>
                : <button onClick={stopCamera} className="text-sm px-5 py-2.5 rounded-xl text-white font-semibold"
                  style={{ background: 'rgba(239,68,68,0.2)', border: '1px solid rgba(239,68,68,0.4)' }}>Stop</button>
              }
              <button onClick={detect} disabled={!isActive || detecting} id="detect-currency-btn"
                className="btn-primary text-sm px-5 py-2.5 flex items-center gap-2 disabled:opacity-40"
                style={{ background: 'linear-gradient(135deg,#d97706,#f59e0b)' }}>
                {detecting ? <Loader2 size={16} className="animate-spin" /> : <IndianRupee size={16} />}
                {detecting ? 'Detecting…' : 'Detect Note'}
              </button>
            </div>
          </div>

          {/* Result Display */}
          <AnimatePresence>
            {result && (
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                className="glass rounded-2xl p-6 border flex items-center gap-6"
                style={{ borderColor: 'rgba(251,191,36,0.3)', background: 'rgba(251,191,36,0.06)' }}>
                {/* Note Preview */}
                <div className="w-32 h-20 rounded-xl flex items-center justify-center flex-shrink-0 font-bold text-3xl"
                  style={{
                    background: noteInfo?.color || '#888',
                    color: noteInfo?.textColor || '#fff',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.4)'
                  }}>
                  ₹{result.denomination}
                </div>
                <div className="flex-1">
                  <div className="text-3xl font-bold text-white mb-1">₹{result.denomination}</div>
                  <div className="text-yellow-400 text-sm font-medium mb-2">
                    {result.denomination === 10 ? 'Ten' : result.denomination === 20 ? 'Twenty' :
                      result.denomination === 50 ? 'Fifty' : result.denomination === 100 ? 'One Hundred' :
                        result.denomination === 200 ? 'Two Hundred' : result.denomination === 500 ? 'Five Hundred' : 'Two Thousand'} Rupees
                  </div>
                  <div className="text-xs text-slate-500">Confidence: {result.confidence.toFixed(1)}%</div>
                  <div className="mt-2 h-1.5 bg-white/10 rounded-full">
                    <motion.div initial={{ width: 0 }} animate={{ width: `${result.confidence}%` }}
                      className="h-full rounded-full bg-gradient-to-r from-yellow-500 to-amber-400" />
                  </div>
                </div>
                <button onClick={() => speak(`This is a ${result.denomination} rupee note.`)}
                  className="p-3 rounded-xl flex-shrink-0"
                  style={{ background: 'rgba(251,191,36,0.2)', border: '1px solid rgba(251,191,36,0.4)' }}
                  aria-label="Read denomination aloud">
                  <Volume2 size={20} className="text-yellow-400" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Panel: Denominations + History */}
        <div className="space-y-4">
          {/* Denominations Reference */}
          <div>
            <h3 className="text-xs font-semibold text-slate-400 mb-2">DENOMINATIONS</h3>
            <div className="grid grid-cols-2 gap-2">
              {CURRENCY_DENOMINATIONS.map(d => (
                <div key={d.value}
                  className={`rounded-lg p-2 text-center text-sm font-bold transition-all cursor-pointer ${
                    result?.denomination === d.value ? 'ring-2 ring-yellow-400' : ''
                  }`}
                  style={{ background: d.color, color: d.textColor }}
                  onClick={() => speak(`${d.value} rupees`)}>
                  ₹{d.value}
                </div>
              ))}
            </div>
          </div>

          {/* Detection History */}
          <div>
            <h3 className="text-xs font-semibold text-slate-400 mb-2 flex items-center gap-1">
              <History size={12} /> RECENT DETECTIONS
            </h3>
            {history.length === 0 ? (
              <p className="text-xs text-slate-600 text-center py-4">No detections yet</p>
            ) : (
              <div className="space-y-1.5">
                {history.map((h, i) => (
                  <div key={i} className="glass rounded-lg px-3 py-2 flex items-center justify-between border border-white/5">
                    <span className="text-white font-semibold text-sm">₹{h.denomination}</span>
                    <span className="text-xs text-slate-500">{h.time}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
