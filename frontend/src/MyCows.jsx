import { useState, useEffect } from 'react'
import { useLanguage } from './LanguageContext'

function MyCows() {
  const [cows, setCows] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const { t } = useLanguage()

  useEffect(() => {
    const token = localStorage.getItem('token')

    fetch('http://127.0.0.1:8000/api/my-cows', {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Accept': 'application/json',
      },
    })
      .then((res) => {
        if (!res.ok) throw new Error(t('couldNotLoadDashboard'))
        return res.json()
      })
      .then((data) => {
        setCows(data)
        setLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  if (loading) return <p>{t('loadingCows')}</p>
  if (error) return <p style={{ color: 'red' }}>{error}</p>

  return (
    <div>
      <h1>{t('myCowsTitle')}</h1>

      {cows.length === 0 && <p>{t('noCowsYet')}</p>}

      <ul>
        {cows.map((c) => (
          <li key={c.id} style={{ marginBottom: '16px' }}>
            <strong>{c.tag_number}</strong> — {c.breed} — {c.gender} — {t('statusCol')}: {c.status}
            <br />
            {t('distributedOn')}: {c.distribution_date}
            {c.calves && c.calves.length > 0 && (
              <ul>
                {c.calves.map((calf) => (
                  <li key={calf.id}>
                    {t('calfLabel')} {calf.tag_number} — {calf.status}
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default MyCows