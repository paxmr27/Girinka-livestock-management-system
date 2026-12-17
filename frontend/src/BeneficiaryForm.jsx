import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useLanguage } from './LanguageContext'

function BeneficiaryForm() {
  const [villages, setVillages] = useState([])
  const [userId, setUserId] = useState('')
  const [villageId, setVillageId] = useState('')
  const [nationalId, setNationalId] = useState('')
  const [householdSize, setHouseholdSize] = useState('')
  const [addressDetails, setAddressDetails] = useState('')
  const [registrationDate, setRegistrationDate] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const navigate = useNavigate()
  const { t } = useLanguage()

  useEffect(() => {
    const token = localStorage.getItem('token')

    fetch('http://127.0.0.1:8000/api/villages', {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Accept': 'application/json',
      },
    })
      .then((res) => res.json())
      .then((data) => setVillages(data))
      .catch(() => setError(t('couldNotLoadDashboard')))
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    const token = localStorage.getItem('token')

    try {
      const response = await fetch('http://127.0.0.1:8000/api/beneficiaries', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          user_id: userId,
          village_id: villageId,
          national_id: nationalId,
          household_size: householdSize,
          address_details: addressDetails,
          registration_date: registrationDate,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        setError(data.message || 'Could not register beneficiary')
        return
      }

      setSuccess(t('beneficiaryRegistered'))
      setTimeout(() => navigate('/dashboard'), 1000)
    } catch (err) {
      setError(t('couldNotReachServer'))
    }
  }

  return (
    <div>
      <h1>{t('registerBeneficiaryTitle')}</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label>{t('userIdLabel')}</label>
          <input
            type="number"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            required
          />
        </div>

        <div>
          <label>{t('villageLabel')}</label>
          <select
            value={villageId}
            onChange={(e) => setVillageId(e.target.value)}
            required
          >
            <option value="">{t('selectVillage')}</option>
            {villages.map((v) => (
              <option key={v.id} value={v.id}>
                {v.name} ({v.sector?.name})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label>{t('nationalIdLabel')}</label>
          <input
            type="text"
            value={nationalId}
            onChange={(e) => setNationalId(e.target.value)}
            required
          />
        </div>

        <div>
          <label>{t('householdSizeLabel')}</label>
          <input
            type="number"
            value={householdSize}
            onChange={(e) => setHouseholdSize(e.target.value)}
            required
          />
        </div>

        <div>
          <label>{t('addressOptionalLabel')}</label>
          <input
            type="text"
            value={addressDetails}
            onChange={(e) => setAddressDetails(e.target.value)}
          />
        </div>

        <div>
          <label>{t('registrationDateLabel')}</label>
          <input
            type="date"
            value={registrationDate}
            onChange={(e) => setRegistrationDate(e.target.value)}
            required
          />
        </div>

        {error && <p style={{ color: 'red' }}>{error}</p>}
        {success && <p style={{ color: 'green' }}>{success}</p>}

        <button type="submit">{t('registerBeneficiaryBtn')}</button>
      </form>
    </div>
  )
}

export default BeneficiaryForm