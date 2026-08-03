'use client'
import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mic, MicOff, Volume2, VolumeX, Clock, ChevronRight } from 'lucide-react'
import { useSpeech } from '@/hooks/useSpeech'
import { VOICE_COMMANDS } from '@/lib/constants'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'

interface HistoryEntry {
  type: 'user' | 'assistant'
  text: string
  time: string
}

export default function VoiceAssistant() {
  const { isListening, isSpeaking, transcript, isSupported, speak, stopSpeaking, startListening, stopListening, setTranscript } = useSpeech()
  const [history, setHistory] = useState<HistoryEntry[]>([
    { type: 'assistant', text: 'Hello! I am VisionGuide AI. Say a command or tap the microphone to begin.', time: now() }
  ])
  const [voiceSpeed, setVoiceSpeed] = useState(1.0)
  const router = useRouter()

  function now() {
    return new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
  }

  const addEntry = (type: 'user' | 'assistant', text: string) => {
    setHistory(h => [...h, { type, text, time: now() }])
  }

  const processCommand = useCallback((cmd: string) => {
    const lower = cmd.toLowerCase().trim()
    addEntry('user', cmd)

    let response = ''
    let action = ''

    if (lower.includes('front') || lower.includes('ahead') || lower.includes('surroundings')) {
      response = 'Opening AI Camera to analyze what is in front of you.'
      action = '/dashboard/camera'
    } else if (lower.includes('scene') || lower.includes('describe')) {
      response = 'Opening Scene Description module.'
      action = '/dashboard/scene'
    } else if (lower.includes('read') || lower.includes('ocr') || lower.includes('text')) {
      response = 'Opening OCR Text Reader.'
      action = '/dashboard/ocr'
    } else if (lower.includes('navigate') || lower.includes('go to') || lower.includes('direction')) {
      response = 'Opening Smart Navigation.'
      action = '/dashboard/navigation'
    } else if (lower.includes('emergency') || lower.includes('help') || lower.includes('sos')) {
      response = 'Activating Emergency SOS. Sending alert to your emergency contacts.'
      action = '/dashboard/sos'
    } else if (lower.includes('currency') || lower.includes('money') || lower.includes('rupee')) {
      response = 'Opening Currency Detector.'
      action = '/dashboard/currency'
    } else if (lower.includes('medicine') || lower.includes('tablet') || lower.includes('pill')) {
      response = 'Opening Medicine Reminder.'
      action = '/dashboard/medicine'
    } else if (lower.includes('face') || lower.includes('who')) {
      response = 'Opening Face Recognition.'
      action = '/dashboard/face'
    } else if (lower.includes('time')) {
      const t = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
      response = `The current time is ${t}.`
    } else if (lower.includes('nearby') || lower.includes('hospital') || lower.includes('police')) {
      response = 'Opening Nearby Places.'
      action = '/dashboard/nearby'
    } else if (lower.includes('battery')) {
      response = 'Battery level is 78 percent.'
    } else if (lower.includes('weather')) {
      response = 'Current weather is 28 degrees Celsius, partly cloudy, with humidity at 72 percent.'
    } else {
      response = `I heard: "${cmd}". I can help with navigation, scene description, OCR reading, face recognition, currency detection, and emergency SOS.`
    }

    setTimeout(() => {
      addEntry('assistant', response)
      speak(response, voiceSpeed)
      if (action) setTimeout(() => router.push(action), 2000)
    }, 300)
  }, [speak, voiceSpeed, router])

  const handleListen = () => {
    if (!isSupported) {
      toast.error('Voice recognition not supported in this browser')
      return
    }
    if (isListening) {
      stopListening()
    } else {
      setTranscript('')
      startListening(processCommand)
    }
  }

  return (
    <div className="page-transition space-y-5">
      <div>
        <h1 className="font-display font-bold text-2xl text-white flex items-center gap-2">
          <Mic size={24} className="text-pink-400" /> Voice Assistant
        </h1>
        <p className="text-slate-400 text-sm mt-1">Say a command to control any AI module</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-5">
        {/* Main Voice Panel */}
        <div className="lg:col-span-2 space-y-4">
          {/* Conversation History */}
          <div className="glass rounded-2xl border border-white/5 p-4 h-80 overflow-y-auto space-y-3">
            {history.map((entry, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                className={`flex gap-2 ${entry.type === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                  entry.type === 'assistant'
                    ? 'bg-gradient-to-br from-purple-600 to-blue-600'
                    : 'bg-gradient-to-br from-pink-600 to-rose-600'
                }`}>
                  {entry.type === 'assistant' ? 'AI' : 'U'}
                </div>
                <div className={`max-w-xs lg:max-w-sm rounded-2xl px-4 py-2.5 text-sm ${
                  entry.type === 'assistant'
                    ? 'glass border border-white/5 text-slate-300 rounded-tl-sm'
                    : 'text-white rounded-tr-sm'
                }`}
                  style={entry.type === 'user' ? { background: 'linear-gradient(135deg,rgba(236,72,153,0.3),rgba(168,85,247,0.2))', border: '1px solid rgba(236,72,153,0.3)' } : {}}>
                  {entry.text}
                  <div className="text-xs text-slate-600 mt-1">{entry.time}</div>
                </div>
              </motion.div>
            ))}
            {/* Live transcript */}
            {isListening && transcript && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="flex gap-2 flex-row-reverse">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-600 to-rose-600 flex items-center justify-center text-xs font-bold flex-shrink-0">U</div>
                <div className="max-w-xs rounded-2xl px-4 py-2.5 text-sm text-white rounded-tr-sm italic opacity-70"
                  style={{ background: 'rgba(236,72,153,0.15)', border: '1px dashed rgba(236,72,153,0.4)' }}>
                  {transcript}…
                </div>
              </motion.div>
            )}
          </div>

          {/* Microphone Button */}
          <div className="flex flex-col items-center gap-4">
            {/* Waveform when listening */}
            <AnimatePresence>
              {isListening && (
                <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }}
                  className="flex items-end gap-1.5 h-12">
                  {[...Array(12)].map((_, i) => (
                    <motion.div key={i}
                      className="w-1.5 bg-gradient-to-t from-purple-600 to-pink-500 rounded-full"
                      animate={{ height: [8, Math.random() * 40 + 8, 8] }}
                      transition={{ duration: 0.5 + Math.random() * 0.3, repeat: Infinity, delay: i * 0.05 }}
                    />
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            <motion.button
              id="voice-mic-btn"
              onClick={handleListen}
              whileTap={{ scale: 0.92 }}
              className={`w-20 h-20 rounded-full flex items-center justify-center relative transition-all ${
                isListening ? 'glow-purple' : ''
              }`}
              style={{
                background: isListening
                  ? 'linear-gradient(135deg,#ec4899,#8b5cf6)'
                  : 'linear-gradient(135deg,#7c3aed,#3b82f6)'
              }}
              aria-label={isListening ? 'Stop listening' : 'Start listening'}
            >
              {isListening ? <MicOff size={28} className="text-white" /> : <Mic size={28} className="text-white" />}
              {isListening && (
                <>
                  <div className="absolute inset-0 rounded-full bg-pink-500 sos-ring opacity-40" />
                  <div className="absolute inset-0 rounded-full bg-purple-500 sos-ring opacity-20" style={{ animationDelay: '0.5s' }} />
                </>
              )}
            </motion.button>
            <p className="text-sm text-slate-400">
              {isListening ? 'Listening… speak now' : isSpeaking ? 'AI is speaking…' : 'Tap to speak'}
            </p>
            {/* TTS speed control */}
            <div className="flex items-center gap-3">
              <span className="text-xs text-slate-500">Speed</span>
              <input type="range" min="0.5" max="2" step="0.1" value={voiceSpeed}
                onChange={e => setVoiceSpeed(Number(e.target.value))}
                className="w-28 accent-purple-500" aria-label="Voice speed" />
              <span className="text-xs text-slate-400">{voiceSpeed.toFixed(1)}x</span>
              <button onClick={stopSpeaking} disabled={!isSpeaking}
                className="p-1.5 glass rounded-lg disabled:opacity-30 text-slate-400 hover:text-white">
                <VolumeX size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* Commands Reference */}
        <div className="space-y-3">
          <h2 className="text-sm font-semibold text-slate-300">Voice Commands</h2>
          {VOICE_COMMANDS.map((cmd, i) => (
            <motion.button key={i} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => processCommand(cmd.command)}
              className="w-full glass glass-hover rounded-xl p-3 border border-white/5 text-left flex items-center gap-3 group transition-all">
              <div className="flex-1">
                <div className="text-sm text-white font-medium">&ldquo;{cmd.command}&rdquo;</div>
                <div className="text-xs text-slate-500 mt-0.5">{cmd.description}</div>
              </div>
              <ChevronRight size={14} className="text-slate-600 group-hover:text-purple-400 transition-colors" />
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  )
}
