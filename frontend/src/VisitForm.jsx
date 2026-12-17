import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useLanguage } from './LanguageContext'

function VisitForm() {
  const [cows, setCows] = useState([])
  const [vets, setVets] = useState([])
  const [cowId, setCowId] = useState('')
  const [veterinarianId, setVeterinarianId] = useState('')
  const [scheduledDate, setScheduledDate] = useState('')
  const [notes, setNotes] = useState('')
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
      fetch('http://127.0.0.1:8000/api/veterinarians', { headers }).then((r) => r.json()),
    ])
      .then(([cowsData, vetsData]) => {
        setCows(cowsData)
        setVets(vetsData)
      })
      .catch(() => setError(t('couldNotLoadDashboard')))
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    const token = localStorage.getItem('token')

    try {
      const response = await fetch('http://127.0.0.1:8000/api/veterinary-visits', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          cow_id: cowId,
          veterinarian_id: veterinarianId,
          scheduled_date: scheduledDate,
          notes: notes,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        setError(data.message || 'Could not schedule visit')
        return
      }

      setSuccess(t('visitScheduled'))
      setTimeout(() => navigate('/dashboard'), 1000)
    } catch (err) {
      setError(t('couldNotReachServer'))
    }
  }

  return (
    <div>
      <h1>{t('scheduleVisitTitle')}</h1>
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
          <label>{t('veterinarianLabel')}</label>
          <select
            value={veterinarianId}
            onChange={(e) => setVeterinarianId(e.target.value)}
            required
          >
            <option value="">{t('selectVeterinarian')}</option>
            {vets.map((v) => (
              <option key={v.id} value={v.id}>
                {v.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label>{t('scheduledDateLabel')}</label>
          <input
            type="date"
            value={scheduledDate}
            onChange={(e) => setScheduledDate(e.target.value)}
            required
          />
        </div>

        <div>
          <label>{t('notesOptionalLabel')}</label>
          <textarea value={notes} onChange={(e) => setNotes(e.target.value)} />
        </div>

        {error && <p style={{ color: 'red' }}>{error}</p>}
        {success && <p style={{ color: 'green' }}>{success}</p>}

        <button type="submit">{t('scheduleVisitBtn')}</button>
      </form>
    </div>
  )
}

export default VisitForm