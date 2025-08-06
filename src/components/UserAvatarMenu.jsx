import React, { useState } from 'react';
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
import { useNavigate } from 'react-router-dom'; // Add this

const UserAvatarMenu = () => {
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);
  const navigate = useNavigate(); // Hook to navigate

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
  }

  const handleOpen = (event) => setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);

  const handleLogout = () => {
    localStorage.clear();
    // window.location.href = "/login";
    navigate("/login");
  };

  const handleViewProfile = () => {
    console.log("profile clicked");
    // handleClose(); // Close the menu before navigation
    navigate('/profile'); // Navigate to profile page
    // window.location.href = "/login";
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
        <MenuItem onClick={handleViewProfile}>View Profile</MenuItem>
        <MenuItem onClick={handleLogout}>Logout</MenuItem>
      </Menu>
    </Box>
  );
};

export default UserAvatarMenu;

