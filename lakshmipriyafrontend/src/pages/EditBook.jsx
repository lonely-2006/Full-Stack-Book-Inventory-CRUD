import React, { useEffect, useState } from 'react'
import { 
  Typography, 
  Box, 
  CircularProgress, 
  Alert, 
  Snackbar, 
  Breadcrumbs, 
  Link,
  Paper
} from '@mui/material'
import { useParams, useNavigate } from 'react-router-dom'
import BookForm from '../components/BookForm'
import api from '../api/api'
import { Edit as EditIcon, Home as HomeIcon } from '@mui/icons-material'

function EditBook() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [book, setBook] = useState(null)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [snackbar, setSnackbar] = useState({ 
    open: false, 
    message: '', 
    severity: 'success' 
  })

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const res = await api.get(`/books/${id}`)
        setBook(res.data.data)
        setError('')
      } catch (err) {
        const errorMessage = err.response?.data?.message || 'Lakshmipriya: Failed to load book details. Please try again.'
        setError(errorMessage)
        console.error('Lakshmipriya: Error fetching book:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchBook()
  }, [id])

  const handleSubmit = async (data) => {
    setSubmitting(true)
    try {
      const response = await api.put(`/books/${id}`, data)
      setSnackbar({
        open: true,
        message: response.data.message || '✅ Book successfully updated in Lakshmipriya\'s inventory!',
        severity: 'success'
      })
      
      // Navigate to dashboard after successful update
      setTimeout(() => {
        navigate('/')
      }, 2000)
      
    } catch (err) {
      setSnackbar({
        open: true,
        message: err.response?.data?.message || '❌ Lakshmipriya: Failed to update book. Please try again.',
        severity: 'error'
      })
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <Box sx={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        minHeight: 400,
        flexDirection: 'column',
        gap: 2
      }}>
        <CircularProgress size={60} />
        <Typography variant="h6" color="text.secondary">
          Lakshmipriya: Loading book details...
        </Typography>
      </Box>
    )
  }

  if (error) {
    return (
      <Paper sx={{ p: 4 }}>
        <Alert 
          severity="error"
          action={
            <Button color="inherit" size="small" onClick={() => navigate('/')}>
              Go Back
            </Button>
          }
        >
          {error}
        </Alert>
      </Paper>
    )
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
          <EditIcon sx={{ mr: 0.5 }} fontSize="inherit" />
          Edit Book
        </Typography>
      </Breadcrumbs>

      {/* Page Header */}
      <Typography variant="h4" gutterBottom fontWeight="bold" color="primary">
        <EditIcon sx={{ mr: 2, verticalAlign: 'middle' }} />
        Edit Book in Lakshmipriya's Inventory
      </Typography>
      
      <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
        Update the book information below. All changes will be saved to your inventory.
      </Typography>

      {/* Book Form */}
      {book && (
        <BookForm 
          initial={book} 
          onSubmit={handleSubmit} 
          submitLabel="Update Book"
          loading={submitting}
        />
      )}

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
// ... your EditBook code ...
export default EditBook;