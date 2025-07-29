import React, { useState } from 'react';
import {
  Container,
  Box,
  TextField,
  Button,
  Typography,
  Alert,
  Link,
} from '@mui/material';
import axios, { HttpStatusCode } from 'axios';
import { jwtDecode } from 'jwt-decode';
import { useNavigate } from 'react-router-dom';
import ForgotPasswordDialog from '../components/ForgotPasswordDialog';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [openForgot, setOpenForgot] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    try {
      const res = await axios.post('http://localhost:8081/auth/login', {
        email: formData.email.trim(),
        password: formData.password.trim(),
      });

      const token = res.data.body;
      if (!token) {
        setError('Invalid credentials');
        return;
      }

      localStorage.setItem('token', token);
      setMessage('Login Successful');

      const decode = jwtDecode(token);
      const role = decode.roles?.[0]?.name;

      setTimeout(() => {
        if (role === 'CUSTOMER') {
          navigate('/customer/dashboard');
        } else if (role === 'ADMIN') {
          navigate('/vendor/dashboard');
        } else if (role === 'SUPERADMIN') {
          navigate('/superadmin/dashboard');
        } else {
          navigate('/');
        }
      }, 1000);

    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    }
  };

  return (
    <Container maxWidth="sm">
      <Box sx={{ mt: 6, p: 4, boxShadow: 3, borderRadius: 2 }}>
        <Typography variant="h5" gutterBottom>
          Login
        </Typography>

        {message && <Alert severity="success" sx={{ mb: 2 }}>{message}</Alert>}
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            sx={{ mb: 2 }}
            required
          />
          <TextField
            fullWidth
            label="Password"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            sx={{ mb: 3 }}
            required
          />
          <Button variant="contained" color="primary" type="submit" fullWidth>
            Login
          </Button>
        </form>

        <Box textAlign="right" sx={{ mt: 1 }}>
          <Link component="button" variant="body2" onClick={() => setOpenForgot(true)}>
            Forgot Password?
          </Link>
        </Box>
      </Box>

      <ForgotPasswordDialog open={openForgot} onClose={() => setOpenForgot(false)} />
    </Container>
  );
};

export default Login;
