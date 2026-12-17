import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { StepIcon } from './Illustrations'
import { useLanguage } from './LanguageContext'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [muted, setMuted] = useState(true)
  const navigate = useNavigate()
  const { t } = useLanguage()
  const videoRef = useRef(null)

  const toggleSound = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted
      setMuted(videoRef.current.muted)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    try {
      const response = await fetch('http://127.0.0.1:8000/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      })

      const data = await response.json()

      if (!response.ok) {
        setError(data.message || 'Login failed')
        return
      }

      localStorage.setItem('token', data.access_token)
      localStorage.setItem('user', JSON.stringify(data.user))

      const roleName = data.user.role.name

      if (roleName === 'Beneficiary') {
        navigate('/my-cows')
      } else if (roleName === 'Agriculture Officer') {
        navigate('/officer-dashboard')
      } else if (roleName === 'Veterinarian') {
        navigate('/vet-dashboard')
      } else {
        navigate('/dashboard')
      }
    } catch (err) {
      setError(t('couldNotReachServer'))
    }
  }

  return (
    <div>
      <div
        style={{
          display: 'flex',
          gap: '32px',
          flexWrap: 'wrap',
          alignItems: 'flex-start',
          marginTop: '8px',
        }}
      >
        {/* Left: video + how it works */}
        <div style={{ flex: '1 1 420px', minWidth: '320px' }}>
          <div
            style={{
              position: 'relative',
              borderRadius: '12px',
              overflow: 'hidden',
              border: '1px solid #ddd6c4',
              boxShadow: '0 2px 8px rgba(36,41,31,0.08)',
            }}
          >
            <video
              ref={videoRef}
              src="/Gvid.mp4"
              autoPlay
              muted
              loop
              playsInline
              style={{ width: '100%', display: 'block' }}
            />
            <button
              type="button"
              onClick={toggleSound}
              style={{
                position: 'absolute',
                bottom: '12px',
                right: '12px',
                padding: '6px 14px',
                fontSize: '0.82rem',
                background: 'rgba(31,91,52,0.85)',
              }}
            >
              {muted ? '🔇 Tap to unmute' : '🔊 Sound on'}
            </button>
          </div>

          <h2 style={{ marginTop: '20px' }}>{t('howItWorks')}</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
              <StepIcon number="1" />
              <div>
                <strong>{t('step1Title')}</strong>
                <p style={{ margin: '4px 0 0', fontSize: '0.88rem', color: '#6b7263' }}>
                  {t('step1Desc')}
                </p>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
              <StepIcon number="2" />
              <div>
                <strong>{t('step2Title')}</strong>
                <p style={{ margin: '4px 0 0', fontSize: '0.88rem', color: '#6b7263' }}>
                  {t('step2Desc')}
                </p>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
              <StepIcon number="3" />
              <div>
                <strong>{t('step3Title')}</strong>
                <p style={{ margin: '4px 0 0', fontSize: '0.88rem', color: '#6b7263' }}>
                  {t('step3Desc')}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: login form */}
        <div style={{ flex: '0 1 380px', minWidth: '300px' }}>
          <h1>{t('login')}</h1>
          <form onSubmit={handleSubmit}>
            <div>
              <label>{t('email')}</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div>
              <label>{t('password')}</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <button type="submit">{t('login')}</button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Login