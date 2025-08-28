import React from "react"
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet"
import "leaflet/dist/leaflet.css"

export default function SimpleMap() {
  const center = [20.5937, 78.9629] // Default: India

  return (
    <MapContainer 
      center={center} 
      zoom={5} 
      style={{ height: "500px", width: "500px" }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Marker position={center}>
        <Popup>
          This is the center point!
        </Popup>
      </Marker>
    </MapContainer>
  )
}

