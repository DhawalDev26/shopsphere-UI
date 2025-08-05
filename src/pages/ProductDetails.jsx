import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  Button,
  Grid,
  CircularProgress,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableRow,
  Divider,
} from '@mui/material';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem('token');

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get('http://localhost:8082/products/getProductById', {
          params: { id },
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setProduct(response.data?.body);
      } catch (err) {
        console.error('Failed to fetch product:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <Box sx={{ mt: 4, display: 'flex', justifyContent: 'center' }}>
        <CircularProgress />
      </Box>
    );
  }

  if (!product) {
    return <Typography sx={{ mt: 4 }}>Product not found.</Typography>;
  }

  return (
    <Box sx={{ p: 4, maxWidth: '1200px', mx: 'auto' }}>
      <Grid container spacing={4}>
        {/* Images */}
        <Grid item xs={12} md={6}>
          <Box
            component="img"
            src={product.images?.[0] || '/placeholder.jpg'}
            alt={product.name}
            sx={{ width: '100%', height: 'auto', objectFit: 'contain', borderRadius: 2 }}
          />
          <Box sx={{ display: 'flex', gap: 1, mt: 2, flexWrap: 'wrap' }}>
            {product.images?.slice(1).map((img, i) => (
              <Box
                key={i}
                component="img"
                src={img}
                alt={`product-${i}`}
                sx={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 1, border: '1px solid #ccc' }}
              />
            ))}
          </Box>
        </Grid>

        {/* Info */}
        <Grid item xs={12} md={6}>
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            {product.name}
          </Typography>

          <Typography variant="body1" gutterBottom>
            {product.description}
          </Typography>

          <Typography variant="subtitle1" color="text.secondary">
            Brand: <strong>{product.brand}</strong>
          </Typography>

          <Typography variant="subtitle1" color="text.secondary">
            Category ID: <strong>{product.categoryId}</strong>
          </Typography>

          <Typography variant="subtitle1" color="text.secondary">
            SubCategory ID: <strong>{product.subCategoryId}</strong>
          </Typography>

          <Typography variant="subtitle1" color="text.secondary" sx={{ mt: 1 }}>
            SKU: <strong>{product.sku}</strong> | Stock: <strong>{product.stock}</strong>
          </Typography>

          <Box sx={{ mt: 2 }}>
            {product.finalPrice && product.finalPrice < product.price ? (
              <>
                <Typography variant="body1" sx={{ textDecoration: 'line-through' }}>
                  ₹{product.price}
                </Typography>
                <Typography variant="h5" color="primary" fontWeight="bold">
                  ₹{product.finalPrice}
                </Typography>
              </>
            ) : (
              <Typography variant="h5" fontWeight="bold">
                ₹{product.price}
              </Typography>
            )}
          </Box>

          {/* Discount Info */}
          {product.discount && (
            <Typography variant="subtitle2" color="green" sx={{ mt: 1 }}>
              Discount: {product.discount.type} - {product.discount.value}
            </Typography>
          )}

          {/* Tags */}
          {product.tags?.length > 0 && (
            <Box sx={{ mt: 2, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
              {product.tags.map((tag, i) => (
                <Chip key={i} label={tag} variant="outlined" />
              ))}
            </Box>
          )}

          {/* Status */}
          <Typography sx={{ mt: 2 }}>
            Status:{' '}
            <strong style={{ color: product.isActive ? 'green' : 'red' }}>
              {product.isActive ? 'Active' : 'Inactive'}
            </strong>
          </Typography>

          {/* Buttons */}
          <Box sx={{ mt: 4, display: 'flex', gap: 2 }}>
            <Button variant="contained" color="primary">
              Add to Cart
            </Button>
            <Button variant="contained" color="success">
              Buy Now
            </Button>
          </Box>
        </Grid>
      </Grid>

      {/* Attributes Table */}
      {product.attributes && Object.keys(product.attributes).length > 0 && (
        <>
          <Divider sx={{ my: 4 }} />
          <Typography variant="h6" gutterBottom>
            Product Attributes
          </Typography>
          <Table size="small">
            <TableBody>
              {Object.entries(product.attributes).map(([key, value]) => (
                <TableRow key={key}>
                  <TableCell sx={{ fontWeight: 600 }}>{key}</TableCell>
                  <TableCell>{value}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </>
      )}
    </Box>
  );
};

export default ProductDetails;
