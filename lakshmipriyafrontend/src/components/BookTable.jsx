import React from 'react'
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableContainer, 
  TableHead, 
  TableRow, 
  Paper, 
  IconButton, 
  Tooltip,
  Chip,
  Box,
  Typography
} from '@mui/material'
import EditIcon from '@mui/icons-material/Edit'
import DeleteIcon from '@mui/icons-material/Delete'
import { MenuBook as BookIcon } from '@mui/icons-material'

function BookTable({ books = [], onEdit, onDelete }) {
  
  const getStockColor = (stock) => {
    if (stock === 0) return 'error';
    if (stock < 5) return 'warning';
    return 'success';
  };

  const getStockVariant = (stock) => {
    return stock === 0 ? 'outlined' : 'filled';
  };

  if (books.length === 0) {
    return (
      <Paper sx={{ p: 4, textAlign: 'center' }}>
        <BookIcon sx={{ fontSize: 48, color: 'text.secondary', mb: 2 }} />
        <Typography variant="h6" color="text.secondary">
          No books found in Lakshmipriya's inventory
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Add some books to get started!
        </Typography>
      </Paper>
    );
  }

  return (
    <TableContainer component={Paper} elevation={2}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell><strong>Title</strong></TableCell>
            <TableCell><strong>Author</strong></TableCell>
            <TableCell><strong>Genre</strong></TableCell>
            <TableCell><strong>Price</strong></TableCell>
            <TableCell><strong>Stock</strong></TableCell>
            <TableCell><strong>Year</strong></TableCell>
            <TableCell align='right'><strong>Actions</strong></TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {books.map(book => (
            <TableRow key={book._id} hover sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
              <TableCell>
                <Box>
                  <Typography variant="subtitle1" fontWeight="bold">
                    {book.title}
                  </Typography>
                  {book.description && (
                    <Typography variant="body2" color="text.secondary" sx={{ 
                      maxWidth: 200, 
                      overflow: 'hidden', 
                      textOverflow: 'ellipsis', 
                      whiteSpace: 'nowrap' 
                    }}>
                      {book.description}
                    </Typography>
                  )}
                </Box>
              </TableCell>
              
              <TableCell>
                <Typography variant="body1">
                  {book.author}
                </Typography>
              </TableCell>
              
              <TableCell>
                <Chip 
                  label={book.genre} 
                  size="small" 
                  variant="outlined" 
                  color="primary"
                />
              </TableCell>
              
              <TableCell>
                <Typography variant="body1" fontWeight="medium">
                  ${parseFloat(book.price).toFixed(2)}
                </Typography>
              </TableCell>
              
              <TableCell>
                <Chip 
                  label={book.stock} 
                  color={getStockColor(book.stock)}
                  variant={getStockVariant(book.stock)}
                  size="small"
                />
              </TableCell>
              
              <TableCell>
                <Typography variant="body2">
                  {book.publishedYear || '-'}
                </Typography>
              </TableCell>
              
              <TableCell align='right'>
                <Tooltip title="Edit Book">
                  <IconButton 
                    onClick={() => onEdit(book)}
                    color="primary"
                    size="small"
                  >
                    <EditIcon />
                  </IconButton>
                </Tooltip>
                
                <Tooltip title="Delete Book">
                  <IconButton 
                    onClick={() => onDelete(book)}
                    color="error"
                    size="small"
                  >
                    <DeleteIcon />
                  </IconButton>
                </Tooltip>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  )
}
// ... your BookTable code ...
export default BookTable;