import { formatValue } from '../config/indicators'

export default function Legend({ indicator, stats, stops }) {
  if (!indicator || !stats) return null

  const gradient = indicator.higherWorse
    ? `linear-gradient(to right, ${stops.join(', ')})`
    : `linear-gradient(to right, ${[...stops].reverse().join(', ')})`

  const [goodVal, badVal] = indicator.higherWorse
    ? [formatValue(indicator.key, stats.min), formatValue(indicator.key, stats.max)]
    : [formatValue(indicator.key, stats.max), formatValue(indicator.key, stats.min)]

  return (
    <div className="legend">
      <p className="legend__title">{indicator.label}</p>
      <div className="legend__bar" style={{ background: gradient }} />
      <div className="legend__labels">
        <span>Better · {goodVal}</span>
        <span>{badVal} · Worse</span>
      </div>
    </div>
  )
}
