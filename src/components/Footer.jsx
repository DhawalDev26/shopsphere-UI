import React from 'react';
import { Box, Typography, Link } from '@mui/material';

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        py: 2,
        px: 2,
        mt: 'auto',
        textAlign: 'center',
        backgroundColor: '#f5f5f5',
        borderTop: '1px solid #ddd',
        height: '6vw'
      }}
    >
      <Typography variant="body2" color="text.secondary">
        © {new Date().getFullYear()} ShopSphere. All rights reserved.
      </Typography>
      <Typography variant="body2" color="text.secondary">
        Contact us at <Link href="mailto:support@shopsphere.com">support@shopsphere.com</Link> | 📞 +91-9876543210
      </Typography>
    </Box>
  );
};

export default Footer;
