import React from 'react'
import { ThemeProvider } from './contexts/ThemeContext'
import { ToastProvider } from './contexts/ToastContext'
import { Routes, Route } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import Dashboard from './pages/Dashboard'
import Vineyards from './pages/Vineyards'
import Quality from './pages/Quality'
import Activities from './pages/Activities'
import Warehouses from './pages/Warehouses'
import Production from './pages/Production'
import Sales from './pages/Sales'
import Admin from './pages/Admin'
import Reports from './pages/Reports'
import Equipment from './pages/Equipment'
import ParcelDetail from './pages/ParcelDetail'
import BatchTracking from './pages/BatchTracking'

export default function App() {
  return (
    <ToastProvider>
      <ThemeProvider>
        <Routes>
          <Route element={<MainLayout />}> 
          <Route path="/" element={<Dashboard />} />
          <Route path="/vineyards" element={<Vineyards />} />
          <Route path="/vineyards/:id" element={<ParcelDetail />} />
          <Route path="/quality" element={<Quality />} />
          <Route path="/activities" element={<Activities />} />
          <Route path="/warehouses" element={<Warehouses />} />
          <Route path="/production" element={<Production />} />
          <Route path="/sales" element={<Sales />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/equipment" element={<Equipment />} />
          <Route path="/batch-tracking" element={<BatchTracking />} />
          </Route>
        </Routes>
      </ThemeProvider>
    </ToastProvider>
  )
}