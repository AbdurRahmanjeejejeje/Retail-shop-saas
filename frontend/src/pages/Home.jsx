import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  TextField,
  Card,
  Grid,
  CircularProgress,
  Alert,
} from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { submitFormToAppScript } from '../services/api';

function Home({ onLogin }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess(false);

    try {
      const result = await submitFormToAppScript(formData);
      if (result.success) {
        setSuccess(true);
        onLogin(formData);
        setFormData({ name: '', email: '', phone: '' });
        setTimeout(() => {
          window.location.href = '/dashboard';
        }, 2000);
      } else {
        setError('Failed to submit form. Please try again.');
      }
    } catch (err) {
      setError(err.message || 'An error occurred. Please try again.');
      console.error('Form submission error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', background: '#f8f9ff' }}>
      {/* Hero Section */}
      <Box
        sx={{
          background: 'linear-gradient(90deg, #f8f9ff 0%, #f8f9ff 100%)',
          py: { xs: 8, md: 12 },
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={6}>
              <Box sx={{ mb: 3 }}>
                <Box
                  sx={{
                    background: 'rgba(0, 108, 73, 0.1)',
                    borderRadius: '9999px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 1,
                    px: 2,
                    py: 0.75,
                    mb: 3,
                  }}
                >
                  <CheckCircleIcon
                    sx={{ fontSize: 16, color: '#006c49' }}
                  />
                  <Typography
                    sx={{
                      fontSize: '12px',
                      fontWeight: 600,
                      color: '#006c49',
                      letterSpacing: '0.6px',
                    }}
                  >
                    Trusted by 10,000+ Shop Owners
                  </Typography>
                </Box>
              </Box>

              <Typography
                variant="h1"
                sx={{
                  mb: 3,
                  color: '#0b1c30',
                }}
              >
                Run Your Retail Shop{' '}
                <Box component="span" sx={{ color: '#006c49' }}>
                  Smarter
                </Box>
                , Not Harder
              </Typography>

              <Typography
                variant="body1"
                sx={{
                  mb: 4,
                  color: '#3c4a42',
                }}
              >
                A simple system to manage sales, stock, and credit customers
                without Excel confusion or messy notebooks. Track everything
                from sales to profit in one place designed for small shop
                owners.
              </Typography>

              <Box sx={{ display: 'flex', gap: 2, mb: 4 }}>
                <Button
                  variant="contained"
                  sx={{
                    background: '#006c49',
                    color: 'white',
                    px: 4,
                    py: 2.25,
                    borderRadius: '12px',
                    textTransform: 'none',
                    fontWeight: 700,
                    fontSize: '14px',
                    '&:hover': { background: '#065f46' },
                  }}
                  onClick={() => document.getElementById('form-section')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Start Free Trial
                </Button>
                <Button
                  variant="outlined"
                  sx={{
                    borderColor: '#bbcabf',
                    color: '#0b1c30',
                    px: 4,
                    py: 2,
                    borderRadius: '12px',
                    textTransform: 'none',
                    fontWeight: 700,
                    '&:hover': { borderColor: '#006c49' },
                  }}
                >
                  See Demo Dashboard
                </Button>
              </Box>
            </Grid>

            <Grid item xs={12} md={6}>
              <Card
                sx={{
                  background: 'white',
                  border: '1px solid rgba(187, 202, 191, 0.3)',
                  borderRadius: '32px',
                  boxShadow: '0px 25px 50px -12px rgba(0, 0, 0, 0.25)',
                  p: 2,
                  aspectRatio: '4/3',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#ccc',
                }}
              >
                <Typography>Dashboard Preview</Typography>
              </Card>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Form Section */}
      <Box id="form-section" sx={{ py: { xs: 8, md: 12 } }}>
        <Container maxWidth="lg">
          <Card
            sx={{
              background: 'white',
              borderRadius: '32px',
              boxShadow: '0px 25px 50px -12px rgba(0, 0, 0, 0.25)',
              overflow: 'hidden',
            }}
          >
            <Grid container>
              <Grid item xs={12} md={6} sx={{ p: { xs: 4, md: 8 } }}>
                <Typography variant="h2" sx={{ mb: 2, color: '#0b1c30' }}>
                  Start Managing Your
                </Typography>
                <Typography variant="h2" sx={{ mb: 3, color: '#0b1c30' }}>
                  Shop Smarter Today
                </Typography>

                <Typography
                  sx={{
                    mb: 3,
                    color: '#3c4a42',
                    fontSize: '18px',
                    lineHeight: '28px',
                  }}
                >
                  Join thousands of shop owners who saved an average of 15
                  hours a week using our simple system.
                </Typography>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  {['No technical skills required', 'Works on phone, tablet, or PC', 'Data backed up daily in the cloud'].map(
                    (item, idx) => (
                      <Box
                        key={idx}
                        sx={{ display: 'flex', gap: 1.5, alignItems: 'center' }}
                      >
                        <CheckCircleIcon
                          sx={{
                            color: '#10b981',
                            fontSize: 20,
                            flexShrink: 0,
                          }}
                        />
                        <Typography sx={{ color: '#3c4a42' }}>
                          {item}
                        </Typography>
                      </Box>
                    )
                  )}
                </Box>
              </Grid>

              <Grid
                item
                xs={12}
                md={6}
                sx={{
                  background: '#eff4ff',
                  p: { xs: 4, md: 8 },
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                }}
              >
                {success && (
                  <Alert severity="success" sx={{ mb: 2 }}>
                    Success! Redirecting to dashboard...
                  </Alert>
                )}
                {error && (
                  <Alert severity="error" sx={{ mb: 2 }}>
                    {error}
                  </Alert>
                )}

                <form onSubmit={handleSubmit}>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <Box>
                      <Typography
                        sx={{
                          fontSize: '14px',
                          fontWeight: 500,
                          color: '#0b1c30',
                          mb: 1,
                          letterSpacing: '0.28px',
                        }}
                      >
                        Full Name
                      </Typography>
                      <TextField
                        fullWidth
                        name="name"
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        variant="outlined"
                        size="medium"
                        disabled={loading}
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            background: 'white',
                            borderRadius: '8px',
                          },
                        }}
                      />
                    </Box>

                    <Box>
                      <Typography
                        sx={{
                          fontSize: '14px',
                          fontWeight: 500,
                          color: '#0b1c30',
                          mb: 1,
                          letterSpacing: '0.28px',
                        }}
                      >
                        Email Address
                      </Typography>
                      <TextField
                        fullWidth
                        name="email"
                        type="email"
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        variant="outlined"
                        size="medium"
                        disabled={loading}
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            background: 'white',
                            borderRadius: '8px',
                          },
                        }}
                      />
                    </Box>

                    <Box>
                      <Typography
                        sx={{
                          fontSize: '14px',
                          fontWeight: 500,
                          color: '#0b1c30',
                          mb: 1,
                          letterSpacing: '0.28px',
                        }}
                      >
                        Phone Number
                      </Typography>
                      <TextField
                        fullWidth
                        name="phone"
                        type="tel"
                        placeholder="+1 (555) 000-0000"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        variant="outlined"
                        size="medium"
                        disabled={loading}
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            background: 'white',
                            borderRadius: '8px',
                          },
                        }}
                      />
                    </Box>

                    <Button
                      fullWidth
                      variant="contained"
                      type="submit"
                      disabled={loading}
                      sx={{
                        background: '#006c49',
                        color: 'white',
                        py: 2,
                        mt: 2,
                        borderRadius: '12px',
                        textTransform: 'none',
                        fontWeight: 700,
                        fontSize: '24px',
                        '&:hover': { background: '#065f46' },
                      }}
                    >
                      {loading ? (
                        <CircularProgress size={24} color="inherit" />
                      ) : (
                        'Get My Shop System'
                      )}
                    </Button>

                    <Typography
                      sx={{
                        fontSize: '12px',
                        fontWeight: 600,
                        color: '#3c4a42',
                        textAlign: 'center',
                        letterSpacing: '0.6px',
                      }}
                    >
                      No spam. No hidden fees.
                    </Typography>
                  </Box>
                </form>
              </Grid>
            </Grid>
          </Card>
        </Container>
      </Box>
    </Box>
  );
}

export default Home;
