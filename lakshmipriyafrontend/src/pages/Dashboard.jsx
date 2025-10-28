import React, { useEffect, useState } from 'react';
import { 
  Box, 
  Typography, 
  Paper, 
  CircularProgress, 
  Alert, 
  Snackbar, 
  Chip,
  Grid,
  Card,
  CardContent,
  Button
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import api from '../api/api';
import BookTable from '../components/BookTable';
import ConfirmDialog from '../components/ConfirmDialog';
import { 
  MenuBook as BookIcon, 
  Add as AddIcon,
  Inventory as InventoryIcon,
  AttachMoney as MoneyIcon,
  Warning as WarningIcon
} from '@mui/icons-material';

const Dashboard = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [snackbar, setSnackbar] = useState({ 
    open: false, 
    message: '', 
    severity: 'success' 
  });
  const [deleteLoading, setDeleteLoading] = useState(false);

  const navigate = useNavigate();

  // ✅ Fetch Books - Lakshmipriya's implementation
  const fetchBooks = async () => {
    setLoading(true);
    try {
      const res = await api.get('/books');
      setBooks(res.data.data || []);
      setError('');
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Lakshmipriya: Failed to fetch books. Please check your connection.';
      setError(errorMessage);
      console.error('Lakshmipriya: Error fetching books:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  // ✅ Edit book handler
  const handleEdit = (book) => {
    navigate(`/edit/${book._id}`);
  };

  // ✅ Delete confirmation trigger
  const handleDelete = (book) => {
    setDeleteTarget(book);
  };

  // ✅ Confirm deletion and update UI
  const confirmDelete = async () => {
    setDeleteLoading(true);
    try {
      await api.delete(`/books/${deleteTarget._id}`);
      setBooks((prev) => prev.filter((book) => book._id !== deleteTarget._id));
      setSnackbar({ 
        open: true, 
        message: `"${deleteTarget.title}" has been successfully deleted from Lakshmipriya's inventory!`, 
        severity: 'success' 
      });
    } catch (err) {
      setSnackbar({ 
        open: true, 
        message: err.response?.data?.message || 'Lakshmipriya: Failed to delete book. Please try again.', 
        severity: 'error' 
      });
    } finally {
      setDeleteTarget(null);
      setDeleteLoading(false);
    }
  };

  // ✅ Calculate statistics
  const totalBooks = books.length;
  const outOfStockBooks = books.filter(book => book.stock === 0).length;
  const inStockBooks = totalBooks - outOfStockBooks;
  const totalValue = books.reduce((sum, book) => sum + (book.price * book.stock), 0);
  const lowStockBooks = books.filter(book => book.stock > 0 && book.stock < 5).length;

  // ✅ Statistics Cards Data
  const stats = [
    {
      label: 'Total Books',
      value: totalBooks,
      icon: <BookIcon sx={{ fontSize: 40 }} />,
      color: 'primary',
      description: 'Books in inventory'
    },
    {
      label: 'In Stock',
      value: inStockBooks,
      icon: <InventoryIcon sx={{ fontSize: 40 }} />,
      color: 'success',
      description: 'Available for sale'
    },
    {
      label: 'Out of Stock',
      value: outOfStockBooks,
      icon: <WarningIcon sx={{ fontSize: 40 }} />,
      color: 'error',
      description: 'Need restocking'
    },
    {
      label: 'Total Value',
      value: `$${totalValue.toFixed(2)}`,
      icon: <MoneyIcon sx={{ fontSize: 40 }} />,
      color: 'secondary',
      description: 'Inventory worth'
    }
  ];

  return (
    <Box>
      {/* Header Section */}
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'between', alignItems: 'flex-start', mb: 3 }}>
          <Box>
            <Typography variant="h4" gutterBottom fontWeight="bold" color="primary">
              <BookIcon sx={{ mr: 2, verticalAlign: 'middle' }} />
              Lakshmipriya's Book Inventory Dashboard
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Manage your book collection efficiently with real-time inventory tracking
            </Typography>
          </Box>
          
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => navigate('/add')}
            size="large"
            sx={{ borderRadius: 2, minWidth: 140 }}
          >
            Add Book
          </Button>
        </Box>

        {/* Statistics Cards */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {stats.map((stat, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Card 
                elevation={2}
                sx={{ 
                  borderRadius: 3,
                  bgcolor: `${stat.color}.light`,
                  color: `${stat.color}.contrastText`,
                  position: 'relative',
                  overflow: 'hidden'
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <Box>
                      <Typography variant="h3" fontWeight="bold" gutterBottom>
                        {stat.value}
                      </Typography>
                      <Typography variant="h6" fontWeight="medium">
                        {stat.label}
                      </Typography>
                      <Typography variant="body2" sx={{ opacity: 0.9, mt: 1 }}>
                        {stat.description}
                      </Typography>
                    </Box>
                    <Box sx={{ opacity: 0.2 }}>
                      {stat.icon}
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Quick Stats Chips */}
        {lowStockBooks > 0 && (
          <Alert severity="warning" sx={{ mb: 2 }}>
            <strong>Attention:</strong> {lowStockBooks} book{lowStockBooks !== 1 ? 's' : ''} have low stock (less than 5 copies). Consider restocking.
          </Alert>
        )}
      </Box>

      {/* Books Table Section */}
      <Box>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h5" fontWeight="bold">
            Book Inventory
          </Typography>
          <Chip 
            label={`${books.length} book${books.length !== 1 ? 's' : ''} total`}
            color="primary"
            variant="outlined"
          />
        </Box>

        {error ? (
          <Alert 
            severity="error" 
            action={
              <Button color="inherit" size="small" onClick={fetchBooks}>
                Retry
              </Button>
            }
          >
            {error}
          </Alert>
        ) : (
          <BookTable 
            books={books} 
            onEdit={handleEdit} 
            onDelete={handleDelete}
            loading={loading}
          />
        )}
      </Box>

      {/* ✅ Confirm delete dialog */}
      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete Book Confirmation"
        onClose={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
        loading={deleteLoading}
      >
        Are you sure you want to delete "<strong>{deleteTarget?.title}</strong>" by {deleteTarget?.author}?
        <br />
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          This will permanently remove the book from Lakshmipriya's inventory.
        </Typography>
      </ConfirmDialog>

      {/* ✅ Snackbar for alerts */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={() => setSnackbar((s) => ({ ...s, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert 
          severity={snackbar.severity} 
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};
// ... your Dashboard component code ...
export default Dashboard;  // ← This line must exist