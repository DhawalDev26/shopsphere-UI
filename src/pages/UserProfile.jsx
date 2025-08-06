// src/pages/UserProfile.jsx

import React, { useEffect, useState } from 'react';
import {
    Box,
    Typography,
    Card,
    CardContent,
    CircularProgress,
    Avatar,
    Divider,
    Chip,
    Switch,
    Button,
    FormControlLabel
} from '@mui/material';
import { jwtDecode } from 'jwt-decode';
import axios from 'axios';
import dayjs from 'dayjs';
import { useNavigate } from 'react-router-dom'
const UserProfile = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchUser = async () => {
            const token = localStorage.getItem('token');

            if (!token) {
                console.error('Token not found');
                setLoading(false);
                return;
            }

            try {
                const decoded = jwtDecode(token);
                const id = decoded?.userId;

                const response = await axios.get('http://localhost:8081/user/getbyid', {
                    params: { id },
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });

                setUser(response.data?.body || null); // Updated to use "body" instead of "data"
            } catch (error) {
                console.error('Failed to load profile', error);
                localStorage.removeItem('token');
            } finally {
                setLoading(false);
            }
        };

        fetchUser();
    }, []);

    if (loading) {
        return (
            <Box textAlign="center" mt={5}>
                <CircularProgress />
            </Box>
        );
    }

    if (!user) {
        return (
            <Box textAlign="center" mt={5}>
                <Typography variant="h6" color="error">Failed to load user details.</Typography>
            </Box>
        );
    }

    return (
        <Box maxWidth="600px" mx="auto" mt={4}>
            <Card>
                <CardContent>
                    {/* Profile Avatar & Name */}
                    <Box textAlign="center" mb={2}>
                        <Avatar
                            alt={`${user.firstName} ${user.lastName}`}
                            src={user.profileImageUrl || "/default-avatar.png"}
                            sx={{ width: 80, height: 80, mx: 'auto' }}
                        />
                        <Typography variant="h5" mt={1}>
                            {user.firstName} {user.lastName}
                        </Typography>
                        <Box mt={1}>
                            {user.roles?.map((role) => (
                                <Chip
                                    key={role.id}
                                    label={role.name}
                                    color="primary"
                                    size="small"
                                    sx={{ mx: 0.5 }}
                                />
                            ))}
                        </Box>
                    </Box>

                    <Divider />

                    {/* User Details */}
                    <Box mt={2}>
                        <Typography><strong>Email:</strong> {user.email}</Typography>
                        <Typography><strong>Phone:</strong> {user.phone || 'N/A'}</Typography>
                        <Typography><strong>Gender:</strong> {user.gender || 'N/A'}</Typography>
                        <Typography>
                            <strong>Date of Birth:</strong>{' '}
                            {user.dob ? dayjs(user.dob).format('DD MMM YYYY') : 'N/A'}
                        </Typography>
                        <Typography><strong>Address:</strong> {user.address || 'N/A'}</Typography>

                        {/* Active Toggle */}
                        <Box mt={2}>
                            <FormControlLabel
                                control={
                                    <Switch
                                        checked={user.isActive}
                                        color="success"
                                        disabled
                                    />
                                }
                                label={user.isActive ? 'Active' : 'Inactive'}
                            />
                        </Box>

                        {/* Edit Button */}
                        <Box mt={3} textAlign="center">
                            <Button
                                variant="outlined"
                                onClick={() => navigate('/edit-profile')}
                            >
                                Edit Profile
                            </Button>
                        </Box>
                    </Box>
                </CardContent>
            </Card>
        </Box>
    );
};

export default UserProfile;
