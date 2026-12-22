import { DOMAINS } from '../config/indicators'

export default function Selector({ selectedKey, onChange }) {
  return (
    <select
      className="selector"
      value={selectedKey}
      onChange={e => onChange(e.target.value)}
    >
      {DOMAINS.map(domain => (
        <optgroup key={domain.label} label={domain.label}>
          {domain.indicators.map(ind => (
            <option key={ind.key} value={ind.key}>{ind.label}</option>
          ))}
        </optgroup>
      ))}
    </select>
  )
}
