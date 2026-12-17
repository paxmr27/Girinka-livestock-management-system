import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useLanguage } from './LanguageContext'

function EditCow() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { t } = useLanguage()

  const [beneficiaries, setBeneficiaries] = useState([])
  const [beneficiaryId, setBeneficiaryId] = useState('')
  const [tagNumber, setTagNumber] = useState('')
  const [breed, setBreed] = useState('')
  const [birthDate, setBirthDate] = useState('')
  const [gender, setGender] = useState('')
  const [distributionDate, setDistributionDate] = useState('')
  const [status, setStatus] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(true)

  const token = localStorage.getItem('token')
  const headers = {
    'Authorization': `Bearer ${token}`,
    'Accept': 'application/json',
    'Content-Type': 'application/json',
  }

  useEffect(() => {
    Promise.all([
      fetch('http://127.0.0.1:8000/api/beneficiaries', { headers }).then((r) => r.json()),
      fetch(`http://127.0.0.1:8000/api/cows/${id}`, { headers }).then((r) => r.json()),
    ])
      .then(([beneficiariesData, cow]) => {
        setBeneficiaries(beneficiariesData)
        setBeneficiaryId(cow.beneficiary_id)
        setTagNumber(cow.tag_number)
        setBreed(cow.breed)
        setBirthDate(cow.birth_date)
        setGender(cow.gender)
        setDistributionDate(cow.distribution_date)
        setStatus(cow.status)
        setLoading(false)
      })
      .catch(() => {
        setError(t('couldNotLoadDashboard'))
        setLoading(false)
      })
  }, [id])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    try {
      const response = await fetch(`http://127.0.0.1:8000/api/cows/${id}`, {
        method: 'PUT',
        headers,
        body: JSON.stringify({
          beneficiary_id: beneficiaryId,
          tag_number: tagNumber,
          breed: breed,
          birth_date: birthDate,
          gender: gender,
          distribution_date: distributionDate,
          status: status,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        setError(data.message || 'Could not update cow')
        return
      }

      setSuccess(t('cowRegistered'))
      setTimeout(() => navigate('/dashboard'), 1000)
    } catch (err) {
      setError(t('couldNotReachServer'))
    }
  }

  if (loading) return <p>{t('loadingDashboard')}</p>

  return (
    <div>
      <h1>{t('registerCowTitle')}</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label>{t('beneficiaryLabel')}</label>
          <select
            value={beneficiaryId}
            onChange={(e) => setBeneficiaryId(e.target.value)}
            required
          >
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
            required
          />
        </div>

        <div>
          <label>{t('breedLabel')}</label>
          <input
            type="text"
            value={breed}
            onChange={(e) => setBreed(e.target.value)}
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
          <select value={gender} onChange={(e) => setGender(e.target.value)} required>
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

        <div>
          <label>{t('statusCol')}</label>
          <select value={status} onChange={(e) => setStatus(e.target.value)} required>
            <option value="active">active</option>
            <option value="passed_on">passed_on</option>
            <option value="deceased">deceased</option>
          </select>
        </div>

        {error && <p style={{ color: 'red' }}>{error}</p>}
        {success && <p style={{ color: 'green' }}>{success}</p>}

        <button type="submit">{t('saveChangesBtn')}</button>
      </form>
    </div>
  )
}

export default EditCow