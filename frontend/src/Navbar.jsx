import { Link, useNavigate } from 'react-router-dom'
import { useLanguage } from './LanguageContext'

function Navbar() {
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('user') || 'null')
  const role = user?.role?.name
  const { language, changeLanguage, t } = useLanguage()

  const handleLogout = async () => {
    const token = localStorage.getItem('token')

    try {
      await fetch('http://127.0.0.1:8000/api/logout', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Accept': 'application/json',
        },
      })
    } catch (err) {
      // Even if this fails, we still clear locally
    }

    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/')
  }

  return (
    <nav style={{ marginBottom: '20px', paddingBottom: '10px', borderBottom: '1px solid #444' }}>
      <select
        value={language}
        onChange={(e) => changeLanguage(e.target.value)}
        style={{ marginRight: '12px', width: 'auto' }}
      >
        <option value="en">English</option>
        <option value="fr">Français</option>
        <option value="rw">Kinyarwanda</option>
      </select>

      {user && (
        <>
          <span>{t('signedInAs')} {user.name} ({role})</span>
          {' — '}

          {role === 'Administrator' && (
            <>
              <Link to="/dashboard">{t('dashboard')}</Link>{' | '}
              <Link to="/beneficiaries/new">{t('registerBeneficiary')}</Link>{' | '}
              <Link to="/cows/new">{t('registerCow')}</Link>{' | '}
              <Link to="/visits/new">{t('scheduleVisit')}</Link>{' | '}
              <Link to="/pass-on-records">{t('passOnRequests')}</Link>{' | '}
            <Link to="/users/new">{t('registerUser')}</Link>{' | '}
            <Link to="/locations">{t('manageLocations')}</Link>{' | '}
            <Link to="/reports">{t('reports')}</Link>{' | '}
            </>
            
          )}

          {role === 'Agriculture Officer' && (
            <>
              <Link to="/officer-dashboard">{t('dashboard')}</Link>{' | '}
              <Link to="/beneficiaries/new">{t('registerBeneficiary')}</Link>{' | '}
              <Link to="/pass-on-records">{t('passOnRequests')}</Link>{' | '}
              <Link to="/reports">{t('reports')}</Link>{' | '}
            </>
          )}

          {role === 'Veterinarian' && (
            <>
              <Link to="/vet-dashboard">{t('dashboard')}</Link>{' | '}
              <Link to="/cows/new">{t('registerCow')}</Link>{' | '}
              <Link to="/visits/new">{t('scheduleVisit')}</Link>{' | '}
              <Link to="/health-records/new">{t('logHealthRecord')}</Link>{' | '}
              <Link to="/vaccinations/new">{t('logVaccination')}</Link>{' | '}
              <Link to="/treatments/new">{t('logTreatment')}</Link>{' | '}
            </>
          )}

          {role === 'Beneficiary' && (
            <>
              <Link to="/my-cows">{t('myCows')}</Link>{' | '}
            </>
          )}

          <Link to="/notifications">{t('notifications')}</Link>{' | '}
          <button onClick={handleLogout}>{t('logout')}</button>
        </>
      )}
    </nav>
  )
}

export default Navbar