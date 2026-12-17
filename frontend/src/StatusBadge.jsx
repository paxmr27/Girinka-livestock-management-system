import { useLanguage } from './LanguageContext'

// Colour by meaning: green = fine, amber = waiting, red = problem.
const TONES = {
  active: 'success',
  completed: 'success',
  pending: 'warn',
  scheduled: 'warn',
  missed: 'danger',
}

function StatusBadge({ status }) {
  const { t } = useLanguage()
  const key = `status_${status}`
  const label = t(key)

  return (
    <span className={`badge badge--${TONES[status] || 'neutral'}`}>
      {label === key ? status : label}
    </span>
  )
}

export default StatusBadge