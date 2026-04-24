'use client';

import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Badge from '@mui/material/Badge';
import NotificationsIcon from '@mui/icons-material/Notifications';
import { NavbarProps } from '@/types/layout';

export default function Navbar({ onMenuClick }: NavbarProps) {
  return (
    <AppBar position="fixed" sx={{ zIndex: 1300 }}>
      <Toolbar sx={{ justifyContent: 'space-between', py: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <IconButton
            onClick={onMenuClick}
            sx={{ 
              mr: 2,
              color: 'text.primary',
              '&:hover': {
                backgroundColor: 'rgba(45, 55, 72, 0.04)',
              },
            }}
          >
            <MenuIcon />
          </IconButton>
          <Typography 
            variant="h6" 
            sx={{ 
              fontWeight: 600,
              color: 'text.primary',
              letterSpacing: '-0.025em',
            }}
          >
            Dashboard
          </Typography>
        </Box>
        
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <IconButton 
            sx={{
              color: 'text.secondary',
              '&:hover': {
                backgroundColor: 'rgba(45, 55, 72, 0.04)',
              },
            }}
          >
            <Badge badgeContent={3} color="error" sx={{ '& .MuiBadge-badge': { fontSize: '0.625rem' } }}>
              <NotificationsIcon fontSize="small" />
            </Badge>
          </IconButton>
          <Avatar 
            sx={{ 
              width: 32, 
              height: 32,
              bgcolor: 'primary.main',
              fontSize: '0.875rem',
              fontWeight: 600,
            }}
          >
            HJ
          </Avatar>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
