// src/components/UserAvatarMenu.jsx
import React, { useState, useEffect } from 'react';
import {
  Avatar,
  Menu,
  MenuItem,
  IconButton,
  Tooltip,
  Typography,
  Box,
  Divider
} from '@mui/material';
import { jwtDecode } from 'jwt-decode';

const UserAvatarMenu = () => {
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  let name = 'User';
  let email = 'user@example.com';

  try {
    const token = localStorage.getItem('token');
    if (token) {
      const decoded = jwtDecode(token);
      name = decoded?.name || 'User';
      email = decoded?.sub || 'user@example.com';
    }
  } catch (err) {
    console.error("Invalid token:", err.message);
    localStorage.removeItem("token");
    // Optional: redirect or show guest menu
  }

  const handleOpen = (event) => setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  return (
    <Box>
      <Tooltip title="Profile">
        <IconButton onClick={handleOpen}>
          <Avatar alt={name} src="/default-avatar.png" />
        </IconButton>
      </Tooltip>
      <Menu anchorEl={anchorEl} open={open} onClose={handleClose}>
        <Box px={2} py={1}>
          <Typography variant="subtitle1">{name}</Typography>
          <Typography variant="body2" color="text.secondary">{email}</Typography>
        </Box>
        <Divider />
        <MenuItem onClick={handleLogout}>Logout</MenuItem>
      </Menu>
    </Box>
  );
};

export default UserAvatarMenu;
