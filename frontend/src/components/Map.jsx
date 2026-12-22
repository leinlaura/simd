import { useRef, useCallback } from 'react'
import { MapContainer, TileLayer, GeoJSON } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'

export default function Map({ geojson, colorFn, onZoneClick }) {
  const geoRef = useRef()

  // Stable style function — only changes when colorFn changes.
  // react-leaflet v4 calls setStyle automatically when this prop changes,
  // so no useEffect needed (and double-calling setStyle corrupts canvas state).
  const style = useCallback(
    feature => ({
      fillColor: colorFn(feature),
      weight: 0.4,
      color: '#fff',
      fillOpacity: 0.85,
    }),
    [colorFn]
  )

  const onEachFeature = useCallback((feature, layer) => {
    layer.on('click', () => onZoneClick?.(feature.properties))
    layer.on('mouseover', () => layer.setStyle({ weight: 1.5, color: '#333' }))
    layer.on('mouseout', () => geoRef.current?.resetStyle(layer))
  }, [onZoneClick])

  return (
    <MapContainer
      center={[57.0, -4.2]}
      zoom={7}
      minZoom={6}
      maxBounds={[[54.5, -8.2], [61.1, -0.5]]}
      maxBoundsViscosity={1.0}
      style={{ position: 'absolute', inset: 0 }}
      preferCanvas
    >
      <TileLayer
        url="https://{s}.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}{r}.png"
        attribution='&copy; <a href="https://carto.com/">CARTO</a>'
      />
      {geojson && (
        <GeoJSON
          ref={geoRef}
          data={geojson}
          style={style}
          onEachFeature={onEachFeature}
        />
      )}
    </MapContainer>
  )
}
