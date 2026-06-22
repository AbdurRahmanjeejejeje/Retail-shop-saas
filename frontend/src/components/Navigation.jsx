import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Button,
  Box,
  Container,
  Menu,
  MenuItem,
  Avatar,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import StorefrontIcon from '@mui/icons-material/Storefront';

function Navigation({ user, onLogout }) {
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState(null);

  const handleMenuOpen = (e) => setAnchorEl(e.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);

  const handleLogout = () => {
    onLogout();
    handleMenuClose();
    navigate('/');
  };

  return (
    <AppBar
      position="sticky"
      sx={{
        background: 'linear-gradient(90deg, rgba(248, 249, 255, 0.95) 0%, rgba(248, 249, 255, 0.95) 100%)',
        backdropFilter: 'blur(6px)',
        boxShadow: '0px 1px 2px rgba(0, 0, 0, 0.05)',
        color: '#0b1c30',
      }}
    >
      <Container maxWidth="lg">
        <Toolbar
          disableGutters
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            py: 1,
          }}
        >
          {/* Logo */}
          <Box
            component={Link}
            to="/"
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              textDecoration: 'none',
              color: 'inherit',
              fontWeight: 700,
              fontSize: '24px',
            }}
          >
            <Box
              sx={{
                background: '#10b981',
                borderRadius: '8px',
                p: 0.8,
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <StorefrontIcon sx={{ color: 'white', fontSize: 24 }} />
            </Box>
            Simple Retail Shop Manager
          </Box>

          {/* Desktop Nav Links */}
          <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 3, flex: 1, ml: 4 }}>
            <Button
              component={Link}
              to="/features"
              sx={{
                color: '#3c4a42',
                textTransform: 'none',
                fontSize: '14px',
                fontWeight: 500,
                '&:hover': { color: '#006c49' },
              }}
            >
              Features
            </Button>
            <Button
              component={Link}
              to="/solutions"
              sx={{
                color: '#3c4a42',
                textTransform: 'none',
                fontSize: '14px',
                fontWeight: 500,
                '&:hover': { color: '#006c49' },
              }}
            >
              Solutions
            </Button>
            <Button
              component={Link}
              to="/faq"
              sx={{
                color: '#3c4a42',
                textTransform: 'none',
                fontSize: '14px',
                fontWeight: 500,
                '&:hover': { color: '#006c49' },
              }}
            >
              FAQ
            </Button>
            <Button
              component={Link}
              to="/testimonials"
              sx={{
                color: '#3c4a42',
                textTransform: 'none',
                fontSize: '14px',
                fontWeight: 500,
                '&:hover': { color: '#006c49' },
              }}
            >
              Testimonials
            </Button>
          </Box>

          {/* Auth Buttons / User Menu */}
          {user ? (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Button
                component={Link}
                to="/dashboard"
                variant="text"
                sx={{ color: '#3c4a42', textTransform: 'none' }}
              >
                Dashboard
              </Button>
              <Avatar
                onClick={handleMenuOpen}
                sx={{
                  background: '#006c49',
                  cursor: 'pointer',
                  width: 40,
                  height: 40,
                }}
              >
                {user.name?.charAt(0).toUpperCase()}
              </Avatar>
              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleMenuClose}
              >
                <MenuItem
                  component={Link}
                  to="/settings"
                  onClick={handleMenuClose}
                >
                  Settings
                </MenuItem>
                <MenuItem onClick={handleLogout}>Logout</MenuItem>
              </Menu>
            </Box>
          ) : (
            <Button
              variant="contained"
              sx={{
                background: '#10b981',
                color: '#00422b',
                textTransform: 'none',
                fontWeight: 700,
                px: 3,
                '&:hover': { background: '#059669' },
              }}
              onClick={() => navigate('/')}
            >
              Start Free Trial
            </Button>
          )}
        </Toolbar>
      </Container>
    </AppBar>
  );
}

export default Navigation;
