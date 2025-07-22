// src/components/Layout.jsx
import React from 'react';
import { Box } from '@mui/material';
import Header from './Header';
import Footer from './Footer';


const Layout = ({ children }) => {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
        width: '100%',
        overflowX: 'hidden', // ✅ Prevent horizontal scroll
      }}
    >
      <Header />
      <Box
        component="main"
        sx={{
          flex: 1,
          px: 4,
          py: 4,
          width: '100%',
          overflowX: 'hidden', // ✅ Ensure no inner overflow
        }}
      >
        {children}
      </Box>
      <Footer />
    </Box>
  );
};

export default Layout;
