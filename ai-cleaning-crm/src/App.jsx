import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Leads from './pages/Leads'
import Customers from './pages/Customers'
import Calls from './pages/Calls'
import Chats from './pages/Chats'
import Email from './pages/Email'
import SMS from './pages/SMS'
import Appointments from './pages/Appointments'

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/leads" element={<Leads />} />
        <Route path="/customers" element={<Customers />} />
        <Route path="/conversations/calls" element={<Calls />} />
        <Route path="/conversations/chats" element={<Chats />} />
        <Route path="/conversations/email" element={<Email />} />
        <Route path="/conversations/sms" element={<SMS />} />
        <Route path="/appointments" element={<Appointments/>} />
        <Route path="*" element={<div className="p-8">Not Found</div>} />
      </Routes>
    </Layout>
  )
}
