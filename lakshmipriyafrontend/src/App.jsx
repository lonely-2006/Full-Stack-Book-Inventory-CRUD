import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Container from '@mui/material/Container'
import Navbar from './components/Navbar'
import Dashboard from './pages/Dashboard'
import AddBook from './pages/AddBook'
import EditBook from './pages/EditBook'

export default function App() {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      <Navbar />
      <Container maxWidth="xl" sx={{ mt: 4, pb: 4 }}>
        <Routes>
          <Route path='/' element={<Dashboard />} />
          <Route path='/add' element={<AddBook />} />
          <Route path='/edit/:id' element={<EditBook />} />
          <Route path='*' element={<Navigate to='/' replace />} />
        </Routes>
      </Container>
    </div>
  )
}
