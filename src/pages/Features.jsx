import React from 'react';
import { Box, Container, Typography, Card, Grid } from '@mui/material';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import StorageIcon from '@mui/icons-material/Storage';
import AssignmentIcon from '@mui/icons-material/Assignment';
import BarChartIcon from '@mui/icons-material/BarChart';

const features = [
  {
    icon: TrendingUpIcon,
    title: 'Sales Tracking',
    description:
      'Record every transaction instantly. Print digital receipts or send them via WhatsApp.',
  },
  {
    icon: StorageIcon,
    title: 'Stock Management',
    description:
      'Get low-stock alerts before you run out. Monitor your inventory levels in real-time.',
  },
  {
    icon: AssignmentIcon,
    title: 'Credit Tracking',
    description:
      'Keep track of who owes you money. Send automated payment reminders easily.',
  },
  {
    icon: BarChartIcon,
    title: 'Daily Profit Reports',
    description:
      'See exactly how much you earned today. No calculations, just clear insights.',
  },
];

function Features() {
  return (
    <Box sx={{ background: '#f8f9ff', py: { xs: 6, md: 12 } }}>
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', mb: 8 }}>
          <Typography variant="h2" sx={{ mb: 2, color: '#0b1c30' }}>
            Everything Your Shop Needs in One Place
          </Typography>
          <Typography
            sx={{
              fontSize: '18px',
              color: '#3c4a42',
              lineHeight: '28px',
              maxWidth: '672px',
              mx: 'auto',
            }}
          >
            Stop juggling notebooks. Our cloud-based system keeps your business
            organized and accessible from anywhere.
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <Grid item xs={12} sm={6} md={3} key={idx}>
                <Card
                  sx={{
                    p: 4,
                    height: '100%',
                    border: '1px solid rgba(187, 202, 191, 0.2)',
                    boxShadow: '0px 1px 1px rgba(0, 0, 0, 0.05)',
                    background: 'white',
                  }}
                >
                  <Box
                    sx={{
                      background: 'rgba(0, 108, 73, 0.05)',
                      borderRadius: '8px',
                      width: 48,
                      height: 48,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mb: 2,
                    }}
                  >
                    <Icon sx={{ color: '#006c49', fontSize: 24 }} />
                  </Box>

                  <Typography
                    variant="h3"
                    sx={{ mb: 2, color: '#0b1c30', fontSize: '24px' }}
                  >
                    {feature.title}
                  </Typography>

                  <Typography sx={{ color: '#3c4a42', fontSize: '16px' }}>
                    {feature.description}
                  </Typography>
                </Card>
              </Grid>
            );
          })}
        </Grid>

        <Box sx={{ textAlign: 'center', mt: 8 }}>
          <Typography
            sx={{
              fontSize: '24px',
              fontWeight: 700,
              color: '#006c49',
            }}
          >
            Simple tools. Real business clarity.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}

export default Features;
