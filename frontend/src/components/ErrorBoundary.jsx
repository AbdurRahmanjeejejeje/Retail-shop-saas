import React from 'react';
import { Box, Container, Typography, Button } from '@mui/material';
import { logError } from '../services/api';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    // Log error for monitoring
    logError(
      'React Error Boundary caught an error',
      error,
      'error'
    );
    console.error('Error details:', errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      return (
        <Box
          sx={{
            background: '#f8f9ff',
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Container maxWidth="sm">
            <Box sx={{ textAlign: 'center' }}>
              <Typography variant="h2" sx={{ mb: 2, color: '#0b1c30' }}>
                Oops! Something went wrong
              </Typography>
              <Typography
                sx={{
                  color: '#3c4a42',
                  mb: 4,
                  fontSize: '16px',
                  lineHeight: '24px',
                }}
              >
                We encountered an unexpected error. Our team has been notified and is
                working on a fix. Please try again.
              </Typography>

              {process.env.NODE_ENV === 'development' && this.state.error && (
                <Box
                  sx={{
                    background: '#fff3cd',
                    p: 2,
                    borderRadius: '8px',
                    mb: 4,
                    textAlign: 'left',
                    overflowX: 'auto',
                  }}
                >
                  <Typography
                    sx={{
                      fontFamily: 'monospace',
                      fontSize: '12px',
                      color: '#856404',
                    }}
                  >
                    {this.state.error.toString()}
                  </Typography>
                </Box>
              )}

              <Button
                variant="contained"
                sx={{
                  background: '#006c49',
                  color: 'white',
                  px: 4,
                  py: 1.5,
                  textTransform: 'none',
                  fontWeight: 600,
                  '&:hover': { background: '#065f46' },
                }}
                onClick={this.handleReset}
              >
                Go Back Home
              </Button>
            </Box>
          </Container>
        </Box>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
