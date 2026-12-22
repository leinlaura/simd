export const DOMAINS = [
  {
    label: 'Income',
    indicators: [
      { key: 'Income_rate', label: 'Income deprivation rate', type: 'pct', higherWorse: true },
      { key: 'Income_count', label: 'Income deprived (count)', type: 'count', higherWorse: true },
    ],
  },
  {
    label: 'Employment',
    indicators: [
      { key: 'Employment_rate', label: 'Employment deprivation rate', type: 'pct', higherWorse: true },
      { key: 'Employment_count', label: 'Employment deprived (count)', type: 'count', higherWorse: true },
    ],
  },
  {
    label: 'Health',
    indicators: [
      { key: 'CIF', label: 'Comparative illness factor', type: 'ratio', higherWorse: true },
      { key: 'ALCOHOL', label: 'Alcohol-related hospital stays', type: 'ratio', higherWorse: true },
      { key: 'DRUG', label: 'Drug-related hospital stays', type: 'ratio', higherWorse: true },
      { key: 'SMR', label: 'Standardised mortality ratio', type: 'ratio', higherWorse: true },
      { key: 'DEPRESS', label: 'Depression / anxiety prescriptions', type: 'pct', higherWorse: true },
      { key: 'LBWT', label: 'Low birth weight', type: 'pct', higherWorse: true },
      { key: 'EMERG', label: 'Emergency hospital stays', type: 'ratio', higherWorse: true },
    ],
  },
  {
    label: 'Education',
    indicators: [
      { key: 'Attendance', label: 'School attendance', type: 'pct', higherWorse: false },
      { key: 'Attainment', label: 'School leaver attainment', type: 'score', higherWorse: false },
      { key: 'no_qualifications', label: 'No qualifications', type: 'ratio', higherWorse: true },
      { key: 'not_participating', label: 'Not in education / employment (16–19)', type: 'pct', higherWorse: true },
      { key: 'University', label: 'University entry (17–21)', type: 'pct', higherWorse: false },
    ],
  },
  {
    label: 'Access',
    indicators: [
      { key: 'drive_GP', label: 'Drive time to GP', type: 'mins', higherWorse: true },
      { key: 'drive_petrol', label: 'Drive time to petrol station', type: 'mins', higherWorse: true },
      { key: 'drive_post', label: 'Drive time to post office', type: 'mins', higherWorse: true },
      { key: 'drive_primary', label: 'Drive time to primary school', type: 'mins', higherWorse: true },
      { key: 'drive_retail', label: 'Drive time to retail', type: 'mins', higherWorse: true },
      { key: 'drive_secondary', label: 'Drive time to secondary school', type: 'mins', higherWorse: true },
      { key: 'PT_GP', label: 'Public transport to GP', type: 'mins', higherWorse: true },
      { key: 'PT_post', label: 'Public transport to post office', type: 'mins', higherWorse: true },
      { key: 'PT_retail', label: 'Public transport to retail', type: 'mins', higherWorse: true },
      { key: 'Broadband', label: 'No superfast broadband', type: 'pct', higherWorse: true },
    ],
  },
  {
    label: 'Crime',
    indicators: [
      { key: 'crime_rate', label: 'Crime rate (per 10,000)', type: 'number', higherWorse: true },
      { key: 'crime_count', label: 'Crime count', type: 'count', higherWorse: true },
    ],
  },
  {
    label: 'Housing',
    indicators: [
      { key: 'overcrowded_rate', label: 'Overcrowding rate', type: 'pct', higherWorse: true },
      { key: 'nocentralheat_rate', label: 'No central heating rate', type: 'pct', higherWorse: true },
      { key: 'overcrowded_count', label: 'Overcrowded (count)', type: 'count', higherWorse: true },
      { key: 'nocentralheat_count', label: 'No central heating (count)', type: 'count', higherWorse: true },
    ],
  },
]

export const DEFAULT_KEY = 'Income_rate'

// Flat lookup by key
export const ALL_INDICATORS = Object.fromEntries(
  DOMAINS.flatMap(d => d.indicators.map(i => [i.key, i]))
)

export function formatValue(key, value) {
  if (value == null || value === '') return '—'
  const ind = ALL_INDICATORS[key]
  if (!ind) return String(value)
  switch (ind.type) {
    case 'pct':    return `${(value * 100).toFixed(1)}%`
    case 'ratio':  return value.toFixed(1)
    case 'score':  return value.toFixed(1)
    case 'mins':   return `${value.toFixed(1)} min`
    case 'number': return value.toFixed(1)
    case 'count':  return Math.round(value).toLocaleString()
    default:       return value.toFixed(2)
  }
}
