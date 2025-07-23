import React from 'react';
import { Typography, Box } from '@mui/material';

const CustomerDashboard = () => {
  return (
    <Box sx={{ mt: 4, p: 4 }}>
      <Typography variant="h4" gutterBottom>
        Welcome Customer
      </Typography>
      <Typography>
        Browse your products, manage orders and explore deals.
      </Typography>
    </Box>
  );
};

export default CustomerDashboard;
