import { useState, useEffect } from 'react'
import { useLanguage } from './LanguageContext'

function VetDashboard() {
  const [visits, setVisits] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const { t } = useLanguage()


  const token = localStorage.getItem('token')
  const headers = {
    'Authorization': `Bearer ${token}`,
    'Accept': 'application/json',
    'Content-Type': 'application/json',
  }

  const fetchVisits = () => {
    setLoading(true)
    fetch('http://127.0.0.1:8000/api/veterinary-visits', { headers })
      .then((res) => {
        if (!res.ok) throw new Error(t('couldNotLoadDashboard'))
        return res.json()
      })
      .then((data) => {
        setVisits(data)
        setLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setLoading(false)
      })
  }

  useEffect(() => {
    fetchVisits()
  }, [])

  const updateStatus = async (id, status) => {
    try {
      const response = await fetch(`http://127.0.0.1:8000/api/veterinary-visits/${id}`, {
        method: 'PUT',
        headers,
        body: JSON.stringify({ status }),
      })

      if (!response.ok) {
        setError('Could not update visit')
        return
      }

      fetchVisits()
    } catch (err) {
      setError(t('couldNotReachServer'))
    }
  }

  if (loading) return <p>{t('loadingDashboard')}</p>
  if (error) return <p style={{ color: 'red' }}>{error}</p>

  const scheduled = visits.filter((v) => v.status === 'scheduled')
  const completed = visits.filter((v) => v.status === 'completed')
  const missed = visits.filter((v) => v.status === 'missed')

  return (
    <div>
      <h1>{t('vetDashboardTitle')}</h1>

      <h2>{t('scheduledVisitsHeading')} ({scheduled.length})</h2>
      <ul>
        {scheduled.map((v) => (
          <li key={v.id}>
            {v.cow?.tag_number} — {v.scheduled_date} — {t('vetLabel')}: {v.veterinarian?.name}
            {v.notes && <> — {t('notesLabel')}: {v.notes}</>}
            <br />
            <button onClick={() => updateStatus(v.id, 'completed')} style={{ marginTop: '6px', marginRight: '8px' }}>
              {t('markCompletedBtn')}
            </button>
            <button
              onClick={() => updateStatus(v.id, 'missed')}
              style={{ marginTop: '6px', background: '#b23a34' }}
            >
              {t('markMissedBtn')}
            </button>
          </li>
        ))}
      </ul>

      <h2>{t('completedVisitsHeading')} ({completed.length})</h2>
      <ul>
        {completed.map((v) => (
          <li key={v.id}>
            {v.cow?.tag_number} — {v.scheduled_date} — {t('vetLabel')}: {v.veterinarian?.name}
          </li>
        ))}
      </ul>

      <h2>{t('missedVisitsHeading')} ({missed.length})</h2>
<ul>
  {missed.map((v) => (
    <li key={v.id}>
      {v.cow?.tag_number} — {v.scheduled_date} — {t('vetLabel')}: {v.veterinarian?.name}
    </li>
  ))}
</ul>
    </div>
  )
}

export default VetDashboard