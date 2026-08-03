'use client'
import { useState, useEffect, useCallback } from 'react'

interface GeoPosition {
  lat: number
  lng: number
  accuracy: number
  address: string | null
}

export function useGeolocation() {
  const [position, setPosition] = useState<GeoPosition | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const getPosition = useCallback(async () => {
    if (!navigator.geolocation) {
      setError('Geolocation not supported')
      return
    }
    setLoading(true)
    setError(null)
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude: lat, longitude: lng, accuracy } = pos.coords
        let address: string | null = null
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`,
            { headers: { 'Accept-Language': 'en' } }
          )
          const data = await res.json()
          address = data.display_name || null
        } catch {}
        setPosition({ lat, lng, accuracy, address })
        setLoading(false)
      },
      (err) => {
        setError(err.message)
        setLoading(false)
        // Fallback to demo location (New Delhi)
        setPosition({ lat: 28.6139, lng: 77.209, accuracy: 100, address: 'Connaught Place, New Delhi, India' })
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 30000 }
    )
  }, [])

  useEffect(() => {
    getPosition()
    const interval = setInterval(getPosition, 60000)
    return () => clearInterval(interval)
  }, [getPosition])

  return { position, error, loading, refresh: getPosition }
}
