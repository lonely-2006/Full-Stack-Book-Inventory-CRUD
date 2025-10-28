import React, { useState } from 'react'
import { Typography, Box, Alert, Snackbar, Breadcrumbs, Link } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import BookForm from '../components/BookForm'
import api from '../api/api'
import { Add as AddIcon, Home as HomeIcon } from '@mui/icons-material'

function AddBook() {
  const navigate = useNavigate()
  const [snackbar, setSnackbar] = useState({ 
    open: false, 
    message: '', 
    severity: 'success' 
  })
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (data) => {
    setLoading(true)
    try {
      const response = await api.post('/books', data)
      setSnackbar({
        open: true,
        message: response.data.message || '🎉 Book successfully added to Lakshmipriya\'s inventory!',
        severity: 'success'
      })
      
      // Navigate to dashboard after successful addition
      setTimeout(() => {
        navigate('/')
      }, 2000)
      
    } catch (err) {
      setSnackbar({
        open: true,
        message: err.response?.data?.message || '❌ Lakshmipriya: Failed to add book. Please try again.',
        severity: 'error'
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <Box>
      {/* Breadcrumb Navigation */}
      <Breadcrumbs aria-label="breadcrumb" sx={{ mb: 3 }}>
        <Link
          color="inherit"
          onClick={() => navigate('/')}
          sx={{ 
            display: 'flex', 
            alignItems: 'center', 
            cursor: 'pointer',
            '&:hover': { textDecoration: 'underline' }
          }}
        >
          <HomeIcon sx={{ mr: 0.5 }} fontSize="inherit" />
          Dashboard
        </Link>
        <Typography color="text.primary" sx={{ display: 'flex', alignItems: 'center' }}>
          <AddIcon sx={{ mr: 0.5 }} fontSize="inherit" />
          Add New Book
        </Typography>
      </Breadcrumbs>

      {/* Page Header */}
      <Typography variant="h4" gutterBottom fontWeight="bold" color="primary">
        <AddIcon sx={{ mr: 2, verticalAlign: 'middle' }} />
        Add New Book to Lakshmipriya's Inventory
      </Typography>
      
      <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
        Fill in the book details below to expand your inventory. All fields marked with * are required.
      </Typography>

      {/* Book Form */}
      <BookForm 
        onSubmit={handleSubmit} 
        submitLabel="Add Book to Inventory"
        loading={loading}
      />

      {/* Success/Error Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={5000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert 
          severity={snackbar.severity} 
          sx={{ width: '100%' }}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  )
}
// ... your AddBook code ...
export default AddBook;