import { Routes, Route } from 'react-router-dom'
import Login from './Login'
import Dashboard from './Dashboard'
import OfficerDashboard from './OfficerDashboard'
import VetDashboard from './VetDashboard'
import BeneficiaryForm from './BeneficiaryForm'
import CowForm from './CowForm'
import VisitForm from './VisitForm'
import PassOnRecords from './PassOnRecords'
import Notifications from './Notifications'
import MyCows from './MyCows'
import ProtectedRoute from './ProtectedRoute'
import Navbar from './Navbar'
import RegisterUserForm from './RegisterUserForm'
import ManageLocations from './ManageLocations'
import HealthRecordForm from './HealthRecordForm'
import VaccinationForm from './VaccinationForm'
import TreatmentForm from './TreatmentForm'
import EditBeneficiary from './EditBeneficiary'
import EditCow from './EditCow'
import ReportsDashboard from './ReportsDashboard'

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/officer-dashboard"
          element={
            <ProtectedRoute>
              <OfficerDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/vet-dashboard"
          element={
            <ProtectedRoute>
              <VetDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/beneficiaries/new"
          element={
            <ProtectedRoute>
              <BeneficiaryForm />
            </ProtectedRoute>
          }
        />
        <Route
          path="/cows/new"
          element={
            <ProtectedRoute>
              <CowForm />
            </ProtectedRoute>
          }
        />
        <Route
          path="/visits/new"
          element={
            <ProtectedRoute>
              <VisitForm />
            </ProtectedRoute>
          }
        />
        <Route
          path="/pass-on-records"
          element={
            <ProtectedRoute>
              <PassOnRecords />
            </ProtectedRoute>
          }
        />
        <Route
          path="/notifications"
          element={
            <ProtectedRoute>
              <Notifications />
            </ProtectedRoute>
          }
        />
        <Route
          path="/my-cows"
          element={
            <ProtectedRoute>
              <MyCows />
            </ProtectedRoute>
          }
        />
        <Route
          path="/users/new"
          element={
            <ProtectedRoute>
              <RegisterUserForm />
            </ProtectedRoute>
          }
        />
        <Route
          path="/locations"
          element={
            <ProtectedRoute>
              <ManageLocations />
            </ProtectedRoute>
          }
        />

        <Route
  path="/health-records/new"
  element={
    <ProtectedRoute>
      <HealthRecordForm />
    </ProtectedRoute>
  }
/>

<Route
  path="/vaccinations/new"
  element={
    <ProtectedRoute>
      <VaccinationForm />
    </ProtectedRoute>
  }
/>
<Route
  path="/treatments/new"
  element={
    <ProtectedRoute>
      <TreatmentForm />
    </ProtectedRoute>
  }
/>
<Route
  path="/beneficiaries/:id/edit"
  element={
    <ProtectedRoute>
      <EditBeneficiary />
    </ProtectedRoute>
  }
/>
<Route
  path="/cows/:id/edit"
  element={
    <ProtectedRoute>
      <EditCow />
    </ProtectedRoute>
  }
/>

<Route
  path="/reports"
  element={
    <ProtectedRoute>
      <ReportsDashboard />
    </ProtectedRoute>
  }
/>
      </Routes>
      
    </>
  )
}

export default App