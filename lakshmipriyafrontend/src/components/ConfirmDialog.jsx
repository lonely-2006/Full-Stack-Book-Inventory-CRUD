import React from 'react'
import { 
  Dialog, 
  DialogTitle, 
  DialogContent, 
  DialogActions, 
  Button, 
  Typography,
  Box,
  Alert
} from '@mui/material'
import { Delete as DeleteIcon, Cancel as CancelIcon, Warning as WarningIcon } from '@mui/icons-material'

function ConfirmDialog({ 
  open, 
  title = 'Confirm Deletion', 
  children, 
  onClose, 
  onConfirm,
  confirmText = 'Delete',
  loading = false
}) {
  return (
    <Dialog 
      open={open} 
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        elevation: 3,
        sx: { borderRadius: 2 }
      }}
    >
      <DialogTitle sx={{ 
        bgcolor: 'error.light', 
        color: 'error.contrastText',
        display: 'flex',
        alignItems: 'center',
        gap: 1
      }}>
        <WarningIcon />
        {title}
      </DialogTitle>
      
      <DialogContent sx={{ pt: 3 }}>
        <Alert severity="warning" sx={{ mb: 2 }}>
          This action cannot be undone. Please confirm your decision.
        </Alert>
        
        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
          <WarningIcon color="warning" sx={{ mt: 0.5 }} />
          <Typography variant="body1">
            {children}
          </Typography>
        </Box>
      </DialogContent>

      <DialogActions sx={{ p: 3, gap: 1 }}>
        <Button 
          onClick={onClose} 
          startIcon={<CancelIcon />}
          variant="outlined"
          disabled={loading}
          sx={{ minWidth: 100 }}
        >
          Cancel
        </Button>
        <Button 
          onClick={onConfirm} 
          variant="contained" 
          color="error"
          startIcon={<DeleteIcon />}
          disabled={loading}
          sx={{ minWidth: 120 }}
        >
          {loading ? 'Deleting...' : confirmText}
        </Button>
      </DialogActions>
    </Dialog>
  )
}
// ... your ConfirmDialog code ...
export default ConfirmDialog;