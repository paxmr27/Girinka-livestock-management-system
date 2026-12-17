import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useLanguage } from './LanguageContext'

function EditBeneficiary() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { t } = useLanguage()

  const [villages, setVillages] = useState([])
  const [villageId, setVillageId] = useState('')
  const [nationalId, setNationalId] = useState('')
  const [householdSize, setHouseholdSize] = useState('')
  const [addressDetails, setAddressDetails] = useState('')
  const [registrationDate, setRegistrationDate] = useState('')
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
      fetch('http://127.0.0.1:8000/api/villages', { headers }).then((r) => r.json()),
      fetch(`http://127.0.0.1:8000/api/beneficiaries/${id}`, { headers }).then((r) => r.json()),
    ])
      .then(([villagesData, beneficiary]) => {
        setVillages(villagesData)
        setVillageId(beneficiary.village_id)
        setNationalId(beneficiary.national_id)
        setHouseholdSize(beneficiary.household_size)
        setAddressDetails(beneficiary.address_details || '')
        setRegistrationDate(beneficiary.registration_date)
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
      const response = await fetch(`http://127.0.0.1:8000/api/beneficiaries/${id}`, {
        method: 'PUT',
        headers,
        body: JSON.stringify({
          village_id: villageId,
          national_id: nationalId,
          household_size: householdSize,
          address_details: addressDetails,
          registration_date: registrationDate,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        setError(data.message || 'Could not update beneficiary')
        return
      }

      setSuccess(t('beneficiaryUpdated'))
      setTimeout(() => navigate('/dashboard'), 1000)
    } catch (err) {
      setError(t('couldNotReachServer'))
    }
  }

  if (loading) return <p>{t('loadingDashboard')}</p>

  return (
    <div>
      <h1>{t('editBeneficiaryTitle')}</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label>{t('villageLabel')}</label>
          <select value={villageId} onChange={(e) => setVillageId(e.target.value)} required>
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

        <button type="submit">{t('saveChangesBtn')}</button>
      </form>
    </div>
  )
}

export default EditBeneficiary