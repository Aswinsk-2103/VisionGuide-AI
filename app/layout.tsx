import type { Metadata } from 'next'
import './globals.css'
import { Toaster } from 'react-hot-toast'

export const metadata: Metadata = {
  title: 'VisionGuide AI – Your Intelligent Eyes',
  description: 'AI-powered assistant for visually impaired users with object detection, scene description, OCR, navigation, and emergency support.',
  keywords: 'VisionGuide AI, visually impaired, AI assistant, object detection, navigation, accessibility',
  authors: [{ name: 'VisionGuide AI Team' }],
  openGraph: {
    title: 'VisionGuide AI',
    description: 'Empowering visually impaired individuals with AI-powered vision assistance.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
        <meta name="theme-color" content="#0a0e1a" />
        <link
          rel="stylesheet"
          href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
          integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY="
          crossOrigin=""
        />
      </head>
      <body className="animated-bg min-h-screen" suppressHydrationWarning>
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: 'rgba(15, 22, 40, 0.95)',
              color: '#e2e8f0',
              border: '1px solid rgba(124, 58, 237, 0.3)',
              backdropFilter: 'blur(20px)',
              borderRadius: '12px',
            },
          }}
        />
        {children}
      </body>
    </html>
  )
}
