// src/pages/EditUserProfile.jsx

import React, { useEffect, useState } from 'react';
import {
  Box,
  TextField,
  Button,
  Typography,
  MenuItem,
  Card,
  CardContent,
  CircularProgress,
} from '@mui/material';
import axios from 'axios';
import { jwtDecode } from 'jwt-decode';
import dayjs from 'dayjs';

const genderOptions = ['Male', 'Female', 'Other'];

const EditUserProfile = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    gender: '',
    address: '',
    profileImageUrl: '',
    dob: '',
  });

  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState('');

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem('token');
      if (!token) return;

      try {
        const decoded = jwtDecode(token);
        const id = decoded.userId;

        const response = await axios.get('http://localhost:8081/user/getbyid', {
          params: { id },
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const user = response.data.body;
        setEmail(user.email); // Needed for PATCH
        setFormData({
          firstName: user.firstName || '',
          lastName: user.lastName || '',
          phone: user.phone || '',
          gender: user.gender || '',
          address: user.address || '',
          profileImageUrl: user.profileImageUrl || '',
          dob: user.dob || '',
        });
      } catch (err) {
        console.error('Failed to load user', err);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');

    try {
      await axios.patch(`http://localhost:8081/user/update`, formData, {
        params: { email },
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert('Profile updated successfully!');
    } catch (err) {
      console.error('Failed to update profile', err);
      alert('Something went wrong.');
    }
  };

  if (loading) {
    return (
      <Box textAlign="center" mt={5}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box maxWidth="600px" mx="auto" mt={4}>
      <Card>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            Edit Profile
          </Typography>
          <form onSubmit={handleSubmit}>
            <TextField
              name="firstName"
              label="First Name"
              fullWidth
              margin="normal"
              value={formData.firstName}
              onChange={handleChange}
            />
            <TextField
              name="lastName"
              label="Last Name"
              fullWidth
              margin="normal"
              value={formData.lastName}
              onChange={handleChange}
            />
            <TextField
              name="phone"
              label="Phone"
              fullWidth
              margin="normal"
              value={formData.phone}
              onChange={handleChange}
            />
            <TextField
              name="gender"
              label="Gender"
              fullWidth
              margin="normal"
              select
              value={formData.gender}
              onChange={handleChange}
            >
              {genderOptions.map((option) => (
                <MenuItem key={option} value={option}>{option}</MenuItem>
              ))}
            </TextField>
            <TextField
              name="dob"
              label="Date of Birth"
              type="date"
              fullWidth
              margin="normal"
              InputLabelProps={{ shrink: true }}
              value={formData.dob}
              onChange={handleChange}
            />
            <TextField
              name="address"
              label="Address"
              fullWidth
              margin="normal"
              value={formData.address}
              onChange={handleChange}
            />
            <TextField
              name="profileImageUrl"
              label="Profile Image URL"
              fullWidth
              margin="normal"
              value={formData.profileImageUrl}
              onChange={handleChange}
            />
            <Button type="submit" variant="contained" color="primary" sx={{ mt: 2 }}>
              Save Changes
            </Button>
          </form>
        </CardContent>
      </Card>
    </Box>
  );
};

export default EditUserProfile;
