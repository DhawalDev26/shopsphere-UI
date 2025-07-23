import React from 'react';
import { Typography, Box } from '@mui/material';

const VendorDashboard = () => {
  return (
    <Box sx={{ mt: 4, p: 4 }}>
      <Typography variant="h4" gutterBottom>
        Vendor Dashboard
      </Typography>
      <Typography>
        Manage your products, inventory and view sales reports.
      </Typography>
    </Box>
  );
};

export default VendorDashboard;
