import { useState, useEffect } from 'react'
import { useLanguage } from './LanguageContext'
import { downloadCsv } from './exportCsv'

function StatCard({ label, value }) {
  return (
    <div
      style={{
        background: '#fff',
        border: '1px solid #ddd6c4',
        borderLeft: '4px solid #1f5b34',
        borderRadius: '8px',
        padding: '14px 16px',
        flex: '1 1 160px',
      }}
    >
      <div style={{ fontSize: '1.8rem', fontWeight: 600, color: '#163f24' }}>{value}</div>
      <div style={{ fontSize: '0.85rem', color: '#6b7263' }}>{label}</div>
    </div>
  )
}

function BarList({ data, emptyText, labelFor }) {
  const entries = Object.entries(data || {})
  const max = Math.max(1, ...entries.map(([, v]) => Number(v)))

  if (entries.length === 0) return <p>{emptyText}</p>

  return (
    <div>
      {entries.map(([label, value]) => (
        <div key={label} style={{ marginBottom: '10px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
            <span>{labelFor ? labelFor(label) : label}</span>
            <strong>{value}</strong>
          </div>
          <div style={{ background: '#eaf2ec', borderRadius: '4px', height: '12px' }}>
            <div
              style={{
                width: `${(Number(value) / max) * 100}%`,
                background: '#1f5b34',
                height: '12px',
                borderRadius: '4px',
              }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}

function ReportsDashboard() {
  const [report, setReport] = useState(null)
  const [error, setError] = useState('')
  const { t } = useLanguage()

  const token = localStorage.getItem('token')
  const headers = {
    'Authorization': `Bearer ${token}`,
    'Accept': 'application/json',
  }

  useEffect(() => {
    fetch('http://127.0.0.1:8000/api/reports/summary', { headers })
      .then((res) => {
        if (!res.ok) throw new Error(t('couldNotLoadDashboard'))
        return res.json()
      })
      .then((data) => setReport(data))
      .catch((err) => setError(err.message))
  }, [])

  const statusLabel = (s) => t(`status_${s}`)

  const fetchList = (path) =>
    fetch(`http://127.0.0.1:8000/api/${path}`, { headers }).then((res) => res.json())

  const exportBeneficiaries = async () => {
    const data = await fetchList('beneficiaries')
    downloadCsv(
      'beneficiaries.csv',
      ['ID', 'Name', 'National ID', 'Village', 'Sector', 'Household size', 'Registration date'],
      data.map((b) => [
        b.id,
        b.user?.name,
        b.national_id,
        b.village?.name,
        b.village?.sector?.name,
        b.household_size,
        b.registration_date,
      ])
    )
  }

  const exportCows = async () => {
    const data = await fetchList('cows')
    downloadCsv(
      'cows.csv',
      ['ID', 'Tag', 'Breed', 'Gender', 'Birth date', 'Status', 'Owner', 'Distribution date'],
      data.map((c) => [
        c.id,
        c.tag_number,
        c.breed,
        c.gender,
        c.birth_date,
        c.status,
        c.beneficiary?.user?.name,
        c.distribution_date,
      ])
    )
  }

  if (error) return <p style={{ color: 'red' }}>{error}</p>
  if (!report) return <p>{t('loadingReports')}</p>

  const sectorData = Object.fromEntries(
    (report.cows_by_sector || []).map((s) => [s.name, s.total])
  )

  return (
    <div>
      <h1>{t('reportsTitle')}</h1>

      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '20px' }}>
        <button onClick={() => window.print()}>{t('printReportBtn')}</button>
        <button onClick={exportBeneficiaries}>{t('exportBeneficiariesBtn')}</button>
        <button onClick={exportCows}>{t('exportCowsBtn')}</button>
      </div>

      <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', marginBottom: '24px' }}>
        <StatCard label={t('totalBeneficiaries')} value={report.beneficiaries} />
        <StatCard label={t('totalCows')} value={report.cows_total} />
        <StatCard label={t('pendingPassOnsStat')} value={report.pass_on_by_status?.pending || 0} />
        <StatCard label={t('vaccinationsDueSoonStat')} value={report.vaccinations_due_soon} />
      </div>

      <h2>{t('cowsBySectorHeading')}</h2>
      <BarList data={sectorData} emptyText={t('noDataYet')} />

      <h2>{t('cowsByStatusHeading')}</h2>
      <BarList data={report.cows_by_status} emptyText={t('noDataYet')} labelFor={statusLabel} />

      <h2>{t('calvesByStatusHeading')}</h2>
      <BarList data={report.calves_by_status} emptyText={t('noDataYet')} labelFor={statusLabel} />

      <h2>{t('visitsByStatusHeading')}</h2>
      <BarList data={report.visits_by_status} emptyText={t('noDataYet')} labelFor={statusLabel} />

      <h2>{t('passOnByStatusHeading')}</h2>
      <BarList data={report.pass_on_by_status} emptyText={t('noDataYet')} labelFor={statusLabel} />
    </div>
  )
}

export default ReportsDashboard