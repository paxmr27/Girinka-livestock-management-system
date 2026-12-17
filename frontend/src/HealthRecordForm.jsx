import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useLanguage } from './LanguageContext'

function HealthRecordForm() {
  const [cows, setCows] = useState([])
  const [visits, setVisits] = useState([])
  const [cowId, setCowId] = useState('')
  const [visitId, setVisitId] = useState('')
  const [healthStatus, setHealthStatus] = useState('')
  const [description, setDescription] = useState('')
  const [recordDate, setRecordDate] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const navigate = useNavigate()
  const { t } = useLanguage()

  useEffect(() => {
    const token = localStorage.getItem('token')
    const headers = {
      'Authorization': `Bearer ${token}`,
      'Accept': 'application/json',
    }

    Promise.all([
      fetch('http://127.0.0.1:8000/api/cows', { headers }).then((r) => r.json()),
      fetch('http://127.0.0.1:8000/api/veterinary-visits', { headers }).then((r) => r.json()),
    ])
      .then(([cowsData, visitsData]) => {
        setCows(cowsData)
        setVisits(visitsData)
      })
      .catch(() => setError(t('couldNotLoadDashboard')))
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    const token = localStorage.getItem('token')

    try {
      const response = await fetch('http://127.0.0.1:8000/api/health-records', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          cow_id: cowId,
          visit_id: visitId || null,
          health_status: healthStatus,
          description: description,
          record_date: recordDate,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        const firstField = Object.keys(data)[0]
        setError(data[firstField]?.[0] || data.message || 'Could not log health record')
        return
      }

      setSuccess(t('healthRecordLogged'))
      setTimeout(() => navigate('/vet-dashboard'), 1000)
    } catch (err) {
      setError(t('couldNotReachServer'))
    }
  }

  return (
    <div>
      <h1>{t('logHealthRecordTitle')}</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label>{t('cowsHeading')}</label>
          <select value={cowId} onChange={(e) => setCowId(e.target.value)} required>
            <option value="">{t('selectCow')}</option>
            {cows.map((c) => (
              <option key={c.id} value={c.id}>
                {c.tag_number} ({c.breed})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label>{t('visitOptionalLabel')}</label>
          <select value={visitId} onChange={(e) => setVisitId(e.target.value)}>
            <option value="">{t('selectVisitOptional')}</option>
            {visits.map((v) => (
              <option key={v.id} value={v.id}>
                {v.cow?.tag_number} — {v.scheduled_date}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label>{t('healthStatusLabel')}</label>
          <select
            value={healthStatus}
            onChange={(e) => setHealthStatus(e.target.value)}
            required
          >
            <option value="">{t('selectHealthStatus')}</option>
            <option value="Healthy">{t('healthy')}</option>
            <option value="Sick">{t('sick')}</option>
            <option value="Under treatment">{t('underTreatment')}</option>
          </select>
        </div>

        <div>
          <label>{t('descriptionOptionalLabel')}</label>
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} />
        </div>

        <div>
          <label>{t('recordDateLabel')}</label>
          <input
            type="date"
            value={recordDate}
            onChange={(e) => setRecordDate(e.target.value)}
            required
          />
        </div>

        {error && <p style={{ color: 'red' }}>{error}</p>}
        {success && <p style={{ color: 'green' }}>{success}</p>}

        <button type="submit">{t('logHealthRecordBtn')}</button>
      </form>
    </div>
  )
}

export default HealthRecordForm