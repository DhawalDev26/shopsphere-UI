// src/pages/ResetPassword.jsx
import React, { useState, useEffect } from 'react';
import {
  Container, Box, Typography, TextField, Button, Alert
} from '@mui/material';
import { useSearchParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const ResetPassword = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");

  const [email, setEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const navigate = useNavigate();

  useEffect(() => {
    if (token) {
      axios.get(`http://localhost:8081/auth/validate-reset-token?token=${token}`)
        .then(res => setEmail(res.data.body))
        .catch(err => setError(err.response?.data?.message || "Invalid or expired token"));
    }
  }, [token]);

  const handleReset = async () => {
    setMessage('');
    setError('');
    if (newPassword !== confirm) {
      setError("Passwords do not match");
      return;
    }
    try {
      await axios.post(`http://localhost:8081/auth/forgetPassword`, null, {
        params: {
          email,
          newPassword,
          token
        }
      });
      setMessage("Password has been reset. You can login now.");
      setTimeout(() => navigate("/login"), 2000);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to reset password.");
    }
  };

  return (
    <Container maxWidth="sm">
      <Box sx={{ mt: 6, p: 4, boxShadow: 3, borderRadius: 2 }}>
        <Typography variant="h5" gutterBottom>Reset Your Password</Typography>

        {message && <Alert severity="success" sx={{ mb: 2 }}>{message}</Alert>}
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        <TextField
          fullWidth
          label="New Password"
          type="password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          sx={{ mb: 2 }}
        />
        <TextField
          fullWidth
          label="Confirm Password"
          type="password"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          sx={{ mb: 3 }}
        />
        <Button
          fullWidth
          variant="contained"
          color="primary"
          disabled={!newPassword || !confirm}
          onClick={handleReset}
        >
          Reset Password
        </Button>
      </Box>
    </Container>
  );
};

export default ResetPassword;
