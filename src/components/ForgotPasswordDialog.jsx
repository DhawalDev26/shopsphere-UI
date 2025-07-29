// src/components/ForgotPasswordDialog.jsx
import React, { useState } from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  Button, TextField, Alert
} from '@mui/material';
import axios from 'axios';

const ForgotPasswordDialog = ({ open, onClose }) => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSendLink = async () => {
    setMessage('');
    setError('');
    try {
      const res = await axios.post(`http://localhost:8081/auth/forgetpasswordlink`, null, {
        params: { sendTo: email.trim() }
      });
      setMessage(res.data.message || "Reset link sent!");
    } catch (err) {
      setError(err.response?.data?.message || "Error sending reset link.");
    }
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Reset Password</DialogTitle>
      <DialogContent>
        {message && <Alert severity="success" sx={{ mb: 2 }}>{message}</Alert>}
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        <TextField
          autoFocus
          margin="dense"
          label="Email Address"
          type="email"
          fullWidth
          variant="standard"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={handleSendLink} disabled={!email}>Send Link</Button>
      </DialogActions>
    </Dialog>
  );
};

export default ForgotPasswordDialog;
