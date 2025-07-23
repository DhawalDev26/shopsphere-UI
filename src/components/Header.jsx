import React, { useState, useEffect } from "react";
import {
    AppBar,
    Toolbar,
    Typography,
    Box,
    Button,
    Drawer,
    List,
    ListItem,
    ListItemText,
    Avatar,
    Menu,
    MenuItem,
    Divider,
    IconButton,
    Tooltip
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { useNavigate } from "react-router-dom";
import logo from "../assets/images/shopsphere-logo.png";
import axios from "axios";
import UserAvatarMenu from './UserAvatarMenu';

const Header = () => {
    const [open, setOpen] = useState(false);
    const [anchorEl, setAnchorEl] = useState(null);
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    const toggleDrawer = (state) => () => setOpen(state);
    const handleMenuOpen = (e) => setAnchorEl(e.currentTarget);
    const handleMenuClose = () => setAnchorEl(null);

    const handleLogout = () => {
        localStorage.removeItem("token");
        setUser(null);
        navigate("/login");
    };

    const drawerLinks = [
        { text: "Home", path: "/" },
        { text: "About", path: "/about" },
        { text: "Contact", path: "/contact" },
        { text: "Login", path: "/login" },
        { text: "Signup", path: "/signup" },
    ];

    const DrawerList = (
        <Box
            sx={{ width: 250 }}
            role="presentation"
            onClick={toggleDrawer(false)}
            onKeyDown={toggleDrawer(false)}
        >
            <List>
                {drawerLinks.map(({ text, path }) => (
                    <ListItem button key={text} onClick={() => navigate(path)}>
                        <ListItemText primary={text} />
                    </ListItem>
                ))}
            </List>
        </Box>
    );

    return (
        <AppBar
            position="static"
            sx={{
                backgroundColor: "#1565c0",
                height: "90px",
                boxSizing: "border-box",
                overflow: "hidden",
            }}
        >
            <Toolbar sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                {/* Left: Logo */}
                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                    <Box
                        component="img"
                        src={logo}
                        alt="ShopSphere Logo"
                        sx={{ height: "40px" }}
                    />
                    <Typography
                        variant="h6"
                        sx={{
                            fontWeight: "bold",
                            color: "#fff",
                            fontSize: "1.5rem",
                        }}
                    >
                        ShopSphere
                    </Typography>
                </Box>

                {/* Right: Menu button + Avatar if logged in */}
                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                    <IconButton color="inherit" onClick={toggleDrawer(true)}>
                        <MenuIcon />
                    </IconButton>
                    <UserAvatarMenu />
                </Box>

                {/* Drawer */}
                <Drawer anchor="right" open={open} onClose={toggleDrawer(false)}>
                    {DrawerList}
                </Drawer>
            </Toolbar>
        </AppBar>
    );
};

export default Header;
