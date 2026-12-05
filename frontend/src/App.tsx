import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Landing from './pages/Landing'
import Explorer from './pages/Explorer'
import Encroachment from './pages/Encroachment'
import Restoration from './pages/Restoration'
import Analytics from './pages/Analytics'
import Reports from './pages/Reports'
import Copilot from './pages/Copilot'
import Settings from './pages/Settings'
import NotFound from './pages/NotFound'
import Layout from './layout/Layout'

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/explorer" element={<Explorer />} />
        <Route path="/encroachment" element={<Encroachment />} />
        <Route path="/restoration" element={<Restoration />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/copilot" element={<Copilot />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/404" element={<NotFound />} />
        <Route path="*" element={<Navigate to="/404" replace />} />
      </Routes>
    </Layout>
  )
}
