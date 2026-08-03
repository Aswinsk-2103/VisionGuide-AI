'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Eye, Loader2, Volume2, RefreshCw, AlertCircle, ShieldAlert } from 'lucide-react'
import { useCamera } from '@/hooks/useCamera'
import { useSpeech } from '@/hooks/useSpeech'
import { describeScene } from '@/lib/mockAI'

export default function SceneDescription() {
  const { videoRef, canvasRef, isActive, error, startCamera, stopCamera } = useCamera()
  const { speak, isSpeaking, stopSpeaking } = useSpeech()
  const [scene, setScene] = useState<{ text: string; objects: string[]; hazards: string[]; confidence: number } | null>(null)
  const [loading, setLoading] = useState(false)
  const [wordIndex, setWordIndex] = useState(0)

  const analyzeScene = async () => {
    setLoading(true)
    setScene(null)
    try {
      const result = await describeScene()
      setScene(result)
      setWordIndex(0)
      // Animate word reveal
      const words = result.text.split(' ')
      for (let i = 0; i <= words.length; i++) {
        await new Promise(r => setTimeout(r, 60))
        setWordIndex(i)
      }
    } finally {
      setLoading(false)
    }
  }

  const readScene = () => {
    if (!scene) return
    isSpeaking ? stopSpeaking() : speak(scene.text, 0.9)
  }

  const words = scene?.text.split(' ') || []

  return (
    <div className="page-transition space-y-5">
      <div>
        <h1 className="font-display font-bold text-2xl text-white flex items-center gap-2">
          <Eye size={24} className="text-blue-400" /> Scene Description
        </h1>
        <p className="text-slate-400 text-sm mt-1">AI-powered natural language description of your surroundings</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-5">
        {/* Camera Panel */}
        <div className="glass rounded-2xl border border-white/5 overflow-hidden">
          <div className="relative bg-black aspect-video">
            <video ref={videoRef} className="w-full h-full object-cover" muted playsInline />
            <canvas ref={canvasRef} className="hidden" />
            {!isActive && (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-500 gap-3">
                <Eye size={48} className="opacity-30" />
                <p className="text-sm">Start camera to analyze scene</p>
              </div>
            )}
            {isActive && (
              <div className="absolute top-3 left-3 glass px-2.5 py-1 rounded-full flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-blue-400 pulse-dot" />
                <span className="text-xs text-white">Camera Active</span>
              </div>
            )}
            {loading && (
              <div className="absolute inset-0 flex items-center justify-center"
                style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }}>
                <div className="text-center">
                  <div className="w-16 h-16 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin mx-auto mb-3" />
                  <p className="text-sm text-blue-300">Analyzing scene…</p>
                  <p className="text-xs text-slate-500 mt-1">Gemini Vision AI</p>
                </div>
              </div>
            )}
          </div>
          <div className="p-4 flex flex-wrap gap-2">
            {!isActive ? (
              <button onClick={startCamera} className="btn-primary text-sm px-5 py-2.5 flex items-center gap-2">
                <Eye size={16} /> Start Camera
              </button>
            ) : (
              <button onClick={stopCamera}
                className="text-sm px-5 py-2.5 rounded-xl font-semibold text-white flex items-center gap-2"
                style={{ background: 'rgba(239,68,68,0.2)', border: '1px solid rgba(239,68,68,0.4)' }}>
                Stop
              </button>
            )}
            <button onClick={analyzeScene} disabled={!isActive || loading}
              className="btn-primary text-sm px-5 py-2.5 flex items-center gap-2 disabled:opacity-40">
              {loading ? <Loader2 size={16} className="animate-spin" /> : <RefreshCw size={16} />}
              {loading ? 'Analyzing…' : 'Analyze Scene'}
            </button>
          </div>
        </div>

        {/* Scene Result Panel */}
        <div className="space-y-4">
          <div className="glass rounded-2xl p-5 border border-white/5 min-h-48">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-semibold text-white">Scene Description</span>
              {scene && (
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-500">Confidence: {scene.confidence.toFixed(1)}%</span>
                  <button onClick={readScene}
                    className="p-1.5 rounded-lg glass glass-hover text-blue-400">
                    <Volume2 size={14} />
                  </button>
                </div>
              )}
            </div>
            {loading && !scene && (
              <div className="space-y-2">
                <div className="skeleton h-4 w-full" />
                <div className="skeleton h-4 w-5/6" />
                <div className="skeleton h-4 w-4/5" />
                <div className="skeleton h-4 w-full" />
              </div>
            )}
            {scene && (
              <p className="text-slate-300 leading-relaxed text-sm">
                {words.slice(0, wordIndex).map((w, i) => (
                  <motion.span key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                    transition={{ duration: 0.1 }} className="inline">
                    {w}{' '}
                  </motion.span>
                ))}
              </p>
            )}
            {!scene && !loading && (
              <p className="text-slate-500 text-sm text-center py-8">
                Start camera and click "Analyze Scene" to generate a description
              </p>
            )}
          </div>

          {/* Detected Elements & Hazards */}
          <AnimatePresence>
            {scene && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-3">
                <div className="glass rounded-xl p-4 border border-white/5">
                  <h3 className="text-xs font-semibold text-slate-400 mb-2">DETECTED ELEMENTS</h3>
                  <div className="flex flex-wrap gap-2">
                    {scene.objects.map(o => (
                      <span key={o} className="text-xs px-2.5 py-1 rounded-full"
                        style={{ background: 'rgba(59,130,246,0.15)', color: '#60a5fa', border: '1px solid rgba(59,130,246,0.3)' }}>
                        {o}
                      </span>
                    ))}
                  </div>
                </div>
                {scene.hazards.length > 0 && (
                  <div className="glass rounded-xl p-4 border border-red-500/20">
                    <h3 className="text-xs font-semibold text-red-400 mb-2 flex items-center gap-1">
                      <ShieldAlert size={12} /> POTENTIAL HAZARDS
                    </h3>
                    {scene.hazards.map(h => (
                      <div key={h} className="text-sm text-red-300">{h}</div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
