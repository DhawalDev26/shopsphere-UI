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

  const token = localStorage.getItem('token');
  const decode = token ? jwtDecode(token) : {};
  const name = decode.name || 'User';
  const email = decode.sub || 'user@example.com';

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
          <Avatar alt={name} src="/default-avatar.png" /> {/* Replace with image if available */}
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
