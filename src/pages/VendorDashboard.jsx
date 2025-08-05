import React, { useEffect, useState } from 'react';
import {
  Typography,
  Box,
  Grid,
  CircularProgress,
  Button,
} from '@mui/material';
import axios from 'axios';
import ProductCard from '../components/ProductCard';
import { jwtDecode } from 'jwt-decode';
import { useNavigate } from 'react-router-dom';

const VendorDashboard = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate(); // ✅ Used for navigation

  const token = localStorage.getItem('token');
  const decode = jwtDecode(token);
  const tenantId = decode.userId;

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get('http://localhost:8082/products/getAllProducts', {
          params: { tenantId },
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        if (response.data?.body) {
          setProducts(response.data.body);
        } else {
          setProducts([]);
        }
      } catch (err) {
        console.error('Error fetching products:', err);
        setError('Failed to load products');
      } finally {
        setLoading(false);
      }
    };

    if (tenantId) fetchProducts();
  }, [tenantId]);

  return (
    <Box sx={{ mt: 4, p: 4, maxWidth: '1400px', mx: 'auto' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h5" gutterBottom>
          Your Products
        </Typography>
        <Button
          variant="contained"
          sx={{
            backgroundColor: '#1976d2',
            fontWeight: 600,
            '&:hover': {
              backgroundColor: '#1565c0',
            },
          }}
          onClick={() => navigate('/vendor/add-product')} // ✅ Used navigate
        >
          Add Product
        </Button>
      </Box>

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
          <CircularProgress />
        </Box>
      ) : error ? (
        <Typography color="error">{error}</Typography>
      ) : products.length > 0 ? (
        <Grid container spacing={3}>
          {products.map((product) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={product.id}>
              <ProductCard product={product} />
            </Grid>
          ))}
        </Grid>
      ) : (
        <Typography variant="body1" sx={{ mt: 2 }}>
          No products found for this tenant.
        </Typography>
      )}
    </Box>
  );
};

export default VendorDashboard;
