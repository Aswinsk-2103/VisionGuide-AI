'use client'
import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FileText, Upload, Camera, Volume2, VolumeX, Copy, Check, Loader2 } from 'lucide-react'
import { useCamera } from '@/hooks/useCamera'
import { useSpeech } from '@/hooks/useSpeech'
import { extractText } from '@/lib/mockAI'
import toast from 'react-hot-toast'

export default function OCRReader() {
  const { videoRef, canvasRef, isActive, startCamera, stopCamera, captureFrame } = useCamera()
  const { speak, isSpeaking, stopSpeaking } = useSpeech()
  const [mode, setMode] = useState<'camera' | 'upload'>('camera')
  const [result, setResult] = useState<{ type: string; text: string; confidence: number } | null>(null)
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  const handleExtract = async () => {
    setLoading(true)
    setResult(null)
    try {
      const data = await extractText()
      setResult(data)
    } finally {
      setLoading(false)
    }
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) handleExtract()
  }

  const copyText = () => {
    if (!result) return
    navigator.clipboard.writeText(result.text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
    toast.success('Text copied!')
  }

  const readText = () => {
    if (!result) return
    isSpeaking ? stopSpeaking() : speak(result.text, 0.85)
  }

  return (
    <div className="page-transition space-y-5">
      <div>
        <h1 className="font-display font-bold text-2xl text-white flex items-center gap-2">
          <FileText size={24} className="text-cyan-400" /> OCR Text Reader
        </h1>
        <p className="text-slate-400 text-sm mt-1">Capture and read text from any document, label, or sign</p>
      </div>

      {/* Mode Toggle */}
      <div className="flex gap-2">
        {[
          { id: 'camera', label: 'Camera', icon: Camera },
          { id: 'upload', label: 'Upload File', icon: Upload },
        ].map(m => {
          const Icon = m.icon
          return (
            <button key={m.id} onClick={() => setMode(m.id as any)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                mode === m.id
                  ? 'text-white'
                  : 'glass glass-hover text-slate-400 border border-white/5'
              }`}
              style={mode === m.id ? { background: 'linear-gradient(135deg,rgba(6,182,212,0.3),rgba(59,130,246,0.2))', border: '1px solid rgba(6,182,212,0.4)' } : {}}>
              <Icon size={16} /> {m.label}
            </button>
          )
        })}
      </div>

      <div className="grid lg:grid-cols-2 gap-5">
        {/* Input Panel */}
        <div className="glass rounded-2xl border border-white/5 overflow-hidden">
          {mode === 'camera' ? (
            <>
              <div className="relative bg-black aspect-video">
                <video ref={videoRef} className="w-full h-full object-cover" muted playsInline />
                <canvas ref={canvasRef} className="hidden" />
                {!isActive && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-500 gap-3">
                    <FileText size={40} className="opacity-30" />
                    <p className="text-sm">Point camera at text</p>
                  </div>
                )}
                {loading && (
                  <div className="absolute inset-0 flex items-center justify-center"
                    style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)' }}>
                    <div className="text-center">
                      <Loader2 size={36} className="animate-spin text-cyan-400 mx-auto mb-2" />
                      <p className="text-sm text-cyan-300">Extracting text…</p>
                    </div>
                  </div>
                )}
              </div>
              <div className="p-4 flex flex-wrap gap-2">
                {!isActive
                  ? <button onClick={startCamera} className="btn-primary text-sm px-5 py-2.5">Start Camera</button>
                  : <button onClick={stopCamera} className="text-sm px-5 py-2.5 rounded-xl text-white font-semibold"
                    style={{ background: 'rgba(239,68,68,0.2)', border: '1px solid rgba(239,68,68,0.4)' }}>Stop</button>
                }
                <button onClick={handleExtract} disabled={!isActive || loading}
                  className="btn-primary text-sm px-5 py-2.5 flex items-center gap-2 disabled:opacity-40">
                  <FileText size={16} />
                  {loading ? 'Reading…' : 'Read Text'}
                </button>
              </div>
            </>
          ) : (
            <div className="p-8 flex flex-col items-center justify-center min-h-64 gap-4">
              <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleFileUpload} />
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg,rgba(6,182,212,0.2),rgba(59,130,246,0.1))' }}>
                <Upload size={28} className="text-cyan-400" />
              </div>
              <div className="text-center">
                <p className="text-white font-medium mb-1">Upload an image</p>
                <p className="text-slate-500 text-sm">Supports JPG, PNG, PDF</p>
              </div>
              <button onClick={() => fileRef.current?.click()}
                className="btn-primary text-sm px-6 py-2.5">Browse Files</button>
              {loading && <p className="text-cyan-400 text-sm flex items-center gap-2"><Loader2 size={14} className="animate-spin" /> Processing…</p>}
            </div>
          )}
        </div>

        {/* Extracted Text Panel */}
        <div className="glass rounded-2xl p-5 border border-white/5 flex flex-col">
          <div className="flex items-center justify-between mb-3">
            <div>
              <span className="text-sm font-semibold text-white">Extracted Text</span>
              {result && <span className="ml-2 text-xs text-slate-500">{result.type} · {result.confidence.toFixed(1)}% confidence</span>}
            </div>
            {result && (
              <div className="flex items-center gap-2">
                <button onClick={copyText} className="p-1.5 glass glass-hover rounded-lg text-slate-400 hover:text-white">
                  {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                </button>
                <button onClick={readText} className="p-1.5 glass glass-hover rounded-lg"
                  style={{ color: isSpeaking ? '#06b6d4' : undefined }}>
                  {isSpeaking ? <VolumeX size={14} /> : <Volume2 size={14} />}
                </button>
              </div>
            )}
          </div>

          {loading && (
            <div className="flex-1 space-y-2">
              {[...Array(6)].map((_, i) => (
                <div key={i} className={`skeleton h-4 ${i % 3 === 0 ? 'w-full' : i % 3 === 1 ? 'w-5/6' : 'w-4/5'}`} />
              ))}
            </div>
          )}

          {!result && !loading && (
            <div className="flex-1 flex items-center justify-center text-center text-slate-500">
              <div>
                <FileText size={36} className="mx-auto mb-3 opacity-30" />
                <p className="text-sm">Extracted text will appear here</p>
              </div>
            </div>
          )}

          <AnimatePresence>
            {result && !loading && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex-1 overflow-y-auto">
                <pre className="text-slate-300 text-sm leading-relaxed font-sans whitespace-pre-wrap">
                  {result.text}
                </pre>
                {isSpeaking && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                    className="mt-4 flex items-center gap-3 p-3 rounded-xl"
                    style={{ background: 'rgba(6,182,212,0.1)', border: '1px solid rgba(6,182,212,0.2)' }}>
                    <div className="flex gap-1 items-end h-6">
                      {[...Array(7)].map((_, i) => (
                        <div key={i} className="wave-bar" style={{ height: `${Math.random() * 16 + 8}px` }} />
                      ))}
                    </div>
                    <span className="text-xs text-cyan-400">Reading aloud…</span>
                  </motion.div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
