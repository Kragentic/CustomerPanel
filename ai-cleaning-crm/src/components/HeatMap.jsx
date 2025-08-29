import React, { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

export default function HeatMap({ points }) {
  const ref = useRef(null)
  const mapRef = useRef(null)

  useEffect(() => {
    if (!ref.current) return
    mapRef.current = L.map(ref.current).setView([33.72, -117.9], 10)
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
    }).addTo(mapRef.current)
    return () => mapRef.current && mapRef.current.remove()
  }, [])

  useEffect(() => {
    const map = mapRef.current
    if (!map) return
    // clear non-base layers
    map.eachLayer(layer => {
      if (!(layer instanceof L.TileLayer)) map.removeLayer(layer)
    })
    points.forEach(p =>
      L.circleMarker([p.lat, p.lng], { radius: 6 })
        .bindPopup(p.label)
        .addTo(map)
    )
  }, [points])

  return <div className="w-full h-[500px] rounded-xl shadow-md" ref={ref} />
}
