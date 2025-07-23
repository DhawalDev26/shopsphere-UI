import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
  Container,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TableContainer,
  Paper,
  CircularProgress,
  IconButton,
  Chip
} from '@mui/material';

import { jwtDecode } from 'jwt-decode';
import VisibilityIcon from '@mui/icons-material/Visibility';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

const SuperAdminDashboard = () => {
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVendors = async () => {
      try {
        const token = localStorage.getItem('token');
        const decoded = jwtDecode(token);
        console.log("Logged in as:", decoded.name, "-", decoded.sub);

        const role = 'ADMIN';
        const response = await axios.get(`http://localhost:8081/user/getallusers`, {
          params: { role },
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        const users = response.data.body;
        setVendors(users);
      } catch (error) {
        console.error("Failed to fetch vendors:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchVendors();
  }, []);

  const handleToggleStatus = async (userId, currentStatus) => {
    try {
      const token = localStorage.getItem('token');
      const updatedStatus = !currentStatus;

      await axios.put(
        `http://localhost:8081/user/${userId}/status`,
        { isActive: updatedStatus },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setVendors((prev) =>
        prev.map((user) =>
          user.id === userId ? { ...user, isActive: updatedStatus } : user
        )
      );
    } catch (err) {
      console.error("Error updating user status:", err);
    }
  };

  const handleView = (user) => {
    console.log('View user:', user);
  };

  const handleEdit = (user) => {
    console.log('Edit user:', user);
  };

  const handleDelete = async (userId) => {
    const confirm = window.confirm("Are you sure you want to delete this user?");
    if (confirm) {
      try {
        const token = localStorage.getItem('token');
        await axios.delete(`http://localhost:8081/user/${userId}`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        setVendors((prev) => prev.filter((user) => user.id !== userId));
      } catch (err) {
        console.error("Error deleting user:", err);
      }
    }
  };

  if (loading) {
    return (
      <Container maxWidth="md" sx={{ mt: 4, textAlign: 'center' }}>
        <CircularProgress />
        <Typography mt={2}>Loading users...</Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        All Business/Admin Users
      </Typography>

      {vendors.length === 0 ? (
        <Typography>No users found with the selected role.</Typography>
      ) : (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>#</TableCell>
                <TableCell>Name</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="center">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {vendors.map((user, index) => (
                <TableRow key={user.id}>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell>{user.firstName} {user.lastName}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>
                    <Chip
                      label={user.isActive ? "Active" : "Inactive"}
                      sx={{
                        backgroundColor: user.isActive ? 'green' : 'red',
                        color: 'white',
                        fontWeight: 'bold',
                        cursor: 'pointer'
                      }}
                      onClick={() => handleToggleStatus(user.id, user.isActive)}
                    />
                  </TableCell>
                  <TableCell align="center">
                    <IconButton color="primary" onClick={() => handleView(user)}>
                      <VisibilityIcon />
                    </IconButton>
                    <IconButton color="warning" onClick={() => handleEdit(user)}>
                      <EditIcon />
                    </IconButton>
                    <IconButton color="error" onClick={() => handleDelete(user.id)}>
                      <DeleteIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Container>
  );
};

export default SuperAdminDashboard;
