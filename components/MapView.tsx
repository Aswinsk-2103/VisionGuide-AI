'use client'
import { useEffect } from 'react'
import { MapContainer, TileLayer, Marker, Popup, Circle, useMap } from 'react-leaflet'
import L from 'leaflet'

// Fix leaflet default icons
delete (L.Icon.Default.prototype as any)._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
})

const customIcon = L.divIcon({
  className: '',
  html: `<div style="
    width:32px;height:32px;border-radius:50%;
    background:linear-gradient(135deg,#7c3aed,#3b82f6);
    border:3px solid white;
    box-shadow:0 0 15px rgba(124,58,237,0.6);
    display:flex;align-items:center;justify-content:center;
    font-size:14px;
  ">📍</div>`,
  iconSize: [32, 32],
  iconAnchor: [16, 32],
})

function LocationUpdater({ position }: { position: any }) {
  const map = useMap()
  useEffect(() => {
    if (position) map.setView([position.lat, position.lng], 15)
  }, [position, map])
  return null
}

interface MapViewProps {
  position: { lat: number; lng: number; accuracy: number; address: string | null } | null
}

export default function MapView({ position }: MapViewProps) {
  const defaultPos: [number, number] = [28.6139, 77.209]
  const pos: [number, number] = position ? [position.lat, position.lng] : defaultPos

  return (
    <MapContainer center={pos} zoom={15} style={{ height: '100%', width: '100%', minHeight: 360 }}
      className="rounded-2xl z-0">
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
      />
      <LocationUpdater position={position} />
      <Marker position={pos} icon={customIcon}>
        <Popup>
          <div className="text-sm font-medium">You are here</div>
          {position?.address && <div className="text-xs text-gray-500 mt-1">{position.address.split(',').slice(0,3).join(',')}</div>}
        </Popup>
      </Marker>
      {position && (
        <Circle center={pos} radius={position.accuracy}
          pathOptions={{ color: '#7c3aed', fillColor: '#7c3aed', fillOpacity: 0.1, weight: 1 }} />
      )}
    </MapContainer>
  )
}
