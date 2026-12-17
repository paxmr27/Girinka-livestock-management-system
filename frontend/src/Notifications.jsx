import { useState, useEffect } from 'react'
import { useLanguage } from './LanguageContext'

function Notifications() {
  const [notifications, setNotifications] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const { t } = useLanguage()

  const token = localStorage.getItem('token')
  const headers = {
    'Authorization': `Bearer ${token}`,
    'Accept': 'application/json',
  }

  const fetchNotifications = () => {
    setLoading(true)
    fetch('http://127.0.0.1:8000/api/notifications', { headers })
      .then((res) => res.json())
      .then((data) => {
        setNotifications(data)
        setLoading(false)
      })
      .catch(() => {
        setError(t('couldNotLoadDashboard'))
        setLoading(false)
      })
  }

  useEffect(() => {
    fetchNotifications()
  }, [])

  const handleMarkAsRead = async (id) => {
    try {
      await fetch(`http://127.0.0.1:8000/api/notifications/${id}/mark-read`, {
        method: 'POST',
        headers,
      })
      fetchNotifications()
    } catch (err) {
      setError(t('couldNotReachServer'))
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm(t('confirmDelete'))) return

    try {
      await fetch(`http://127.0.0.1:8000/api/notifications/${id}`, {
        method: 'DELETE',
        headers,
      })
      fetchNotifications()
    } catch (err) {
      setError(t('couldNotReachServer'))
    }
  }

  if (loading) return <p>{t('loadingNotifications')}</p>

  return (
    <div>
      <h1>{t('myNotificationsTitle')}</h1>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {notifications.length === 0 && <p>{t('noNotificationsYet')}</p>}

      <ul>
        {notifications.map((n) => (
          <li
            key={n.id}
            style={{
              opacity: n.is_read ? 0.5 : 1,
              marginBottom: '12px',
            }}
          >
            <strong>{n.title}</strong> — {n.message}
            <br />
            <small>{n.type} · {new Date(n.created_at).toLocaleString()}</small>
            <br />
            {!n.is_read && (
              <button onClick={() => handleMarkAsRead(n.id)} style={{ marginRight: '8px' }}>
                {t('markAsReadBtn')}
              </button>
            )}
            <button onClick={() => handleDelete(n.id)} style={{ background: '#b23a34' }}>
              {t('deleteBtn')}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Notifications