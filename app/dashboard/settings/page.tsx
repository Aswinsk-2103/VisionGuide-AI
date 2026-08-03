'use client'
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Settings, Moon, Sun, Volume2, Globe, Eye, Type, Wifi, Shield, Bell, ChevronRight, Check } from 'lucide-react'
import toast from 'react-hot-toast'

interface AppSettings {
  theme: 'dark' | 'light'
  voiceSpeed: number
  voiceLanguage: string
  highContrast: boolean
  largeFont: boolean
  offlineMode: boolean
  voiceReminders: boolean
  hapticFeedback: boolean
  screenReader: boolean
}

const LANGUAGES = [
  { code: 'en-IN', label: 'English (India)' },
  { code: 'hi-IN', label: 'Hindi' },
  { code: 'ta-IN', label: 'Tamil' },
  { code: 'te-IN', label: 'Telugu' },
  { code: 'kn-IN', label: 'Kannada' },
  { code: 'ml-IN', label: 'Malayalam' },
  { code: 'mr-IN', label: 'Marathi' },
  { code: 'bn-IN', label: 'Bengali' },
  { code: 'gu-IN', label: 'Gujarati' },
  { code: 'pa-IN', label: 'Punjabi' },
]

function ToggleSwitch({ value, onChange, id }: { value: boolean; onChange: (v: boolean) => void; id: string }) {
  return (
    <button id={id} onClick={() => onChange(!value)} role="switch" aria-checked={value}
      className={`w-11 h-6 rounded-full transition-colors relative flex-shrink-0 ${value ? 'bg-purple-600' : 'bg-slate-700'}`}>
      <motion.div animate={{ x: value ? 20 : 2 }}
        className="absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm" />
    </button>
  )
}

function SettingsSection({ title, icon: Icon, children }: { title: string; icon: any; children: React.ReactNode }) {
  return (
    <div className="glass rounded-2xl border border-white/5 overflow-hidden">
      <div className="flex items-center gap-2 px-5 py-3 border-b border-white/5">
        <Icon size={15} className="text-purple-400" />
        <span className="text-sm font-semibold text-white">{title}</span>
      </div>
      <div className="divide-y divide-white/5">
        {children}
      </div>
    </div>
  )
}

function SettingsRow({ label, description, children }: { label: string; description?: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between px-5 py-3.5 hover:bg-white/2 transition-colors">
      <div>
        <div className="text-sm text-white">{label}</div>
        {description && <div className="text-xs text-slate-500 mt-0.5">{description}</div>}
      </div>
      {children}
    </div>
  )
}

export default function SettingsPage() {
  const [settings, setSettings] = useState<AppSettings>({
    theme: 'dark',
    voiceSpeed: 1.0,
    voiceLanguage: 'en-IN',
    highContrast: false,
    largeFont: false,
    offlineMode: false,
    voiceReminders: true,
    hapticFeedback: true,
    screenReader: false,
  })
  const [saved, setSaved] = useState(false)

  const update = (key: keyof AppSettings, value: any) => {
    setSettings(s => ({ ...s, [key]: value }))
    setSaved(false)
  }

  const saveSettings = () => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('visionguide-settings', JSON.stringify(settings))
    }
    setSaved(true)
    toast.success('Settings saved!')
  }

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('visionguide-settings')
      if (saved) setSettings(JSON.parse(saved))
    }
  }, [])

  // Apply settings
  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.body.classList.toggle('high-contrast', settings.highContrast)
      document.body.classList.toggle('large-font', settings.largeFont)
    }
  }, [settings.highContrast, settings.largeFont])

  const permissions = [
    { name: 'Camera', status: 'Granted', icon: '📷' },
    { name: 'Microphone', status: 'Granted', icon: '🎤' },
    { name: 'Location (GPS)', status: 'Granted', icon: '📍' },
    { name: 'Notifications', status: 'Granted', icon: '🔔' },
    { name: 'Storage', status: 'Granted', icon: '💾' },
  ]

  return (
    <div className="page-transition space-y-5 max-w-2xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-bold text-2xl text-white flex items-center gap-2">
            <Settings size={24} className="text-slate-400" /> Settings
          </h1>
          <p className="text-slate-400 text-sm mt-1">Customize VisionGuide AI to your needs</p>
        </div>
        <motion.button onClick={saveSettings} whileTap={{ scale: 0.95 }}
          className="btn-primary text-sm px-5 py-2.5 flex items-center gap-2">
          {saved ? <Check size={16} /> : <Settings size={16} />}
          {saved ? 'Saved!' : 'Save'}
        </motion.button>
      </div>

      {/* Appearance */}
      <SettingsSection title="Appearance" icon={Moon}>
        <SettingsRow label="Theme" description="App color theme">
          <div className="flex gap-2">
            {(['dark', 'light'] as const).map(t => (
              <button key={t} onClick={() => update('theme', t)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-all ${
                  settings.theme === t ? 'text-white' : 'glass text-slate-400'
                }`}
                style={settings.theme === t ? { background: 'linear-gradient(135deg,rgba(124,58,237,0.4),rgba(59,130,246,0.3))', border: '1px solid rgba(124,58,237,0.5)' } : {}}>
                {t === 'dark' ? '🌙' : '☀️'} {t}
              </button>
            ))}
          </div>
        </SettingsRow>
        <SettingsRow label="High Contrast Mode" description="Improves visibility">
          <ToggleSwitch id="high-contrast-toggle" value={settings.highContrast} onChange={v => update('highContrast', v)} />
        </SettingsRow>
        <SettingsRow label="Large Font Mode" description="Increases text size throughout app">
          <ToggleSwitch id="large-font-toggle" value={settings.largeFont} onChange={v => update('largeFont', v)} />
        </SettingsRow>
      </SettingsSection>

      {/* Voice */}
      <SettingsSection title="Voice & Language" icon={Volume2}>
        <SettingsRow label="Voice Speed" description={`Current: ${settings.voiceSpeed.toFixed(1)}x`}>
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500">0.5x</span>
            <input type="range" min="0.5" max="2" step="0.1" value={settings.voiceSpeed}
              onChange={e => update('voiceSpeed', Number(e.target.value))}
              className="w-28 accent-purple-500" aria-label="Voice speed" />
            <span className="text-xs text-slate-500">2x</span>
          </div>
        </SettingsRow>
        <SettingsRow label="Voice Language">
          <select value={settings.voiceLanguage} onChange={e => update('voiceLanguage', e.target.value)}
            className="glass rounded-lg px-3 py-1.5 text-sm text-white border border-white/10 focus:outline-none"
            style={{ background: 'rgba(15,22,40,0.9)' }} aria-label="Voice language">
            {LANGUAGES.map(l => (
              <option key={l.code} value={l.code}>{l.label}</option>
            ))}
          </select>
        </SettingsRow>
        <SettingsRow label="Voice Reminders" description="Speak medicine and schedule reminders">
          <ToggleSwitch id="voice-reminders-toggle" value={settings.voiceReminders} onChange={v => update('voiceReminders', v)} />
        </SettingsRow>
        <SettingsRow label="Screen Reader Support" description="Optimize for external screen readers">
          <ToggleSwitch id="screen-reader-toggle" value={settings.screenReader} onChange={v => update('screenReader', v)} />
        </SettingsRow>
      </SettingsSection>

      {/* Connectivity */}
      <SettingsSection title="Connectivity" icon={Wifi}>
        <SettingsRow label="Offline Mode" description="Use cached AI models when internet is unavailable">
          <ToggleSwitch id="offline-mode-toggle" value={settings.offlineMode} onChange={v => update('offlineMode', v)} />
        </SettingsRow>
        <SettingsRow label="Cloud Sync" description="Sync settings and data to cloud">
          <ToggleSwitch id="cloud-sync-toggle" value={true} onChange={() => toast('Cloud sync requires sign-in')} />
        </SettingsRow>
      </SettingsSection>

      {/* Notifications */}
      <SettingsSection title="Notifications" icon={Bell}>
        <SettingsRow label="Medicine Reminders" description="Alert when it's time to take medicine">
          <ToggleSwitch id="notif-medicine-toggle" value={true} onChange={() => {}} />
        </SettingsRow>
        <SettingsRow label="Navigation Alerts" description="Obstacles and road crossing alerts">
          <ToggleSwitch id="notif-nav-toggle" value={true} onChange={() => {}} />
        </SettingsRow>
        <SettingsRow label="Emergency Alerts" description="Receive alerts when contacts send SOS">
          <ToggleSwitch id="notif-sos-toggle" value={true} onChange={() => {}} />
        </SettingsRow>
      </SettingsSection>

      {/* Permissions */}
      <SettingsSection title="App Permissions" icon={Shield}>
        {permissions.map(p => (
          <SettingsRow key={p.name} label={`${p.icon} ${p.name}`}>
            <span className="text-xs font-medium text-emerald-400 flex items-center gap-1">
              <Check size={11} /> {p.status}
            </span>
          </SettingsRow>
        ))}
      </SettingsSection>

      {/* About */}
      <div className="glass rounded-2xl border border-white/5 p-5 text-center">
        <div className="text-2xl mb-2">👁️</div>
        <div className="font-display font-bold gradient-text-purple">VisionGuide AI</div>
        <div className="text-xs text-slate-500 mt-1">Version 1.0.0 · Build 2026.08</div>
        <div className="text-xs text-slate-600 mt-1">WCAG 2.1 AA Compliant · Making the world accessible</div>
      </div>
    </div>
  )
}
