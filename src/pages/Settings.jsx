import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Card,
  TextField,
  Button,
  Alert,
  Grid,
  Divider,
  Switch,
  FormControlLabel,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';

function Settings({ user, onLogout }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
  });
  const [saved, setSaved] = useState(false);
  const [notifications, setNotifications] = useState({
    lowStock: true,
    paymentReminders: true,
    dailyReports: false,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setSaved(false);
  };

  const handleNotificationChange = (key) => {
    setNotifications((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSave = () => {
    // Save to localStorage
    localStorage.setItem('simpleRetailUser', JSON.stringify(formData));
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleLogout = () => {
    onLogout();
    navigate('/');
  };

  return (
    <Box sx={{ background: '#f8f9ff', py: 6, minHeight: '100vh' }}>
      <Container maxWidth="lg">
        <Typography variant="h2" sx={{ mb: 6, color: '#0b1c30' }}>
          Account Settings
        </Typography>

        {saved && (
          <Alert severity="success" sx={{ mb: 4 }}>
            Settings saved successfully!
          </Alert>
        )}

        <Grid container spacing={4}>
          {/* Profile Settings */}
          <Grid item xs={12} md={6}>
            <Card
              sx={{
                p: 4,
                background: 'white',
                border: '1px solid rgba(187, 202, 191, 0.2)',
                boxShadow: '0px 1px 1px rgba(0, 0, 0, 0.05)',
              }}
            >
              <Typography variant="h3" sx={{ mb: 3, color: '#0b1c30' }}>
                Profile Information
              </Typography>

              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mb: 4 }}>
                <Box>
                  <Typography
                    sx={{
                      fontSize: '14px',
                      fontWeight: 500,
                      color: '#0b1c30',
                      mb: 1,
                    }}
                  >
                    Full Name
                  </Typography>
                  <TextField
                    fullWidth
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    variant="outlined"
                    size="medium"
                  />
                </Box>

                <Box>
                  <Typography
                    sx={{
                      fontSize: '14px',
                      fontWeight: 500,
                      color: '#0b1c30',
                      mb: 1,
                    }}
                  >
                    Email Address
                  </Typography>
                  <TextField
                    fullWidth
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    variant="outlined"
                    size="medium"
                  />
                </Box>

                <Box>
                  <Typography
                    sx={{
                      fontSize: '14px',
                      fontWeight: 500,
                      color: '#0b1c30',
                      mb: 1,
                    }}
                  >
                    Phone Number
                  </Typography>
                  <TextField
                    fullWidth
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    variant="outlined"
                    size="medium"
                  />
                </Box>
              </Box>

              <Button
                fullWidth
                variant="contained"
                sx={{
                  background: '#006c49',
                  color: 'white',
                  py: 1.5,
                  textTransform: 'none',
                  fontWeight: 600,
                  '&:hover': { background: '#065f46' },
                }}
                onClick={handleSave}
              >
                Save Changes
              </Button>
            </Card>
          </Grid>

          {/* Notification Settings */}
          <Grid item xs={12} md={6}>
            <Card
              sx={{
                p: 4,
                background: 'white',
                border: '1px solid rgba(187, 202, 191, 0.2)',
                boxShadow: '0px 1px 1px rgba(0, 0, 0, 0.05)',
              }}
            >
              <Typography variant="h3" sx={{ mb: 3, color: '#0b1c30' }}>
                Notifications
              </Typography>

              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mb: 4 }}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={notifications.lowStock}
                      onChange={() => handleNotificationChange('lowStock')}
                    />
                  }
                  label={
                    <Box>
                      <Typography sx={{ fontWeight: 600, color: '#0b1c30' }}>
                        Low Stock Alerts
                      </Typography>
                      <Typography
                        sx={{
                          fontSize: '12px',
                          color: '#3c4a42',
                        }}
                      >
                        Get notified when items are running low
                      </Typography>
                    </Box>
                  }
                />

                <Divider />

                <FormControlLabel
                  control={
                    <Switch
                      checked={notifications.paymentReminders}
                      onChange={() => handleNotificationChange('paymentReminders')}
                    />
                  }
                  label={
                    <Box>
                      <Typography sx={{ fontWeight: 600, color: '#0b1c30' }}>
                        Payment Reminders
                      </Typography>
                      <Typography
                        sx={{
                          fontSize: '12px',
                          color: '#3c4a42',
                        }}
                      >
                        Remind customers about pending payments
                      </Typography>
                    </Box>
                  }
                />

                <Divider />

                <FormControlLabel
                  control={
                    <Switch
                      checked={notifications.dailyReports}
                      onChange={() => handleNotificationChange('dailyReports')}
                    />
                  }
                  label={
                    <Box>
                      <Typography sx={{ fontWeight: 600, color: '#0b1c30' }}>
                        Daily Reports
                      </Typography>
                      <Typography
                        sx={{
                          fontSize: '12px',
                          color: '#3c4a42',
                        }}
                      >
                        Receive daily summary of your shop's performance
                      </Typography>
                    </Box>
                  }
                />
              </Box>
            </Card>
          </Grid>

          {/* Logout */}
          <Grid item xs={12}>
            <Card
              sx={{
                p: 4,
                background: 'white',
                border: '1px solid rgba(187, 202, 191, 0.2)',
                boxShadow: '0px 1px 1px rgba(0, 0, 0, 0.05)',
              }}
            >
              <Typography variant="h3" sx={{ mb: 2, color: '#0b1c30' }}>
                Account
              </Typography>
              <Typography sx={{ color: '#3c4a42', mb: 4, fontSize: '14px' }}>
                Sign out from your account
              </Typography>
              <Button
                variant="outlined"
                sx={{
                  borderColor: '#ef4444',
                  color: '#ef4444',
                  textTransform: 'none',
                  fontWeight: 600,
                  '&:hover': { background: 'rgba(239, 68, 68, 0.05)' },
                }}
                onClick={handleLogout}
              >
                Logout
              </Button>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

export default Settings;
