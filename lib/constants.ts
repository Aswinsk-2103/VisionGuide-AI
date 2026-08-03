// lib/constants.ts
export const APP_NAME = 'VisionGuide AI'
export const APP_TAGLINE = 'Your Intelligent Eyes, Powered by Artificial Intelligence.'
export const APP_DESCRIPTION =
  'Empowering visually impaired individuals with AI-powered navigation, object detection, voice assistance, OCR, and emergency support.'

export const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: 'LayoutDashboard', href: '/dashboard' },
  { id: 'camera', label: 'AI Camera', icon: 'Camera', href: '/dashboard/camera' },
  { id: 'scene', label: 'Scene Description', icon: 'Eye', href: '/dashboard/scene' },
  { id: 'ocr', label: 'OCR Reader', icon: 'FileText', href: '/dashboard/ocr' },
  { id: 'navigation', label: 'Navigation', icon: 'Navigation2', href: '/dashboard/navigation' },
  { id: 'voice', label: 'Voice Assistant', icon: 'Mic', href: '/dashboard/voice' },
  { id: 'face', label: 'Face Recognition', icon: 'Users', href: '/dashboard/face' },
  { id: 'currency', label: 'Currency Detector', icon: 'IndianRupee', href: '/dashboard/currency' },
  { id: 'medicine', label: 'Medicine Reminder', icon: 'Pill', href: '/dashboard/medicine' },
  { id: 'sos', label: 'Emergency SOS', icon: 'AlertTriangle', href: '/dashboard/sos' },
  { id: 'nearby', label: 'Nearby Places', icon: 'MapPin', href: '/dashboard/nearby' },
  { id: 'settings', label: 'Settings', icon: 'Settings', href: '/dashboard/settings' },
]

export const FEATURES = [
  {
    icon: 'Camera',
    title: 'AI Camera Vision',
    description: 'Real-time object detection and obstacle identification using YOLOv8, helping you navigate safely.',
    color: 'from-purple-600 to-blue-600',
  },
  {
    icon: 'Eye',
    title: 'Scene Description',
    description: 'Gemini AI generates natural language descriptions of your surroundings in real-time.',
    color: 'from-blue-600 to-cyan-600',
  },
  {
    icon: 'FileText',
    title: 'OCR Text Reader',
    description: 'Instantly read books, menus, medicine labels, and documents with voice readback.',
    color: 'from-cyan-600 to-teal-600',
  },
  {
    icon: 'Navigation2',
    title: 'Smart Navigation',
    description: 'GPS-powered walking directions with voice guidance, obstacle alerts, and nearby POI detection.',
    color: 'from-violet-600 to-purple-600',
  },
  {
    icon: 'Mic',
    title: 'Voice Assistant',
    description: 'Hands-free control with natural voice commands for all app features.',
    color: 'from-pink-600 to-rose-600',
  },
  {
    icon: 'AlertTriangle',
    title: 'Emergency SOS',
    description: 'One-touch emergency button sends your live GPS location to your emergency contacts instantly.',
    color: 'from-red-600 to-orange-600',
  },
]

export const STATS = [
  { value: 50000, label: 'Users Empowered', suffix: '+' },
  { value: 99.9, label: 'Uptime', suffix: '%' },
  { value: 50, label: 'Languages Supported', suffix: '+' },
  { value: 12, label: 'AI Modules', suffix: '' },
]

export const TESTIMONIALS = [
  {
    name: 'Priya Sharma',
    role: 'Visually Impaired User, Mumbai',
    avatar: 'PS',
    quote:
      'VisionGuide AI has completely transformed my daily life. I can now navigate to the market independently and read medicine labels without anyone\'s help.',
    rating: 5,
  },
  {
    name: 'Rahul Mehta',
    role: 'Accessibility Advocate, Delhi',
    avatar: 'RM',
    quote:
      'The scene description feature is incredibly accurate. It gives me confidence to explore new places. The voice assistant responds faster than I expected.',
    rating: 5,
  },
  {
    name: 'Kavitha Nair',
    role: 'Student, Bangalore',
    avatar: 'KN',
    quote:
      'As a student with low vision, the OCR reader has been a game-changer. I can read textbooks, menus, and notices independently now.',
    rating: 5,
  },
]

export const CURRENCY_DENOMINATIONS = [
  { value: 10, color: '#c8a96e', textColor: '#1a1000' },
  { value: 20, color: '#e8c96e', textColor: '#1a1000' },
  { value: 50, color: '#a8d8a8', textColor: '#001a00' },
  { value: 100, color: '#6eb8e8', textColor: '#00101a' },
  { value: 200, color: '#f4a460', textColor: '#1a0800' },
  { value: 500, color: '#dda0dd', textColor: '#100018' },
  { value: 2000, color: '#ffb6c1', textColor: '#1a0008' },
]

export const NEARBY_CATEGORIES = [
  { id: 'hospital', label: 'Hospitals', icon: 'Hospital' },
  { id: 'police', label: 'Police Stations', icon: 'Shield' },
  { id: 'bus', label: 'Bus Stops', icon: 'Bus' },
  { id: 'pharmacy', label: 'Pharmacies', icon: 'Cross' },
  { id: 'atm', label: 'ATMs', icon: 'Building2' },
]

export const VOICE_COMMANDS = [
  { command: 'What is in front of me?', action: 'camera', description: 'Opens camera and describes surroundings' },
  { command: 'Describe my surroundings', action: 'scene', description: 'Generates scene description' },
  { command: 'Read this', action: 'ocr', description: 'Opens OCR reader' },
  { command: 'Navigate home', action: 'navigation', description: 'Starts navigation to home' },
  { command: 'Call emergency', action: 'sos', description: 'Triggers SOS alert' },
  { command: 'Open OCR', action: 'ocr', description: 'Opens OCR module' },
  { command: 'What time is it?', action: 'time', description: 'Speaks current time' },
  { command: 'Open camera', action: 'camera', description: 'Opens AI camera' },
  { command: 'Find nearby hospital', action: 'nearby', description: 'Shows nearby hospitals' },
  { command: 'Help me', action: 'sos', description: 'Triggers emergency SOS' },
]
