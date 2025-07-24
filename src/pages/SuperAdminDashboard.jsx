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
    Chip,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Grid,
    TextField,
    Box,
    Alert
} from '@mui/material';

import { jwtDecode } from 'jwt-decode';
import VisibilityIcon from '@mui/icons-material/Visibility';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

const SuperAdminDashboard = () => {
    const [vendors, setVendors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedUser, setSelectedUser] = useState(null);
    const [openViewDialog, setOpenViewDialog] = useState(false);
    const [deleteUserEmail, setDeleteUserEmail] = useState(null);
    const [openDeleteDialog, setOpenDeleteDialog] = useState(false);

    // Add Vendor States
    const [openAddVendorDialog, setOpenAddVendorDialog] = useState(false);
    const [newVendorEmail, setNewVendorEmail] = useState('');
    const [vendorAddMessage, setVendorAddMessage] = useState('');
    const [vendorAddError, setVendorAddError] = useState('');
    const [sending, setSending] = useState(false);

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

    const handleToggleStatus = async (email, currentStatus) => {
        try {
            const token = localStorage.getItem('token');
            const updatedStatus = currentStatus ? "INACTIVE" : "ACTIVE";

            await axios.post(
                `http://localhost:8081/user/updatestatus`,
                null,
                {
                    params: { email, status: updatedStatus },
                    headers: { Authorization: `Bearer ${token}` }
                }
            );

            setVendors((prev) =>
                prev.map((user) =>
                    user.email === email ? { ...user, isActive: !currentStatus } : user
                )
            );
        } catch (err) {
            console.error("Error updating user status:", err);
        }
    };

    const handleView = async (user) => {
        try {
            const token = localStorage.getItem('token');
            const response = await axios.get(`http://localhost:8081/user/getbyid`, {
                params: { id: user.id },
                headers: { Authorization: `Bearer ${token}` },
            });

            setSelectedUser(response.data.body);
            setOpenViewDialog(true);
        } catch (err) {
            console.error("Error fetching user by ID:", err);
        }
    };

    const handleEdit = (user) => {
        console.log('Edit user:', user);
    };

    const handleDelete = (user) => {
        setDeleteUserEmail(user.email);
        setOpenDeleteDialog(true);
    };

    const confirmDelete = async () => {
        try {
            const token = localStorage.getItem('token');
            await axios.post(
                `http://localhost:8081/user/delete`,
                null,
                {
                    params: { email: deleteUserEmail },
                    headers: { Authorization: `Bearer ${token}` }
                }
            );

            setVendors((prev) => prev.filter((user) => user.email !== deleteUserEmail));
            setOpenDeleteDialog(false);
            setDeleteUserEmail(null);
        } catch (err) {
            console.error("Error deleting user:", err);
        }
    };

    const handleSendVendorInvite = async () => {
        setVendorAddMessage('');
        setVendorAddError('');
        setSending(true);

        if (!newVendorEmail.trim()) {
            setVendorAddError("Email is required.");
            setSending(false);
            return;
        }

        try {
            const token = localStorage.getItem('token');
            await axios.post(
                `http://localhost:8081/auth/sendlink?sendTo=${newVendorEmail.trim()}`,
                null,
                {
                    headers: { Authorization: `Bearer ${token}` }
                }
            );

            setVendorAddMessage("Vendor registration link sent successfully.");
            setNewVendorEmail('');
        } catch (err) {
            console.error("Error sending vendor registration link:", err);
            setVendorAddError("Failed to send registration link.");
        } finally {
            setSending(false);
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

            {/* ✅ Add Vendor Button */}
            <Box display="flex" justifyContent="flex-end" mb={2}>
                <Button variant="contained" onClick={() => setOpenAddVendorDialog(true)}>
                    Add New Vendor
                </Button>
            </Box>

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
                                            onClick={() => handleToggleStatus(user.email, user.isActive)}
                                        />
                                    </TableCell>
                                    <TableCell align="center">
                                        <IconButton color="primary" onClick={() => handleView(user)}>
                                            <VisibilityIcon />
                                        </IconButton>
                                        <IconButton color="warning" onClick={() => handleEdit(user)}>
                                            <EditIcon />
                                        </IconButton>
                                        <IconButton color="error" onClick={() => handleDelete(user)}>
                                            <DeleteIcon />
                                        </IconButton>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            )}

            {/* 🔍 View Dialog */}
            <Dialog open={openViewDialog} onClose={() => setOpenViewDialog(false)} maxWidth="sm" fullWidth>
                <DialogTitle>User Details</DialogTitle>
                <DialogContent dividers>
                    {selectedUser ? (
                        <Grid container spacing={2}>
                            <Grid item xs={6}><strong>First Name:</strong></Grid>
                            <Grid item xs={6}>{selectedUser.firstName}</Grid>
                            <Grid item xs={6}><strong>Last Name:</strong></Grid>
                            <Grid item xs={6}>{selectedUser.lastName}</Grid>
                            <Grid item xs={6}><strong>Email:</strong></Grid>
                            <Grid item xs={6}>{selectedUser.email}</Grid>
                            <Grid item xs={6}><strong>Phone:</strong></Grid>
                            <Grid item xs={6}>{selectedUser.phone}</Grid>
                            <Grid item xs={6}><strong>Status:</strong></Grid>
                            <Grid item xs={6}>
                                <Chip
                                    label={selectedUser.isActive ? "Active" : "Inactive"}
                                    sx={{
                                        backgroundColor: selectedUser.isActive ? 'green' : 'red',
                                        color: 'white',
                                        fontWeight: 'bold'
                                    }}
                                />
                            </Grid>
                        </Grid>
                    ) : (
                        <Typography>Loading user details...</Typography>
                    )}
                </DialogContent>
                <DialogActions>
                    <Button variant="contained" onClick={() => setOpenViewDialog(false)} color="primary">
                        Back to List
                    </Button>
                </DialogActions>
            </Dialog>

            {/* ❌ Delete Dialog */}
            <Dialog open={openDeleteDialog} onClose={() => setOpenDeleteDialog(false)} maxWidth="xs" fullWidth>
                <DialogTitle>Confirm Deletion</DialogTitle>
                <DialogContent dividers>
                    <Typography>Are you sure you want to delete this user?</Typography>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpenDeleteDialog(false)} color="inherit">Cancel</Button>
                    <Button onClick={confirmDelete} variant="contained" color="error">Yes, Delete</Button>
                </DialogActions>
            </Dialog>

            {/* ✉️ Add Vendor Dialog */}
            <Dialog open={openAddVendorDialog} onClose={() => {
                setOpenAddVendorDialog(false);
                setVendorAddMessage('');
                setVendorAddError('');
                setNewVendorEmail('');
            }} maxWidth="sm" fullWidth>
                <DialogTitle>Send Vendor Registration Link</DialogTitle>
                <DialogContent dividers>
                    {vendorAddMessage && <Alert severity="success" sx={{ mb: 2 }}>{vendorAddMessage}</Alert>}
                    {vendorAddError && <Alert severity="error" sx={{ mb: 2 }}>{vendorAddError}</Alert>}
                    <TextField
                        fullWidth
                        label="Vendor Email"
                        type="email"
                        value={newVendorEmail}
                        onChange={(e) => setNewVendorEmail(e.target.value)}
                        placeholder="vendor@example.com"
                        sx={{ mt: 1 }}
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpenAddVendorDialog(false)} color="inherit">
                        Cancel
                    </Button>
                    <Button
                        variant="contained"
                        onClick={handleSendVendorInvite}
                        disabled={sending}
                        color="primary"
                    >
                        {sending ? "Sending..." : "Send Link"}
                    </Button>
                </DialogActions>
            </Dialog>
        </Container>
    );
};

export default SuperAdminDashboard;
