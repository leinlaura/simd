import { DOMAINS, ALL_INDICATORS, formatValue } from '../config/indicators'

export default function InfoPanel({ zone, selectedKey }) {
  if (!zone?.Council_area) {
    return (
      <aside className="panel panel--empty">
        <p>Click a data zone to see details</p>
      </aside>
    )
  }

  const selected = ALL_INDICATORS[selectedKey]

  return (
    <aside className="panel">
      <p className="panel__code">{zone.DataZone}</p>
      <h2 className="panel__zone">{zone.Intermediate_Zone}</h2>
      <p className="panel__council">{zone.Council_area}</p>

      {selected && (
        <div className="panel__highlight">
          <p className="panel__highlight-label">{selected.label}</p>
          <p className="panel__highlight-value">{formatValue(selectedKey, zone[selectedKey])}</p>
        </div>
      )}

      <div className="panel__section">
        <div className="stat">
          <span>Population</span>
          <strong>{zone.Total_population?.toLocaleString()}</strong>
        </div>
        <div className="stat">
          <span>Working age</span>
          <strong>{zone.Working_age_population?.toLocaleString()}</strong>
        </div>
      </div>

      {DOMAINS.map(domain => (
        <div key={domain.label}>
          <p className="panel__heading">{domain.label}</p>
          <div className="panel__section">
            {domain.indicators.map(ind => (
              <div
                key={ind.key}
                className={`stat${ind.key === selectedKey ? ' stat--active' : ''}`}
              >
                <span>{ind.label}</span>
                <strong>{formatValue(ind.key, zone[ind.key])}</strong>
              </div>
            ))}
          </div>
        </div>
      ))}
    </aside>
  )
}
