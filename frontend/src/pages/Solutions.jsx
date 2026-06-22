import React from 'react';
import { Box, Container, Typography, Card, Grid } from '@mui/material';

const solutions = [
  { title: 'Grocery Shops', icon: '🛒' },
  { title: 'Mobile Shops', icon: '📱' },
  { title: 'Clothing Stores', icon: '👕' },
  { title: 'Stationery Shops', icon: '📝' },
  { title: 'Local Stores', icon: '🏪' },
];

function Solutions() {
  return (
    <Box sx={{ background: '#eff4ff', py: { xs: 6, md: 12 }, minHeight: '100vh' }}>
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', mb: 8 }}>
          <Typography variant="h2" sx={{ mb: 3, color: '#0b1c30' }}>
            Built for Real Small Businesses
          </Typography>
        </Box>

        <Grid container spacing={3} justifyContent="center">
          {solutions.map((solution, idx) => (
            <Grid item xs={12} sm={6} md={2.4} key={idx}>
              <Card
                sx={{
                  p: 4,
                  background: '#f8f9ff',
                  boxShadow: '0px 1px 1px rgba(0, 0, 0, 0.05)',
                  textAlign: 'center',
                  cursor: 'pointer',
                  transition: 'transform 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                  },
                }}
              >
                <Box sx={{ fontSize: '56px', mb: 2 }}>
                  {solution.icon}
                </Box>
                <Typography
                  sx={{
                    fontWeight: 500,
                    fontSize: '14px',
                    color: '#0b1c30',
                    letterSpacing: '0.28px',
                  }}
                >
                  {solution.title}
                </Typography>
              </Card>
            </Grid>
          ))}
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

export default Solutions;
