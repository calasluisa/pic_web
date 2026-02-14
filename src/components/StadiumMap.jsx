import { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import iconRetinaUrl from 'leaflet/dist/images/marker-icon-2x.png'
import iconUrl from 'leaflet/dist/images/marker-icon.png'
import shadowUrl from 'leaflet/dist/images/marker-shadow.png'

export default function StadiumMap({ lat, lng, name }) {
  const ref = useRef(null)
  useEffect(() => {
    if (!ref.current || typeof window === 'undefined') return

    // Ensure marker icons resolve correctly in Vite bundling
    delete L.Icon.Default.prototype._getIconUrl
    L.Icon.Default.mergeOptions({ iconRetinaUrl, iconUrl, shadowUrl })

    const map = L.map(ref.current).setView([lat, lng], 14)
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map)
    L.marker([lat, lng]).addTo(map).bindPopup(name)
    // Invalidate size after open to fix maps inside modals
    setTimeout(() => { try { map.invalidateSize() } catch {} }, 0)
    return () => map.remove()
  }, [lat, lng, name])
  return <div className="map-container" ref={ref} />
}
