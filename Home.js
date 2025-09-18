import React from 'react';
import { Container, Typography, Box } from '@mui/material';

const Home = () => {
  return (
    <Container maxWidth="lg">
      <Box sx={{ mt: 4, mb: 4, textAlign: 'center' }}>
        <Typography variant="h2" component="h1" gutterBottom>
          Welcome to Agri-Connect
        </Typography>
        <Typography variant="h5" component="h2" gutterBottom>
          Connecting Farmers, Quality Checkers, and Buyers
        </Typography>
        <Typography variant="body1">
          An agricultural marketplace with disease identification and multi-language support.
        </Typography>
      </Box>
    </Container>
  );
};

export default Home;