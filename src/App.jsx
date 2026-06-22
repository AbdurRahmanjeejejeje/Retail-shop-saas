import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Navigation from './components/Navigation';
import Home from './pages/Home';
import Features from './pages/Features';
import Solutions from './pages/Solutions';
import FAQ from './pages/FAQ';
import Testimonials from './pages/Testimonials';
import Dashboard from './pages/Dashboard';
import Settings from './pages/Settings';
import ErrorBoundary from './components/ErrorBoundary';

const theme = createTheme({
  palette: {
    primary: {
      main: '#006c49',
      light: '#10b981',
      dark: '#065f46',
    },
    secondary: {
      main: '#0b1c30',
      light: '#3c4a42',
    },
    background: {
      default: '#f8f9ff',
      paper: '#ffffff',
    },
    success: {
      main: '#10b981',
    },
    error: {
      main: '#ef4444',
    },
  },
  typography: {
    fontFamily: ['Geist', 'Inter', 'sans-serif'].join(','),
    h1: {
      fontWeight: 700,
      fontSize: '64px',
      lineHeight: '80px',
      letterSpacing: '-1.28px',
    },
    h2: {
      fontWeight: 600,
      fontSize: '36px',
      lineHeight: '44px',
      letterSpacing: '-0.36px',
    },
    h3: {
      fontWeight: 600,
      fontSize: '24px',
      lineHeight: '32px',
    },
    body1: {
      fontSize: '18px',
      lineHeight: '28px',
    },
    body2: {
      fontSize: '16px',
      lineHeight: '24px',
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 600,
          borderRadius: '12px',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: '16px',
          boxShadow: '0px 1px 1px rgba(0, 0, 0, 0.05)',
        },
      },
    },
  },
});

function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Check if user is logged in (from localStorage)
    const savedUser = localStorage.getItem('simpleRetailUser');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('simpleRetailUser', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('simpleRetailUser');
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <ErrorBoundary>
        <Router>
          <Navigation user={user} onLogout={handleLogout} />
          <main style={{ minHeight: 'calc(100vh - 80px)' }}>
            <Routes>
              <Route path="/" element={<Home onLogin={handleLogin} />} />
              <Route path="/features" element={<Features />} />
              <Route path="/solutions" element={<Solutions />} />
              <Route path="/faq" element={<FAQ />} />
              <Route path="/testimonials" element={<Testimonials />} />
              <Route path="/dashboard" element={<Dashboard user={user} />} />
              <Route path="/settings" element={<Settings user={user} onLogout={handleLogout} />} />
            </Routes>
          </main>
        </Router>
      </ErrorBoundary>
    </ThemeProvider>
  );
}

export default App;
