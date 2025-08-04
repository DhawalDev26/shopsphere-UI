import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  Container, TextField, Button, Typography, Box, Alert
} from '@mui/material';
import { useSearchParams } from 'react-router-dom';

const VendorRegister = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');

  const [form, setForm] = useState({
    email: '',
    password: '',
    firstName: '',
    lastName: '',
    phone: '',
    gender: '',
    address: '',
    companyName: '',
    gstNumber: '',
    roleIds: [2], // ROLE_VENDOR
    token: '' // ✅ Required for backend
  });

  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [tokenValidated, setTokenValidated] = useState(false);
  const [loading, setLoading] = useState(true);

  // ✅ Validate token on mount
  useEffect(() => {
    const validateToken = async () => {
      try {
        const res = await axios.get(`http://localhost:8081/auth/vendors/validate-invitation?token=${token}`);
        const email = res.data?.data;

        setForm(prev => ({
          ...prev,
          email,
          token // ✅ Set token in form as well
        }));
        setTokenValidated(true);
        setError('');
      } catch (err) {
        setError(err.response?.data?.message || 'Invalid or expired token.');
        setTokenValidated(false);
      } finally {
        setLoading(false);
      }
    };

    if (token) validateToken();
    else {
      setError("No token provided.");
      setLoading(false);
    }
  }, [token]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:8081/auth/vendorsregister', form);
      const { status, message, body } = res.data;

      if (status === 'CREATED') {
        setSuccess(true);
        setError('');
      } else if (status === 'BAD_REQUEST' || status === 'FOUND') {
        setError(message || 'Registration failed.');
        setSuccess(false);
      } else {
        setError('Something went wrong. Please try again.');
        setSuccess(false);
      }
    } catch (err) {
      // Catch actual request/connection errors
      setError('Server not reachable. Please try again later.');
      setSuccess(false);
    }
  };

  return (
    <Container maxWidth="sm">
      <Box mt={5} p={4} boxShadow={3} borderRadius={2} bgcolor="#fff">
        <Typography variant="h5" mb={3}>Vendor Registration - ShopSphere</Typography>

        {loading && <Alert severity="info">Validating token...</Alert>}
        {success && <Alert severity="success">Registration successful!</Alert>}
        {error && <Alert severity="error">{error}</Alert>}

        {tokenValidated && !success && (
          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              margin="normal"
            />
            <TextField fullWidth label="Password" name="password" type="password" value={form.password} onChange={handleChange} required margin="normal" />
            <TextField fullWidth label="First Name" name="firstName" value={form.firstName} onChange={handleChange} required margin="normal" />
            <TextField fullWidth label="Last Name" name="lastName" value={form.lastName} onChange={handleChange} required margin="normal" />
            <TextField fullWidth label="Phone" name="phone" value={form.phone} onChange={handleChange} required margin="normal" />
            <TextField fullWidth label="Gender" name="gender" value={form.gender} onChange={handleChange} margin="normal" />
            <TextField fullWidth label="Address" name="address" value={form.address} onChange={handleChange} margin="normal" />
            <TextField fullWidth label="Company Name" name="companyName" value={form.companyName} onChange={handleChange} margin="normal" />
            <TextField fullWidth label="GST Number" name="gstNumber" value={form.gstNumber} onChange={handleChange} margin="normal" />

            <Button fullWidth type="submit" variant="contained" sx={{ mt: 3 }}>Register</Button>
          </form>
        )}
      </Box>
    </Container>
  );
};

export default VendorRegister;
