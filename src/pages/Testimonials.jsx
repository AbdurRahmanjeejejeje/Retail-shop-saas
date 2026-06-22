import React from 'react';
import { Box, Container, Typography, Card, Grid, Avatar } from '@mui/material';

const testimonials = [
  {
    name: 'Sarah Mitchell',
    role: 'Boutique Owner',
    avatar: 'SM',
    quote:
      'I used to spend 2 hours every night calculating profit. Now it takes 2 seconds. This system changed my life!',
  },
  {
    name: 'David Chen',
    role: 'Electronics Shop',
    avatar: 'DC',
    quote:
      'The credit tracking feature is amazing. I recovered $500 in old debts just by sending the automated reminders.',
  },
  {
    name: 'Samuel Okafor',
    role: 'Stationery Mart',
    avatar: 'SO',
    quote:
      'Even for someone like me who isn\'t good with computers, this was very easy to learn. No more notebooks!',
  },
  {
    name: 'Priya Sharma',
    role: 'Grocery Owner',
    avatar: 'PS',
    quote:
      'I can check my shop sales from home while I\'m with my kids. The peace of mind is priceless.',
  },
];

function Testimonials() {
  return (
    <Box sx={{ background: '#f8f9ff', py: { xs: 6, md: 12 }, minHeight: '100vh' }}>
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', mb: 8 }}>
          <Typography variant="h2" sx={{ color: '#0b1c30' }}>
            What Shop Owners Say
          </Typography>
        </Box>

        <Grid container spacing={3}>
          {testimonials.map((testimonial, idx) => (
            <Grid item xs={12} sm={6} md={3} key={idx}>
              <Card
                sx={{
                  p: 4,
                  background: 'white',
                  border: '1px solid rgba(187, 202, 191, 0.1)',
                  boxShadow: '0px 1px 1px rgba(0, 0, 0, 0.05)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 3,
                  height: '100%',
                }}
              >
                <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                  <Avatar
                    sx={{
                      background: '#e5eeff',
                      color: '#0b1c30',
                      fontWeight: 700,
                      width: 48,
                      height: 48,
                    }}
                  >
                    {testimonial.avatar}
                  </Avatar>
                  <Box>
                    <Typography
                      sx={{
                        fontWeight: 700,
                        fontSize: '14px',
                        color: '#0b1c30',
                        letterSpacing: '0.28px',
                      }}
                    >
                      {testimonial.name}
                    </Typography>
                    <Typography
                      sx={{
                        fontWeight: 600,
                        fontSize: '12px',
                        color: '#3c4a42',
                        letterSpacing: '0.6px',
                      }}
                    >
                      {testimonial.role}
                    </Typography>
                  </Box>
                </Box>

                <Typography
                  sx={{
                    fontSize: '16px',
                    color: '#3c4a42',
                    lineHeight: '24px',
                    fontStyle: 'italic',
                  }}
                >
                  "{testimonial.quote}"
                </Typography>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

export default Testimonials;
