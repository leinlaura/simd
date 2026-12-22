import { useState, useEffect, useMemo } from 'react'
import Map from './components/Map'
import InfoPanel from './components/InfoPanel'
import Legend from './components/Legend'
import Selector from './components/Selector'
import { DEFAULT_KEY, ALL_INDICATORS } from './config/indicators'
import './App.css'

const API = 'http://localhost:8000'

const STOPS = ['#3a8c4e', '#6aab6e', '#c9b84c', '#d4824a', '#b94040']

function lerp(a, b, t) { return a + (b - a) * t }

function interpolateColor(t) {
  const n = STOPS.length - 1
  const i = Math.min(Math.floor(t * n), n - 1)
  const local = t * n - i
  const c1 = hexToRgb(STOPS[i])
  const c2 = hexToRgb(STOPS[i + 1])
  return `rgb(${Math.round(lerp(c1[0], c2[0], local))},${Math.round(lerp(c1[1], c2[1], local))},${Math.round(lerp(c1[2], c2[2], local))})`
}

function hexToRgb(hex) {
  const n = parseInt(hex.slice(1), 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

// Binary search: returns index of first element >= val
function bisect(arr, val) {
  let lo = 0, hi = arr.length
  while (lo < hi) {
    const mid = (lo + hi) >> 1
    if (arr[mid] < val) lo = mid + 1
    else hi = mid
  }
  return lo
}

export default function App() {
  const [geojson, setGeojson] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [selectedZone, setSelectedZone] = useState(null)
  const [selectedKey, setSelectedKey] = useState(DEFAULT_KEY)

  useEffect(() => {
    fetch(`${API}/api/geojson`)
      .then(r => {
        if (!r.ok) throw new Error(`API error ${r.status}`)
        return r.json()
      })
      .then(data => { setGeojson(data); setLoading(false) })
      .catch(e => { setError(e.message); setLoading(false) })
  }, [])

  // Sorted value arrays per indicator — used for quantile mapping
  const quantiles = useMemo(() => {
    if (!geojson) return {}
    const out = {}
    for (const key of Object.keys(ALL_INDICATORS)) {
      out[key] = geojson.features
        .map(f => f.properties?.[key])
        .filter(v => v != null && isFinite(v))
        .sort((a, b) => a - b)
    }
    return out
  }, [geojson])

  const colorFn = useMemo(() => {
    const ind = ALL_INDICATORS[selectedKey]
    const sorted = quantiles[selectedKey]
    if (!ind || !sorted?.length) return () => '#ccc'
    const n = sorted.length - 1

    return (feature) => {
      const v = feature.properties?.[selectedKey]
      if (v == null || !isFinite(v)) return '#ccc'
      // Map value to its quantile position [0, 1]
      let t = bisect(sorted, v) / n
      if (!ind.higherWorse) t = 1 - t
      return interpolateColor(t)
    }
  }, [selectedKey, quantiles])

  const indicator = ALL_INDICATORS[selectedKey]
  const sorted = quantiles[selectedKey]
  const stats = sorted?.length
    ? { min: sorted[0], max: sorted[sorted.length - 1] }
    : null

  return (
    <div className="app">
      <header className="header">
        <h1>Scottish Index of Multiple Deprivation 2020</h1>
        <Selector selectedKey={selectedKey} onChange={setSelectedKey} />
      </header>

      <div className="content">
        <div className="map-wrap">
          {loading && <div className="overlay">Loading data zones…</div>}
          {error && <div className="overlay overlay--error">{error}</div>}
          <Map geojson={geojson} colorFn={colorFn} onZoneClick={setSelectedZone} />
          <Legend indicator={indicator} stats={stats} stops={STOPS} />
        </div>
        <InfoPanel zone={selectedZone} selectedKey={selectedKey} />
      </div>
    </div>
  )
}
