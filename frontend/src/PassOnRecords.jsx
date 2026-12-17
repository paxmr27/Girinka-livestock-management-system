import { useState, useEffect } from 'react'
import { useLanguage } from './LanguageContext'

function PassOnRecords() {
  const [records, setRecords] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const [actionMessage, setActionMessage] = useState('')
  const { t } = useLanguage()

  const token = localStorage.getItem('token')
  const headers = {
    'Authorization': `Bearer ${token}`,
    'Accept': 'application/json',
  }

  const fetchRecords = () => {
    setLoading(true)
    fetch('http://127.0.0.1:8000/api/pass-on-records', { headers })
      .then((res) => res.json())
      .then((data) => {
        setRecords(data)
        setLoading(false)
      })
      .catch(() => {
        setError(t('couldNotLoadDashboard'))
        setLoading(false)
      })
  }

  useEffect(() => {
    fetchRecords()
  }, [])

  const handleApprove = async (id) => {
    setActionMessage('')
    setError('')

    try {
      const response = await fetch(
        `http://127.0.0.1:8000/api/pass-on-records/${id}/approve`,
        {
          method: 'POST',
          headers,
        }
      )

      const data = await response.json()

      if (!response.ok) {
        setError(data.message || 'Could not approve this pass-on')
        return
      }

      setActionMessage(data.message)
      fetchRecords()
    } catch (err) {
      setError(t('couldNotReachServer'))
    }
  }

  if (loading) return <p>{t('loadingPassOn')}</p>

  return (
    <div>
      <h1>{t('passOnRequestsTitle')}</h1>

      {error && <p style={{ color: 'red' }}>{error}</p>}
      {actionMessage && <p style={{ color: 'green' }}>{actionMessage}</p>}

      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>{t('calfCol')}</th>
            <th>{t('fromCol')}</th>
            <th>{t('toCol')}</th>
            <th>{t('statusCol')}</th>
            <th>{t('notesCol')}</th>
            <th>{t('actionCol')}</th>
          </tr>
        </thead>
        <tbody>
          {records.map((r) => (
            <tr key={r.id}>
              <td>{r.calf?.tag_number}</td>
              <td>{r.from_beneficiary?.user?.name}</td>
              <td>{r.to_beneficiary?.user?.name}</td>
              <td>{r.status}</td>
              <td>{r.notes}</td>
              <td>
                {r.status === 'pending' ? (
                  <button onClick={() => handleApprove(r.id)}>{t('approveBtn')}</button>
                ) : (
                  <span>—</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default PassOnRecords