import { divIcon } from 'leaflet'
import { useEffect } from 'react'
import { MapContainer, Marker, Polyline, Popup, TileLayer, useMap } from 'react-leaflet'
import type { Activity } from '../data'

function FitToPoints({ points }: { points: [number, number][] }) {
  const map = useMap()

  useEffect(() => {
    // The container may have just become visible (phone map toggle).
    map.invalidateSize()
    if (points.length > 0) map.fitBounds(points, { padding: [40, 40], maxZoom: 15 })
  }, [map, points])

  return null
}

/** Shown when a day has no pinned stops. */
const INDIA: [number, number] = [22.5, 79]

const pin = (label: number) =>
  divIcon({ className: 'map-pin', html: String(label), iconSize: [30, 30] })

export default function RouteMap({
  stops,
  points,
}: {
  stops: Activity[]
  points: [number, number][]
}) {
  return (
    <MapContainer center={INDIA} zoom={4} scrollWheelZoom={false}>
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {points.length > 1 && (
        <Polyline
          positions={points}
          pathOptions={{ color: '#0b7f5d', weight: 3, dashArray: '2 8' }}
        />
      )}
      {stops.map((stop, index) =>
        stop.position ? (
          <Marker key={stop.id} position={stop.position} icon={pin(index + 1)} title={stop.place}>
            <Popup>
              <strong>{stop.place}</strong>
              <br />
              {stop.time} · {stop.title}
            </Popup>
          </Marker>
        ) : null,
      )}
      <FitToPoints points={points} />
    </MapContainer>
  )
}
