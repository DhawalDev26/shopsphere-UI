import React from 'react';
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Box,
  Button,
  Stack,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { jwtDecode } from 'jwt-decode';

const token = localStorage.getItem('token');
const decode = jwtDecode(token);
const tenantId = decode.userId;
const ProductCard = ({ product, onDeleteSuccess }) => {
  const navigate = useNavigate();
  const {
    id,
    name,
    description,
    price,
    finalPrice,
    images,
  } = product;

  const handleCardClick = () => {
    navigate(`/products/${id}`);
  };

  const handleAddToCartClick = (e) => {
    e.stopPropagation();
    alert('Added to cart!');
  };

  const handleEditClick = (e) => {
    e.stopPropagation();
    navigate(`/products/edit/${id}`);
  };

  const handleDeleteClick = async (e) => {
    e.stopPropagation(); // Prevents the event from bubbling up to the Card click handler
    const confirmDelete = window.confirm('Are you sure you want to delete this product?'); // Confirmation dialog

    if (!confirmDelete) return; // Exit if the user cancels

    try {
      // Make DELETE request to your API
      const response = await axios.delete(`http://localhost:8082/products/delete`, {
        params: {
          id,       // Product ID to delete
          tenantId, // Tenant ID to ensure proper context
        },
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      // If successful, notify the user
      alert('Product deleted successfully');

      // Callback function to inform parent component of deletion
      if (onDeleteSuccess) {
        onDeleteSuccess(id); // This should trigger a state update in the parent component
      }
    } catch (error) {
      // Log the error and notify the user of failure
      console.error('Delete failed:', error);
      alert('Failed to delete product');
    }
  };


  return (
    <Card
      onClick={handleCardClick}
      sx={{
        width: 280,
        height: 420,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        borderRadius: 3,
        boxShadow: 2,
        transition: 'transform 0.2s, box-shadow 0.2s',
        cursor: 'pointer',
        '&:hover': {
          transform: 'scale(1.02)',
          boxShadow: 4,
        },
      }}
    >
      <CardMedia
        component="img"
        image={images?.[0] || '/placeholder.jpg'}
        alt={name}
        sx={{
          height: 160,
          objectFit: 'contain',
          p: 1,
        }}
      />

      <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <Typography
          variant="subtitle1"
          fontWeight={600}
          gutterBottom
          sx={{
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {name}
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            display: '-webkit-box',
            WebkitBoxOrient: 'vertical',
            WebkitLineClamp: 2,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            minHeight: '2.8em',
          }}
        >
          {description}
        </Typography>

        <Box sx={{ mt: 'auto' }}>
          {finalPrice && finalPrice < price ? (
            <>
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ textDecoration: 'line-through' }}
              >
                ₹{price}
              </Typography>
              <Typography variant="h6" color="primary" fontWeight="bold">
                ₹{finalPrice}
              </Typography>
            </>
          ) : (
            <Typography variant="h6" fontWeight="bold">
              ₹{price}
            </Typography>
          )}
        </Box>
      </CardContent>

      <Box sx={{ px: 2, pb: 1 }}>
        <Button
          fullWidth
          variant="contained"
          size="small"
          onClick={handleAddToCartClick}
          sx={{
            backgroundColor: '#FFD814',
            color: '#000',
            fontWeight: 600,
            borderRadius: 2,
            mb: 1,
            '&:hover': {
              backgroundColor: '#F7CA00',
            },
          }}
        >
          Add to Cart
        </Button>

        <Stack direction="row" spacing={1}>
          <Button
            variant="outlined"
            size="small"
            onClick={handleEditClick}
            sx={{ flex: 1 }}
          >
            Edit
          </Button>
          <Button
            variant="outlined"
            color="error"
            size="small"
            onClick={handleDeleteClick}
            sx={{ flex: 1 }}
          >
            Delete
          </Button>
        </Stack>
      </Box>
    </Card>
  );
};

export default ProductCard;
