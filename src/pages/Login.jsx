// import React, { useState } from 'react';
// import {
//   Container,
//   Box,
//   TextField,
//   Button,
//   Typography,
//   Alert
// } from '@mui/material';
// import axios from 'axios';

// const Login = () => {
//   const [formData, setFormData] = useState({
//     email: '',
//     password: ''
//   });
//   const [message, setMessage] = useState('');
//   const [error, setError] = useState('');

//   const handleChange = (e) => {
//     setFormData(prev => ({
//       ...prev,
//       [e.target.name]: e.target.value
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setMessage('');
//     setError('');

//     try {
//       const res = await axios.post('http://localhost:8081/auth/login', {
//         email: formData.email.trim(),
//         password: formData.password.trim()
//       });

//       // Assuming your API returns a success message or token
//       setMessage('Login successful');
//       localStorage.setItem('token', res.data.token); // example
//     } catch (err) {
//       console.error(err);
//       setError('Invalid email or password');
//     }
//   };

//   return (
//     <Container maxWidth="sm">
//       <Box sx={{ mt: 6, p: 4, boxShadow: 3, borderRadius: 2 }}>
//         <Typography variant="h5" gutterBottom>
//           Login
//         </Typography>

//         {message && <Alert severity="success" sx={{ mb: 2 }}>{message}</Alert>}
//         {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

//         <form onSubmit={handleSubmit}>
//           <TextField
//             fullWidth
//             label="Email"
//             name="email"
//             type="email"
//             value={formData.email}
//             onChange={handleChange}
//             sx={{ mb: 2 }}
//             required
//           />
//           <TextField
//             fullWidth
//             label="Password"
//             name="password"
//             type="password"
//             value={formData.password}
//             onChange={handleChange}
//             sx={{ mb: 3 }}
//             required
//           />
//           <Button
//             variant="contained"
//             color="primary"
//             type="submit"
//             fullWidth
//           >
//             Login
//           </Button>
//         </form>
//       </Box>
//     </Container>
//   );
// };

// export default Login;


import React, { useState, useEffect } from 'react';
import {
  Container,
  Box,
  TextField,
  Button,
  Typography,
  Alert,
  CircularProgress,
} from '@mui/material';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Auto redirect if token already exists
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      navigate('/');
    } else {
      navigate(Login)
    }
  }, [navigate]);

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    setLoading(true);

    try {
      const res = await axios.post('http://localhost:8081/auth/login', {
        email: formData.email.trim(),
        password: formData.password.trim()
      });

      // ✅ Set token correctly (use 'body' field instead of 'token')
      localStorage.setItem("token", res.data.body);

      // ✅ Clear any previous error message
      setError('');

      setMessage('Login successful');
      setFormData({ email: '', password: '' });

      setTimeout(() => {
        navigate('/');
      }, 1000); // 1s delay to show success message
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="sm">
      <Box sx={{ mt: 6, p: 4, boxShadow: 3, borderRadius: 2 }}>
        <Typography variant="h5" gutterBottom>
          Login to ShopSphere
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

          <Button
            variant="contained"
            color="primary"
            type="submit"
            fullWidth
            disabled={loading}
            startIcon={loading && <CircularProgress size={18} />}
          >
            {loading ? 'Logging in...' : 'Login'}
          </Button>
        </form>
      </Box>
    </Container>
  );
};

export default Login;
