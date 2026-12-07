import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import Feed from './pages/Feed'
import SubmitReport from './pages/SubmitReport'
import ReportDetail from './pages/ReportDetail'
import MyReports from './pages/MyReports'
import ProtectedRoute from './components/ProtectedRoute'
import Layout from './components/Layout'

function App() {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Protected layout routes */}
      <Route
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route path="/feed" element={<Feed />} />
        <Route path="/submit" element={<SubmitReport />} />
        <Route path="/reports/:id" element={<ReportDetail />} />
        <Route path="/my-reports" element={<MyReports />} />
      </Route>

      {/* Catch-all */}
      <Route path="*" element={<Navigate to="/feed" replace />} />
    </Routes>
  )
}

export default App
