import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  TextField,
  Button,
  Grid,
  CircularProgress,
  Chip,
  IconButton,
} from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Delete } from '@mui/icons-material';

const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    slug: '',
    description: '',
    brand: '',
    categoryId: '',
    subCategoryId: '',
    price: '',
    stock: '',
    sku: '',
    images: [],
    attributes: {},
    tags: [],
  });

  const [loading, setLoading] = useState(true);
  const [tagInput, setTagInput] = useState('');

  useEffect(() => {
    axios
      .get(`http://localhost:8082/products/get?id=${id}`)
      .then((res) => {
        const product = res.data.data;
        setForm({
          name: product.name || '',
          slug: product.slug || '',
          description: product.description || '',
          brand: product.brand || '',
          categoryId: product.categoryId || '',
          subCategoryId: product.subCategoryId || '',
          price: product.price || '',
          stock: product.stock || '',
          sku: product.sku || '',
          images: product.images || [],
          attributes: product.attributes || {},
          tags: product.tags || [],
        });
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching product:', err);
        setLoading(false);
      });
  }, [id]);

  const handleInputChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleTagAdd = () => {
    if (tagInput.trim() !== '') {
      setForm({ ...form, tags: [...form.tags, tagInput.trim()] });
      setTagInput('');
    }
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    const newImages = files.map((file) => URL.createObjectURL(file));
    setForm((prevForm) => ({
      ...prevForm,
      images: [...prevForm.images, ...newImages],
    }));
  };

  const handleSubmit = () => {
    axios
      .patch(`http://localhost:8082/products/update?id=${id}`, form)
      .then((res) => {
        alert('Product updated successfully');
        navigate('/vendor/dashboard');
      })
      .catch((err) => {
        console.error('Error updating product:', err);
        alert('Failed to update product');
      });
  };

  if (loading) {
    return (
      <Box sx={{ textAlign: 'center', mt: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" gutterBottom>
        Edit Product
      </Typography>

      <Grid container spacing={2}>
        {[
          'name',
          'slug',
          'description',
          'brand',
          'categoryId',
          'subCategoryId',
          'price',
          'stock',
          'sku',
        ].map((field) => (
          <Grid item xs={12} sm={6} key={field}>
            <TextField
              label={field.charAt(0).toUpperCase() + field.slice(1)}
              name={field}
              value={form[field]}
              onChange={handleInputChange}
              fullWidth
            />
          </Grid>
        ))}

        <Grid item xs={12}>
          <Typography variant="h6" gutterBottom>
            Images
          </Typography>
          <input type="file" multiple onChange={handleImageUpload} />
          <Box sx={{ mt: 1, display: 'flex', gap: 2, flexWrap: 'wrap' }}>
            {(form.images || []).map((img, index) => (
              <Box key={index} sx={{ position: 'relative' }}>
                <img
                  src={img}
                  alt={`product-${index}`}
                  width={100}
                  height={100}
                  style={{ objectFit: 'cover', borderRadius: 4 }}
                />
                <IconButton
                  size="small"
                  sx={{
                    position: 'absolute',
                    top: 0,
                    right: 0,
                    backgroundColor: 'rgba(255, 0, 0, 0.6)',
                    color: 'white',
                    p: 0.5,
                  }}
                  onClick={() => {
                    const updatedImages = [...form.images];
                    updatedImages.splice(index, 1);
                    setForm({ ...form, images: updatedImages });
                  }}
                >
                  <Delete fontSize="small" />
                </IconButton>
              </Box>
            ))}
          </Box>
        </Grid>

        <Grid item xs={12}>
          <Typography variant="h6">Tags</Typography>
          <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
            <TextField
              label="Add Tag"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleTagAdd();
                }
              }}
            />
            <Button onClick={handleTagAdd} variant="contained">
              Add
            </Button>
          </Box>
          <Box sx={{ mt: 1, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
            {form.tags.map((tag, index) => (
              <Chip
                key={index}
                label={tag}
                onDelete={() => {
                  const updatedTags = [...form.tags];
                  updatedTags.splice(index, 1);
                  setForm({ ...form, tags: updatedTags });
                }}
              />
            ))}
          </Box>
        </Grid>

        <Grid item xs={12}>
          <Button variant="contained" color="primary" onClick={handleSubmit}>
            Update Product
          </Button>
        </Grid>
      </Grid>
    </Box>
  );
};

export default EditProduct;





// import React, { useEffect, useState } from 'react';
// import {
//   Box,
//   TextField,
//   Button,
//   Typography,
//   CircularProgress,
//   Grid,
//   IconButton
// } from '@mui/material';
// import { Add, Delete } from '@mui/icons-material';
// import { useParams, useNavigate } from 'react-router-dom';
// import axios from 'axios';

// const EditProduct = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();

//   const [form, setForm] = useState({
//     attributes: [],
//     tags: [],
//     images: [],
//   });
//   const [loading, setLoading] = useState(true);
//   const [updating, setUpdating] = useState(false);

//   useEffect(() => {
//     const fetchProduct = async () => {
//       try {
//         const { data } = await axios.get(`/api/products/${id}`);
//         setForm({
//           ...data,
//           attributes: Object.entries(data.attributes || {}).map(([key, value]) => ({ key, value })),
//           tags: data.tags || [],
//           images: data.images || [],
//         });
//       } catch (err) {
//         alert('Failed to fetch product');
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchProduct();
//   }, [id]);

//   const handleChange = (field) => (event) => {
//     setForm({ ...form, [field]: event.target.value });
//   };

//   const handleAttributeChange = (index, type) => (e) => {
//     const updated = [...form.attributes];
//     updated[index][type] = e.target.value;
//     setForm({ ...form, attributes: updated });
//   };

//   const handleAddAttribute = () => {
//     setForm({ ...form, attributes: [...form.attributes, { key: '', value: '' }] });
//   };

//   const handleRemoveAttribute = (index) => {
//     const updated = [...form.attributes];
//     updated.splice(index, 1);
//     setForm({ ...form, attributes: updated });
//   };

//   const handleImageUpload = (e) => {
//     const files = Array.from(e.target.files);
//     const imageUrls = files.map(file => URL.createObjectURL(file));
//     setForm({ ...form, images: [...form.images, ...imageUrls] });

//     // NOTE: If you're uploading to a server/cloud, replace the above with actual upload logic
//   };

//   const handleUpdate = async () => {
//     setUpdating(true);

//     const formattedAttributes = {};
//     form.attributes.forEach(attr => {
//       if (attr.key) formattedAttributes[attr.key] = attr.value;
//     });

//     try {
//       await axios.patch(`/api/products/update`, {
//         ...form,
//         attributes: formattedAttributes,
//         tags: form.tags,
//         images: form.images,
//       }, {
//         params: { id },
//       });
//       alert('Product updated successfully!');
//       navigate('/vendor/dashboard');
//     } catch (err) {
//       console.error(err);
//       alert('Update failed');
//     } finally {
//       setUpdating(false);
//     }
//   };

//   if (loading) return <CircularProgress />;

//   return (
//     <Box sx={{ maxWidth: 800, mx: 'auto', mt: 4 }}>
//       <Typography variant="h5" gutterBottom>Edit Product</Typography>

//       <Grid container spacing={2}>
//         <Grid item xs={12} sm={6}>
//           <TextField fullWidth label="Name" value={form.name || ''} onChange={handleChange('name')} />
//         </Grid>
//         <Grid item xs={12} sm={6}>
//           <TextField fullWidth label="Brand" value={form.brand || ''} onChange={handleChange('brand')} />
//         </Grid>
//         <Grid item xs={12} sm={6}>
//           <TextField fullWidth label="Price" type="number" value={form.price || ''} onChange={handleChange('price')} />
//         </Grid>
//         <Grid item xs={12} sm={6}>
//           <TextField fullWidth label="Stock" type="number" value={form.stock || ''} onChange={handleChange('stock')} />
//         </Grid>
//         <Grid item xs={12}>
//           <TextField fullWidth label="Description" multiline rows={3} value={form.description || ''} onChange={handleChange('description')} />
//         </Grid>

//         {/* Tags */}
//         <Grid item xs={12}>
//           <TextField
//             fullWidth
//             label="Tags (comma-separated)"
//             value={(form.tags || []).join(',')}
//             onChange={(e) => setForm({ ...form, tags: e.target.value.split(',').map(t => t.trim()) })}
//           />
//         </Grid>

//         {/* Images */}
//         <Grid item xs={12}>
//           <Typography>Images:</Typography>
//           <input type="file" multiple accept="image/*" onChange={handleImageUpload} />
//           <Box sx={{ mt: 1, display: 'flex', gap: 2, flexWrap: 'wrap' }}>
//             {(form.images || []).map((img, index) => (
//               <img key={index} src={img} alt="product" width={100} height={100} style={{ objectFit: 'cover' }} />
//             ))}
//           </Box>
//         </Grid>

//         {/* Attributes */}
//         <Grid item xs={12}>
//           <Typography>Attributes:</Typography>
//           {form.attributes.map((attr, index) => (
//             <Grid container spacing={1} alignItems="center" key={index} sx={{ mb: 1 }}>
//               <Grid item xs={5}>
//                 <TextField fullWidth label="Key" value={attr.key} onChange={handleAttributeChange(index, 'key')} />
//               </Grid>
//               <Grid item xs={5}>
//                 <TextField fullWidth label="Value" value={attr.value} onChange={handleAttributeChange(index, 'value')} />
//               </Grid>
//               <Grid item xs={2}>
//                 <IconButton onClick={() => handleRemoveAttribute(index)}><Delete /></IconButton>
//               </Grid>
//             </Grid>
//           ))}
//           <Button startIcon={<Add />} onClick={handleAddAttribute}>Add Attribute</Button>
//         </Grid>
//       </Grid>

//       <Button
//         variant="contained"
//         sx={{ mt: 3 }}
//         onClick={handleUpdate}
//         disabled={updating}
//       >
//         {updating ? 'Updating...' : 'Update Product'}
//       </Button>
//     </Box>
//   );
// };

// export default EditProduct;
