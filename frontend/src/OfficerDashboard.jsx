import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from './LanguageContext'

function OfficerDashboard() {
  const [beneficiaries, setBeneficiaries] = useState([])
  const [cows, setCows] = useState([])
  const [pendingPassOns, setPendingPassOns] = useState([])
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
      const [beneficiariesRes, cowsRes, passOnRes] = await Promise.all([
        fetch('http://127.0.0.1:8000/api/beneficiaries', { headers }),
        fetch('http://127.0.0.1:8000/api/cows', { headers }),
        fetch('http://127.0.0.1:8000/api/pass-on-records', { headers }),
      ])

      if (!beneficiariesRes.ok || !cowsRes.ok || !passOnRes.ok) {
        setError(t('couldNotLoadDashboard'))
        setLoading(false)
        return
      }

      const beneficiariesData = await beneficiariesRes.json()
      const cowsData = await cowsRes.json()
      const passOnData = await passOnRes.json()

      setBeneficiaries(beneficiariesData)
      setCows(cowsData)
      setPendingPassOns(passOnData.filter((r) => r.status === 'pending'))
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

  if (loading) return <p>{t('loadingDashboard')}</p>
  if (error) return <p style={{ color: 'red' }}>{error}</p>

  return (
    <div>
      <h1>{t('officerDashboardTitle')}</h1>

      {pendingPassOns.length > 0 && (
        <div style={{ border: '1px solid orange', padding: '10px', marginBottom: '20px' }}>
          <h2>⚠ {t('pendingApprovalsHeading')} ({pendingPassOns.length})</h2>
          <ul>
            {pendingPassOns.map((r) => (
              <li key={r.id}>
                {t('calfLabel')} {r.calf?.tag_number} — {r.from_beneficiary?.user?.name} → {r.to_beneficiary?.user?.name}
              </li>
            ))}
          </ul>
          <p><em>{t('goToPassOnHint')}</em></p>
        </div>
      )}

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
          </li>
        ))}
      </ul>
    </div>
  )
}

export default OfficerDashboard