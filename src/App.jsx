// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Signup from './pages/Signup';
import Login from './pages/Login';
import VendorRegister from './pages/VendorRegister';
import CustomerDashboard from './pages/CustomerDashboard';
import VendorDashboard from './pages/VendorDashboard';
import SuperAdminDashboard from './pages/SuperAdminDashboard';
import PrivateRoute from './components/PrivateRoute';
import ResetPassword from './pages/ResetPassword';
import AddProduct from './pages/AddProduct';
import ProductDetails from './pages/ProductDetails';
import EditProductPage from './pages/EditPage';
import UserProfile from './pages/UserProfile';
import EditUserProfile from './pages/EditUserProfile';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Dashboard />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/profile" element={<UserProfile />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/vendor/register" element={<VendorRegister />} />
          <Route path="/products/:id" element={<ProductDetails />} />
         <Route path="/edit-profile" element={<EditUserProfile />} /> {/* ✅ New route */}
         <Route path="/products/edit/:id" element={<EditProductPage />} />
          {/* Protected Routes */}
          <Route
            path="/customer/dashboard"
            element={
              <PrivateRoute allowedRoles={['CUSTOMER']}>
                <CustomerDashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="/vendor/dashboard"
            element={
              <PrivateRoute allowedRoles={['ADMIN']}>
                <VendorDashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="/superadmin/dashboard"
            element={
              <PrivateRoute allowedRoles={['SUPERADMIN']}>
                <SuperAdminDashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="/vendor/add-product"
            element={
              <PrivateRoute allowedRoles={['ADMIN']}>
                <AddProduct />
              </PrivateRoute>
            }
          />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
