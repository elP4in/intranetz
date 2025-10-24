import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { Layout } from '@components/Layout'
import { Dashboard } from '@pages/Dashboard'
import { Documents } from '@pages/Documents'
import { Projects } from '@pages/Projects'
import { Team } from '@pages/Team'
import { Calendar } from '@pages/Calendar'
import { Settings } from '@pages/Settings'
import { Login } from '@pages/Login'
import { useAuth } from '@hooks/useAuth'

function App() {
  const { isAuthenticated, isLoading } = useAuth()

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Login />
  }

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/documents" element={<Documents />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/team" element={<Team />} />
        <Route path="/calendar" element={<Calendar />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </Layout>
  )
}

export default App




