'use client'
import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Camera, RefreshCw, Volume2, VolumeX, FlipHorizontal, AlertCircle, Zap } from 'lucide-react'
import { useCamera } from '@/hooks/useCamera'
import { useSpeech } from '@/hooks/useSpeech'
import { detectObjects, DetectedObject } from '@/lib/mockAI'
import toast from 'react-hot-toast'

const DIRECTION_COLORS: Record<string, string> = {
  Ahead: '#ef4444', Left: '#f97316', Right: '#3b82f6', Behind: '#8b5cf6',
}

function BoundingBox({ obj, videoW, videoH }: { obj: DetectedObject; videoW: number; videoH: number }) {
  const scaleX = 100 / (videoW || 640)
  const scaleY = 100 / (videoH || 480)
  return (
    <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
      className="absolute border-2 rounded"
      style={{
        left: `${obj.bbox.x * scaleX}%`,
        top: `${obj.bbox.y * scaleY}%`,
        width: `${obj.bbox.w * scaleX}%`,
        height: `${obj.bbox.h * scaleY}%`,
        borderColor: obj.color,
        boxShadow: `0 0 10px ${obj.color}66`,
      }}>
      <div className="absolute -top-6 left-0 text-xs font-bold px-1.5 py-0.5 rounded"
        style={{ background: obj.color, color: '#000', whiteSpace: 'nowrap' }}>
        {obj.name} {obj.confidence.toFixed(0)}%
      </div>
    </motion.div>
  )
}

export default function AICamera() {
  const { videoRef, canvasRef, isActive, error, startCamera, stopCamera, captureFrame, flipCamera } = useCamera()
  const { speak, isSpeaking, stopSpeaking } = useSpeech()
  const [detections, setDetections] = useState<DetectedObject[]>([])
  const [isDetecting, setIsDetecting] = useState(false)
  const [autoDetect, setAutoDetect] = useState(false)
  const [videoSize, setVideoSize] = useState({ w: 640, h: 480 })
  const intervalRef = useRef<any>(null)

  useEffect(() => {
    if (videoRef.current) {
      const v = videoRef.current
      const onMeta = () => setVideoSize({ w: v.videoWidth || 640, h: v.videoHeight || 480 })
      v.addEventListener('loadedmetadata', onMeta)
      return () => v.removeEventListener('loadedmetadata', onMeta)
    }
  }, [videoRef])

  const runDetection = useCallback(async () => {
    setIsDetecting(true)
    try {
      const results = await detectObjects(null)
      setDetections(results)
    } finally {
      setIsDetecting(false)
    }
  }, [])

  useEffect(() => {
    if (autoDetect && isActive) {
      intervalRef.current = setInterval(runDetection, 2500)
    } else {
      clearInterval(intervalRef.current)
    }
    return () => clearInterval(intervalRef.current)
  }, [autoDetect, isActive, runDetection])

  const readAloud = () => {
    if (!detections.length) { toast('No detections yet. Run detection first.'); return }
    const text = detections.map(d =>
      `${d.name} detected at ${d.distance}, ${d.direction}, confidence ${d.confidence.toFixed(0)} percent.`
    ).join(' ')
    speak(`Detected ${detections.length} objects. ${text}`)
  }

  return (
    <div className="page-transition space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="font-display font-bold text-2xl text-white flex items-center gap-2">
            <Camera size={24} className="text-purple-400" /> AI Camera
          </h1>
          <p className="text-slate-400 text-sm mt-1">Real-time object detection powered by YOLOv8</p>
        </div>
        <div className="flex items-center gap-2">
          <label className="flex items-center gap-2 cursor-pointer">
            <span className="text-xs text-slate-400">Auto-Detect</span>
            <div onClick={() => setAutoDetect(!autoDetect)}
              className={`w-10 h-5 rounded-full transition-colors relative cursor-pointer ${autoDetect ? 'bg-purple-600' : 'bg-slate-700'}`}>
              <div className={`w-4 h-4 bg-white rounded-full absolute top-0.5 transition-transform ${autoDetect ? 'translate-x-5' : 'translate-x-0.5'}`} />
            </div>
          </label>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-5">
        {/* Camera View */}
        <div className="lg:col-span-2">
          <div className="glass rounded-2xl border border-white/5 overflow-hidden">
            <div className="relative bg-black aspect-video">
              <video ref={videoRef} className="w-full h-full object-cover" muted playsInline aria-label="Camera feed" />
              <canvas ref={canvasRef} className="hidden" />

              {/* Detections overlay */}
              <div className="absolute inset-0">
                {isActive && detections.map(obj => (
                  <BoundingBox key={obj.id} obj={obj} videoW={videoSize.w} videoH={videoSize.h} />
                ))}
              </div>

              {/* Scan line */}
              {isDetecting && <div className="scan-line" />}

              {/* Placeholder */}
              {!isActive && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-slate-500">
                  <Camera size={48} className="opacity-30" />
                  <p className="text-sm">Camera is off</p>
                </div>
              )}

              {/* Error */}
              {error && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="glass rounded-xl p-4 text-center max-w-xs">
                    <AlertCircle size={24} className="text-red-400 mx-auto mb-2" />
                    <p className="text-sm text-red-300">{error}</p>
                  </div>
                </div>
              )}

              {/* Live badge */}
              {isActive && (
                <div className="absolute top-3 left-3 flex items-center gap-1.5 glass px-2.5 py-1 rounded-full">
                  <span className="w-2 h-2 rounded-full bg-red-500 pulse-dot" />
                  <span className="text-xs font-medium text-white">LIVE</span>
                </div>
              )}

              {/* Object count badge */}
              {detections.length > 0 && (
                <div className="absolute top-3 right-3 glass px-2.5 py-1 rounded-full">
                  <span className="text-xs font-medium text-purple-300">{detections.length} Objects</span>
                </div>
              )}
            </div>

            {/* Controls */}
            <div className="p-4 flex flex-wrap gap-2">
              {!isActive ? (
                <button onClick={startCamera} id="start-camera-btn"
                  className="btn-primary flex items-center gap-2 text-sm px-5 py-2.5">
                  <Camera size={16} /> Start Camera
                </button>
              ) : (
                <button onClick={stopCamera} id="stop-camera-btn"
                  className="flex items-center gap-2 text-sm px-5 py-2.5 rounded-xl font-semibold text-white transition-all"
                  style={{ background: 'rgba(239,68,68,0.2)', border: '1px solid rgba(239,68,68,0.4)' }}>
                  Stop Camera
                </button>
              )}
              <button onClick={runDetection} disabled={!isActive || isDetecting} id="detect-btn"
                className="flex items-center gap-2 text-sm px-4 py-2.5 rounded-xl glass glass-hover border border-white/10 text-white font-semibold disabled:opacity-40">
                <Zap size={16} className={isDetecting ? 'animate-spin' : ''} />
                {isDetecting ? 'Detecting…' : 'Detect'}
              </button>
              <button onClick={flipCamera} disabled={!isActive} id="flip-camera-btn"
                className="flex items-center gap-2 text-sm px-4 py-2.5 rounded-xl glass glass-hover border border-white/10 text-white disabled:opacity-40">
                <FlipHorizontal size={16} /> Flip
              </button>
              <button onClick={isSpeaking ? stopSpeaking : readAloud} id="speak-btn"
                className="flex items-center gap-2 text-sm px-4 py-2.5 rounded-xl glass glass-hover border border-white/10 text-white ml-auto">
                {isSpeaking ? <VolumeX size={16} /> : <Volume2 size={16} />}
                {isSpeaking ? 'Stop' : 'Read Aloud'}
              </button>
            </div>
          </div>
        </div>

        {/* Detection Results */}
        <div className="space-y-3">
          <h2 className="text-sm font-semibold text-slate-300">Detected Objects</h2>
          <AnimatePresence>
            {detections.length === 0 ? (
              <div className="glass rounded-xl p-6 border border-white/5 text-center text-slate-500">
                <Camera size={32} className="mx-auto mb-2 opacity-30" />
                <p className="text-sm">No objects detected yet</p>
                <p className="text-xs mt-1 text-slate-600">Start camera and click Detect</p>
              </div>
            ) : (
              detections.map((obj, i) => (
                <motion.div key={obj.id}
                  initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }} transition={{ delay: i * 0.07 }}
                  className="glass rounded-xl p-4 border border-white/5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-white">{obj.name}</span>
                    <span className="text-xs px-2 py-0.5 rounded-full font-medium"
                      style={{ background: `${obj.color}22`, color: obj.color, border: `1px solid ${obj.color}44` }}>
                      {obj.confidence.toFixed(1)}%
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="glass rounded-lg px-2 py-1.5">
                      <div className="text-slate-500 mb-0.5">Distance</div>
                      <div className="text-white font-medium">{obj.distance}</div>
                    </div>
                    <div className="glass rounded-lg px-2 py-1.5">
                      <div className="text-slate-500 mb-0.5">Direction</div>
                      <div className="font-medium" style={{ color: DIRECTION_COLORS[obj.direction] || '#fff' }}>
                        {obj.direction}
                      </div>
                    </div>
                  </div>
                  {/* Confidence bar */}
                  <div className="mt-2 h-1 rounded-full bg-white/10">
                    <motion.div initial={{ width: 0 }} animate={{ width: `${obj.confidence}%` }}
                      className="h-full rounded-full" style={{ background: obj.color }} />
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
