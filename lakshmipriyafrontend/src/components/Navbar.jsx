import React from 'react'
import { 
  AppBar, 
  Toolbar, 
  Typography, 
  Button, 
  Box, 
  Chip,
  useScrollTrigger,
  Slide
} from '@mui/material'
import { Link as RouterLink, useLocation } from 'react-router-dom'
import { MenuBook as BookIcon, Dashboard as DashboardIcon, Add as AddIcon } from '@mui/icons-material'

// Hide app bar on scroll
function HideOnScroll(props) {
  const { children } = props;
  const trigger = useScrollTrigger();

  return (
    <Slide appear={false} direction="down" in={!trigger}>
      {children}
    </Slide>
  );
}

function Navbar() {
  const location = useLocation()

  return (
    <HideOnScroll>
      <AppBar position="sticky" elevation={3} sx={{ bgcolor: 'primary.main' }}>
        <Toolbar>
          <BookIcon sx={{ mr: 2, fontSize: 32 }} />
          
          <Typography 
            variant="h5" 
            component={RouterLink} 
            to='/' 
            sx={{ 
              textDecoration: 'none', 
              color: 'inherit', 
              mr: 2,
              fontWeight: 'bold',
              flexGrow: { xs: 1, sm: 0 }
            }}
          >
            Lakshmipriya's Book Inventory
          </Typography>
          
          <Box sx={{ flexGrow: 1 }} />
          
          <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
            <Chip 
              label="MERN Stack" 
              size="small" 
              variant="outlined" 
              sx={{ color: 'white', borderColor: 'white' }}
            />
            
            <Button 
              color="inherit" 
              component={RouterLink} 
              to='/'
              startIcon={<DashboardIcon />}
              variant={location.pathname === '/' ? "outlined" : "text"}
              sx={{ 
                borderRadius: 2,
                px: 2
              }}
            >
              Dashboard
            </Button>
            
            <Button 
              color="inherit" 
              component={RouterLink} 
              to='/add' 
              startIcon={<AddIcon />}
              variant={location.pathname === '/add' ? "outlined" : "text"}
              sx={{ 
                borderRadius: 2,
                px: 2
              }}
            >
              Add Book
            </Button>
          </Box>
        </Toolbar>
      </AppBar>
    </HideOnScroll>
  )
}
// ... your Navbar code ...
export default Navbar;