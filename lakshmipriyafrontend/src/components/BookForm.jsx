import React, { useState, useEffect } from 'react'
import { 
  Box, 
  TextField, 
  Button, 
  Grid, 
  Paper, 
  Typography,
  Alert,
  Divider
} from '@mui/material'
import { Save as SaveIcon, Clear as ClearIcon } from '@mui/icons-material'

function BookForm({ initial = {}, onSubmit, submitLabel = 'Save Book', loading = false }) {
  const [form, setForm] = useState({
    title: '',
    author: '',
    genre: '',
    price: '',
    stock: '',
    publishedYear: '',
    description: ''
  })
  
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})

  useEffect(() => {
    if (initial && Object.keys(initial).length) {
      setForm({
        title: initial.title || '',
        author: initial.author || '',
        genre: initial.genre || '',
        price: initial.price?.toString() || '',
        stock: initial.stock?.toString() || '',
        publishedYear: initial.publishedYear?.toString() || '',
        description: initial.description || ''
      })
    }
  }, [initial])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ 
      ...prev, 
      [name]: value 
    }))
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const handleBlur = (e) => {
    const { name } = e.target
    setTouched(prev => ({
      ...prev,
      [name]: true
    }))
    validateField(name, form[name])
  }

  const validateField = (name, value) => {
    let error = ''
    
    switch (name) {
      case 'title':
        if (!value.trim()) error = 'Lakshmipriya: Book title is required'
        else if (value.length < 2) error = 'Title must be at least 2 characters'
        break
      case 'author':
        if (!value.trim()) error = 'Lakshmipriya: Author name is required'
        else if (value.length < 2) error = 'Author name must be at least 2 characters'
        break
      case 'genre':
        if (!value.trim()) error = 'Lakshmipriya: Genre is required'
        break
      case 'price':
        if (!value) error = 'Lakshmipriya: Price is required'
        else if (parseFloat(value) < 0) error = 'Price cannot be negative'
        else if (parseFloat(value) > 10000) error = 'Price seems too high'
        break
      case 'stock':
        if (value === '') error = 'Lakshmipriya: Stock is required'
        else if (parseInt(value) < 0) error = 'Stock cannot be negative'
        else if (parseInt(value) > 10000) error = 'Stock quantity seems too high'
        break
      case 'publishedYear':
        if (value && (parseInt(value) < 1000 || parseInt(value) > new Date().getFullYear())) {
          error = `Published year must be between 1000 and ${new Date().getFullYear()}`
        }
        break
      default:
        break
    }
    
    setErrors(prev => ({
      ...prev,
      [name]: error
    }))
    
    return !error
  }

  const validateForm = () => {
    const fields = ['title', 'author', 'genre', 'price', 'stock']
    let isValid = true
    
    fields.forEach(field => {
      if (!validateField(field, form[field])) {
        isValid = false
      }
    })
    
    return isValid
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Mark all fields as touched
    setTouched({
      title: true, author: true, genre: true, price: true, stock: true, 
      publishedYear: true, description: true
    })
    
    if (validateForm()) {
      // Convert number fields
      const submitData = {
        ...form,
        price: parseFloat(form.price) || 0,
        stock: parseInt(form.stock) || 0,
        publishedYear: form.publishedYear ? parseInt(form.publishedYear) : undefined
      }
      
      onSubmit(submitData)
    }
  }

  const handleReset = () => {
    setForm({
      title: '',
      author: '',
      genre: '',
      price: '',
      stock: '',
      publishedYear: '',
      description: ''
    })
    setErrors({})
    setTouched({})
  }

  const hasErrors = Object.values(errors).some(error => error)
  const isTouched = Object.values(touched).some(field => field)

  return (
    <Paper elevation={2} sx={{ p: 4 }}>
      <Typography variant="h5" gutterBottom color="primary" fontWeight="bold">
        📖 Book Information Form
      </Typography>
      
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Please fill in all the required details for the book.
      </Typography>

      <Divider sx={{ mb: 3 }} />

      {isTouched && hasErrors && (
        <Alert severity="warning" sx={{ mb: 3 }}>
          Please fix the errors in the form before submitting.
        </Alert>
      )}

      <Box component="form" onSubmit={handleSubmit} noValidate>
        <Grid container spacing={3}>
          {/* Title */}
          <Grid item xs={12} md={6}>
            <TextField
              label="Book Title *"
              name="title"
              value={form.title}
              onChange={handleChange}
              onBlur={handleBlur}
              error={!!errors.title}
              helperText={errors.title || "Enter the complete book title"}
              required
              fullWidth
              placeholder="e.g., The Great Gatsby"
            />
          </Grid>
          
          {/* Author */}
          <Grid item xs={12} md={6}>
            <TextField
              label="Author *"
              name="author"
              value={form.author}
              onChange={handleChange}
              onBlur={handleBlur}
              error={!!errors.author}
              helperText={errors.author || "Full name of the author"}
              required
              fullWidth
              placeholder="e.g., F. Scott Fitzgerald"
            />
          </Grid>
          
          {/* Genre */}
          <Grid item xs={12} md={6}>
            <TextField
              label="Genre *"
              name="genre"
              value={form.genre}
              onChange={handleChange}
              onBlur={handleBlur}
              error={!!errors.genre}
              helperText={errors.genre || "e.g., Fiction, Science, Romance"}
              required
              fullWidth
              placeholder="e.g., Fiction"
            />
          </Grid>
          
          {/* Published Year */}
          <Grid item xs={12} md={6}>
            <TextField
              label="Published Year"
              name="publishedYear"
              type="number"
              value={form.publishedYear}
              onChange={handleChange}
              onBlur={handleBlur}
              error={!!errors.publishedYear}
              helperText={errors.publishedYear || `Year between 1000-${new Date().getFullYear()}`}
              fullWidth
              inputProps={{ 
                min: "1000", 
                max: new Date().getFullYear(),
                step: "1"
              }}
              placeholder="2023"
            />
          </Grid>
          
          {/* Price */}
          <Grid item xs={12} md={6}>
            <TextField
              label="Price ($) *"
              name="price"
              type="number"
              value={form.price}
              onChange={handleChange}
              onBlur={handleBlur}
              error={!!errors.price}
              helperText={errors.price || "Price in US dollars"}
              required
              fullWidth
              inputProps={{ 
                min: "0", 
                step: "0.01",
                max: "10000"
              }}
              placeholder="19.99"
            />
          </Grid>
          
          {/* Stock */}
          <Grid item xs={12} md={6}>
            <TextField
              label="Stock Quantity *"
              name="stock"
              type="number"
              value={form.stock}
              onChange={handleChange}
              onBlur={handleBlur}
              error={!!errors.stock}
              helperText={errors.stock || "Number of copies available"}
              required
              fullWidth
              inputProps={{ 
                min: "0", 
                step: "1",
                max: "10000"
              }}
              placeholder="50"
            />
          </Grid>
          
          {/* Description */}
          <Grid item xs={12}>
            <TextField
              label="Description"
              name="description"
              value={form.description}
              onChange={handleChange}
              fullWidth
              multiline
              rows={4}
              placeholder="Enter a detailed description of the book (optional)..."
              helperText="Provide additional information about the book"
            />
          </Grid>
          
          {/* Buttons */}
          <Grid item xs={12}>
            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
              <Button 
                type="submit" 
                variant="contained" 
                size="large"
                startIcon={<SaveIcon />}
                disabled={loading || hasErrors}
                sx={{ minWidth: 140 }}
              >
                {loading ? 'Saving...' : submitLabel}
              </Button>
              
              <Button 
                type="button"
                variant="outlined" 
                size="large"
                startIcon={<ClearIcon />}
                onClick={handleReset}
                disabled={loading}
              >
                Clear Form
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Box>
    </Paper>
  )
}
// ... your BookForm code ...
export default BookForm;