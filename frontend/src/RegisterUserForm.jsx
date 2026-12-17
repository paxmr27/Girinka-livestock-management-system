import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useLanguage } from './LanguageContext'
import PasswordInput from './PasswordInput'

function RegisterUserForm() {
  const [roles, setRoles] = useState([])
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [roleId, setRoleId] = useState('')
  const [phone, setPhone] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const navigate = useNavigate()
  const { t } = useLanguage()

  useEffect(() => {
    const token = localStorage.getItem('token')

    fetch('http://127.0.0.1:8000/api/roles', {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Accept': 'application/json',
      },
    })
      .then((res) => res.json())
      .then((data) => setRoles(data))
      .catch(() => setError(t('couldNotLoadDashboard')))
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    try {
      const response = await fetch('http://127.0.0.1:8000/api/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          password,
          role_id: roleId,
          phone,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        if (data.message) {
          setError(data.message)
        } else {
          const firstField = Object.keys(data)[0]
          setError(data[firstField]?.[0] || 'Could not register user')
        }
        return
      }

      setSuccess(t('userRegistered'))
      setTimeout(() => navigate('/dashboard'), 1000)
    } catch (err) {
      setError(t('couldNotReachServer'))
    }
  }

  return (
    <div>
      <h1>{t('registerUserTitle')}</h1>
      <form onSubmit={handleSubmit}>
        <div>
  <label>{t('nameLabel')}</label>
  <input
    type="text"
    value={name}
    onChange={(e) => setName(e.target.value)}
    placeholder="e.g. Jean Claude Uwimana"
    required
  />
</div>

        <div>
  <label>{t('email')}</label>
  <input
    type="email"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
    placeholder="e.g. name@example.com"
    required
  />
</div>

        <div>
  <label>{t('password')}</label>
  <PasswordInput
    value={password}
    onChange={(e) => setPassword(e.target.value)}
    placeholder="e.g. Passw0rd! (min 8, upper+lower+number+symbol)"
    required
  />
</div>

        <div>
          <label>{t('roleLabel')}</label>
          <select value={roleId} onChange={(e) => setRoleId(e.target.value)} required>
            <option value="">{t('selectRole')}</option>
            {roles.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name}
              </option>
            ))}
          </select>
        </div>

        <div>
  <label>{t('phoneOptionalLabel')}</label>
  <input
    type="text"
    value={phone}
    onChange={(e) => setPhone(e.target.value)}
    placeholder="e.g. 0788123456"
  />
</div>

        {error && <p style={{ color: 'red' }}>{error}</p>}
        {success && <p style={{ color: 'green' }}>{success}</p>}

        <button type="submit">{t('registerUserTitle')}</button>
      </form>
    </div>
  )
}

export default RegisterUserForm