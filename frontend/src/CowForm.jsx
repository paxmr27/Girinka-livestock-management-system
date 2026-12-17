import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useLanguage } from './LanguageContext'

function CowForm() {
  const [beneficiaries, setBeneficiaries] = useState([])
  const [beneficiaryId, setBeneficiaryId] = useState('')
  const [tagNumber, setTagNumber] = useState('')
  const [breed, setBreed] = useState('')
  const [birthDate, setBirthDate] = useState('')
  const [gender, setGender] = useState('')
  const [distributionDate, setDistributionDate] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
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

  useEffect(() => {
    const token = localStorage.getItem('token')

    fetch('http://127.0.0.1:8000/api/beneficiaries', {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Accept': 'application/json',
      },
    })
      .then((res) => res.json())
      .then((data) => setBeneficiaries(data))
      .catch(() => setError(t('couldNotLoadDashboard')))
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    const token = localStorage.getItem('token')

    try {
      const response = await fetch('http://127.0.0.1:8000/api/cows', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          beneficiary_id: beneficiaryId,
          tag_number: tagNumber,
          breed: breed,
          birth_date: birthDate,
          gender: gender,
          distribution_date: distributionDate,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        setError(data.message || 'Could not register cow')
        return
      }

      setSuccess(t('cowRegistered'))
      setTimeout(() => navigate('/dashboard'), 1000)
    } catch (err) {
      setError(t('couldNotReachServer'))
    }
  }

  return (
    <div>
      <h1>{t('registerCowTitle')}</h1>

      <div
        style={{
          display: 'flex',
          gap: '32px',
          flexWrap: 'wrap',
          alignItems: 'flex-start',
        }}
      >
        {/* Left: video */}
        <div style={{ flex: '1 1 380px', minWidth: '300px' }}>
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
              src="/Cow.mp4"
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
        </div>

        {/* Right: form */}
        <div style={{ flex: '0 1 380px', minWidth: '300px' }}>
          <form onSubmit={handleSubmit}>
            <div>
              <label>{t('beneficiaryLabel')}</label>
              <select
                value={beneficiaryId}
                onChange={(e) => setBeneficiaryId(e.target.value)}
                required
              >
                <option value="">{t('selectBeneficiary')}</option>
                {beneficiaries.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.user?.name} — {b.village?.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label>{t('tagNumberLabel')}</label>
              <input
                type="text"
                value={tagNumber}
                onChange={(e) => setTagNumber(e.target.value)}
                placeholder="e.g. COW-005"
                required
              />
            </div>

            <div>
              <label>{t('breedLabel')}</label>
              <input
                type="text"
                value={breed}
                onChange={(e) => setBreed(e.target.value)}
                placeholder="e.g. Friesian"
                required
              />
            </div>

            <div>
              <label>{t('birthDateLabel')}</label>
              <input
                type="date"
                value={birthDate}
                onChange={(e) => setBirthDate(e.target.value)}
                required
              />
            </div>

            <div>
              <label>{t('genderLabel')}</label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                required
              >
                <option value="">{t('selectGender')}</option>
                <option value="male">{t('male')}</option>
                <option value="female">{t('female')}</option>
              </select>
            </div>

            <div>
              <label>{t('distributionDateLabel')}</label>
              <input
                type="date"
                value={distributionDate}
                onChange={(e) => setDistributionDate(e.target.value)}
                required
              />
            </div>

            {error && <p style={{ color: 'red' }}>{error}</p>}
            {success && <p style={{ color: 'green' }}>{success}</p>}

            <button type="submit">{t('registerCowBtn')}</button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default CowForm