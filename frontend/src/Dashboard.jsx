import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from './LanguageContext'

function Dashboard() {
  const [beneficiaries, setBeneficiaries] = useState([])
  const [cows, setCows] = useState([])
  const [visits, setVisits] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const { t } = useLanguage()

  const token = localStorage.getItem('token')
  const headers = {
    'Authorization': `Bearer ${token}`,
    'Accept': 'application/json',
  }

  const fetchData = async () => {
    try {
      const [beneficiariesRes, cowsRes, visitsRes] = await Promise.all([
        fetch('http://127.0.0.1:8000/api/beneficiaries', { headers }),
        fetch('http://127.0.0.1:8000/api/cows', { headers }),
        fetch('http://127.0.0.1:8000/api/veterinary-visits', { headers }),
      ])

      if (!beneficiariesRes.ok || !cowsRes.ok || !visitsRes.ok) {
        setError(t('couldNotLoadDashboard'))
        setLoading(false)
        return
      }

      setBeneficiaries(await beneficiariesRes.json())
      setCows(await cowsRes.json())
      setVisits(await visitsRes.json())
      setLoading(false)
    } catch (err) {
      setError(t('couldNotReachServer'))
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  const handleDeleteBeneficiary = async (id) => {
    if (!window.confirm(t('confirmDelete'))) return

    await fetch(`http://127.0.0.1:8000/api/beneficiaries/${id}`, {
      method: 'DELETE',
      headers,
    })
    fetchData()
  }

  const handleDeleteCow = async (id) => {
    if (!window.confirm(t('confirmDelete'))) return

    await fetch(`http://127.0.0.1:8000/api/cows/${id}`, {
      method: 'DELETE',
      headers,
    })
    fetchData()
  }

  if (loading) return <p>{t('loadingDashboard')}</p>
  if (error) return <p style={{ color: 'red' }}>{error}</p>

  return (
    <div>
      <h1>{t('adminDashboardTitle')}</h1>

      <h2>{t('beneficiariesHeading')} ({beneficiaries.length})</h2>
      <ul>
        {beneficiaries.map((b) => (
          <li key={b.id}>
            {b.user?.name} — {b.village?.name} — {t('householdSize')}: {b.household_size}
            <br />
            <Link to={`/beneficiaries/${b.id}/edit`}>{t('editBtn')}</Link>
            {' | '}
            <button
              onClick={() => handleDeleteBeneficiary(b.id)}
              style={{ background: '#b23a34', marginLeft: '6px' }}
            >
              {t('deleteBtn')}
            </button>
          </li>
        ))}
      </ul>

      <h2>{t('cowsHeading')} ({cows.length})</h2>
      <ul>
        {cows.map((c) => (
          <li key={c.id}>
            {c.tag_number} — {c.breed} — {c.status} — {t('owner')}: {c.beneficiary?.user?.name}
            <br />
            <Link to={`/cows/${c.id}/edit`}>{t('editBtn')}</Link>
            {' | '}
            <button
              onClick={() => handleDeleteCow(c.id)}
              style={{ background: '#b23a34', marginLeft: '6px' }}
            >
              {t('deleteBtn')}
            </button>
          </li>
        ))}
      </ul>

      <h2>{t('upcomingVisitsHeading')} ({visits.length})</h2>
      <ul>
        {visits.map((v) => (
          <li key={v.id}>
            {v.cow?.tag_number} — {v.scheduled_date} — {v.status} — {t('vetLabel')}: {v.veterinarian?.name}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Dashboard