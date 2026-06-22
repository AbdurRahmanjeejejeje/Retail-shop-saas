import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Card,
  Grid,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Button,
} from '@mui/material';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import StorageIcon from '@mui/icons-material/Storage';
import AssignmentIcon from '@mui/icons-material/Assignment';
import BarChartIcon from '@mui/icons-material/BarChart';
import { useNavigate } from 'react-router-dom';

function Dashboard({ user }) {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    dailyProfit: 5240,
    totalSales: 24580,
    inventory: 1245,
    creditCustomers: 32,
  });

  useEffect(() => {
    if (!user) {
      navigate('/');
    }
  }, [user, navigate]);

  const StatCard = ({ icon: Icon, label, value, trend }) => (
    <Card
      sx={{
        p: 3,
        background: 'white',
        border: '1px solid rgba(187, 202, 191, 0.2)',
        boxShadow: '0px 1px 1px rgba(0, 0, 0, 0.05)',
      }}
    >
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
        <Box
          sx={{
            background: 'rgba(0, 108, 73, 0.05)',
            borderRadius: '8px',
            width: 48,
            height: 48,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Icon sx={{ color: '#006c49', fontSize: 24 }} />
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          <TrendingUpIcon sx={{ color: '#10b981', fontSize: 18 }} />
          <Typography sx={{ color: '#10b981', fontSize: '12px', fontWeight: 600 }}>
            {trend}%
          </Typography>
        </Box>
      </Box>
      <Typography
        sx={{
          color: '#3c4a42',
          fontSize: '12px',
          fontWeight: 600,
          letterSpacing: '0.6px',
          mb: 1,
        }}
      >
        {label}
      </Typography>
      <Typography
        sx={{
          color: '#0b1c30',
          fontSize: '32px',
          fontWeight: 700,
        }}
      >
        {value}
      </Typography>
    </Card>
  );

  if (!user) {
    return null;
  }

  return (
    <Box sx={{ background: '#f8f9ff', py: 6, minHeight: '100vh' }}>
      <Container maxWidth="lg">
        {/* Welcome Section */}
        <Box sx={{ mb: 6 }}>
          <Typography variant="h2" sx={{ mb: 1, color: '#0b1c30' }}>
            Welcome back, {user.name?.split(' ')[0]}!
          </Typography>
          <Typography sx={{ color: '#3c4a42', fontSize: '16px' }}>
            Here's what's happening with your shop today.
          </Typography>
        </Box>

        {/* Stats Grid */}
        <Grid container spacing={3} sx={{ mb: 6 }}>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard
              icon={BarChartIcon}
              label="Today's Profit"
              value={`₹${stats.dailyProfit}`}
              trend={12}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard
              icon={TrendingUpIcon}
              label="Total Sales"
              value={`₹${stats.totalSales}`}
              trend={8}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard
              icon={StorageIcon}
              label="Stock Items"
              value={stats.inventory}
              trend={-3}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard
              icon={AssignmentIcon}
              label="Credit Customers"
              value={stats.creditCustomers}
              trend={5}
            />
          </Grid>
        </Grid>

        {/* Features Overview */}
        <Card
          sx={{
            p: 4,
            background: 'white',
            border: '1px solid rgba(187, 202, 191, 0.2)',
            boxShadow: '0px 1px 1px rgba(0, 0, 0, 0.05)',
          }}
        >
          <Typography variant="h3" sx={{ mb: 4, color: '#0b1c30' }}>
            Quick Actions
          </Typography>

          <Grid container spacing={2}>
            <Grid item xs={12} sm={6} md={3}>
              <Button
                fullWidth
                variant="contained"
                sx={{
                  background: '#006c49',
                  color: 'white',
                  py: 2,
                  textTransform: 'none',
                  fontWeight: 600,
                  '&:hover': { background: '#065f46' },
                }}
              >
                Record Sale
              </Button>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Button
                fullWidth
                variant="outlined"
                sx={{
                  borderColor: '#006c49',
                  color: '#006c49',
                  py: 2,
                  textTransform: 'none',
                  fontWeight: 600,
                  '&:hover': { background: 'rgba(0, 108, 73, 0.05)' },
                }}
              >
                Manage Stock
              </Button>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Button
                fullWidth
                variant="outlined"
                sx={{
                  borderColor: '#006c49',
                  color: '#006c49',
                  py: 2,
                  textTransform: 'none',
                  fontWeight: 600,
                  '&:hover': { background: 'rgba(0, 108, 73, 0.05)' },
                }}
              >
                Credit Tracking
              </Button>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Button
                fullWidth
                variant="outlined"
                sx={{
                  borderColor: '#006c49',
                  color: '#006c49',
                  py: 2,
                  textTransform: 'none',
                  fontWeight: 600,
                  '&:hover': { background: 'rgba(0, 108, 73, 0.05)' },
                }}
              >
                View Reports
              </Button>
            </Grid>
          </Grid>
        </Card>
      </Container>
    </Box>
  );
}

export default Dashboard;
