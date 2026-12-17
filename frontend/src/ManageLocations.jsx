import { useState, useEffect } from 'react'
import { useLanguage } from './LanguageContext'

function ManageLocations() {
  const [sectors, setSectors] = useState([])
  const [villages, setVillages] = useState([])
  const [sectorName, setSectorName] = useState('')
  const [villageSectorId, setVillageSectorId] = useState('')
  const [villageName, setVillageName] = useState('')
  const [error, setError] = useState('')
  const { t } = useLanguage()

  const token = localStorage.getItem('token')
  const headers = {
    'Authorization': `Bearer ${token}`,
    'Accept': 'application/json',
    'Content-Type': 'application/json',
  }

  const fetchData = () => {
    Promise.all([
      fetch('http://127.0.0.1:8000/api/sectors', { headers }).then((r) => r.json()),
      fetch('http://127.0.0.1:8000/api/villages', { headers }).then((r) => r.json()),
    ]).then(([sectorsData, villagesData]) => {
      setSectors(sectorsData)
      setVillages(villagesData)
    })
  }

  useEffect(() => {
    fetchData()
  }, [])

  const handleAddSector = async (e) => {
    e.preventDefault()
    setError('')

    const response = await fetch('http://127.0.0.1:8000/api/sectors', {
      method: 'POST',
      headers,
      body: JSON.stringify({ name: sectorName }),
    })

    const data = await response.json()

    if (!response.ok) {
      const firstField = Object.keys(data)[0]
      setError(data[firstField]?.[0] || data.message || 'Could not add sector')
      return
    }

    setSectorName('')
    fetchData()
  }

  const handleAddVillage = async (e) => {
    e.preventDefault()
    setError('')

    const response = await fetch('http://127.0.0.1:8000/api/villages', {
      method: 'POST',
      headers,
      body: JSON.stringify({ sector_id: villageSectorId, name: villageName }),
    })

    const data = await response.json()

    if (!response.ok) {
      const firstField = Object.keys(data)[0]
      setError(data[firstField]?.[0] || data.message || 'Could not add village')
      return
    }

    setVillageName('')
    fetchData()
  }

  const handleDeleteSector = async (id) => {
    await fetch(`http://127.0.0.1:8000/api/sectors/${id}`, { method: 'DELETE', headers })
    fetchData()
  }

  const handleDeleteVillage = async (id) => {
    await fetch(`http://127.0.0.1:8000/api/villages/${id}`, { method: 'DELETE', headers })
    fetchData()
  }

  return (
    <div>
      <h1>{t('manageLocationsTitle')}</h1>
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <div style={{ display: 'flex', gap: '32px', flexWrap: 'wrap' }}>
        {/* Sectors */}
        <div style={{ flex: '1 1 320px' }}>
          <h2>{t('addSector')}</h2>
          <form onSubmit={handleAddSector}>
            <div>
              <label>{t('sectorName')}</label>
              <input
                type="text"
                value={sectorName}
                onChange={(e) => setSectorName(e.target.value)}
                placeholder="e.g. Remera"
                required
              />
            </div>
            <button type="submit">{t('addSector')}</button>
          </form>

          <h3 style={{ marginTop: '20px' }}>{t('beneficiariesHeading') === 'Beneficiaries' ? 'Sectors' : t('cowsHeading')}</h3>
          {sectors.length === 0 && <p>{t('noSectorsYet')}</p>}
          <ul>
            {sectors.map((s) => (
              <li key={s.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span>{s.name}</span>
                <button onClick={() => handleDeleteSector(s.id)} style={{ background: '#b23a34' }}>
                  {t('deleteBtn')}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Villages */}
        <div style={{ flex: '1 1 320px' }}>
          <h2>{t('addVillage')}</h2>
          <form onSubmit={handleAddVillage}>
            <div>
              <label>{t('sectorName')}</label>
              <select
                value={villageSectorId}
                onChange={(e) => setVillageSectorId(e.target.value)}
                required
              >
                <option value="">{t('selectSectorFirst')}</option>
                {sectors.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label>{t('villageName')}</label>
              <input
                type="text"
                value={villageName}
                onChange={(e) => setVillageName(e.target.value)}
                placeholder="e.g. Nyabisindu"
                required
              />
            </div>
            <button type="submit">{t('addVillage')}</button>
          </form>

          <h3 style={{ marginTop: '20px' }}>Villages</h3>
          {villages.length === 0 && <p>{t('noVillagesYet')}</p>}
          <ul>
            {villages.map((v) => (
              <li key={v.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span>{v.name} — {v.sector?.name}</span>
                <button onClick={() => handleDeleteVillage(v.id)} style={{ background: '#b23a34' }}>
                  {t('deleteBtn')}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

export default ManageLocations