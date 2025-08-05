import React, { useState, useEffect } from 'react';
import {
    Box,
    Button,
    Grid,
    TextField,
    Typography,
    MenuItem,
    FormControl,
    InputLabel,
    Select,
    IconButton,
} from '@mui/material';
import { jwtDecode } from 'jwt-decode';
import axios from 'axios';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';

const AddProduct = () => {
    const token = localStorage.getItem('token');
    const decode = jwtDecode(token);
    const tenantId = decode.userId.toString();

    const [formData, setFormData] = useState({
        name: '',
        description: '',
        brand: '',
        categoryId: '',
        subCategoryId: '',
        price: '',
        discountType: 'FLAT',
        discountValue: '',
        stock: '',
        images: [],
        attributes: [{ key: '', value: '' }],
        tags: [''],
        isActive: true,
        sku: '',
    });

    // SKU Generator
    const generateSKU = (name, brand) => {
        const namePart = name?.substring(0, 3)?.toUpperCase() || '';
        const brandPart = brand?.substring(0, 3)?.toUpperCase() || '';
        const randomPart = Math.random().toString(36).substring(2, 6).toUpperCase();
        const timestampPart = Date.now().toString().slice(-4); // last 4 digits of timestamp
        return `${brandPart}-${namePart}-${randomPart}-${timestampPart}`;
    };

    // Auto-generate SKU on name/brand change
    useEffect(() => {
        if (formData.name && formData.brand) {
            const sku = generateSKU(formData.name, formData.brand);
            setFormData((prev) => ({ ...prev, sku }));
        }
    }, [formData.name, formData.brand]);

    const handleChange = (e) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    const handleImageUpload = async (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setFormData((prev) => ({ ...prev, images: [...prev.images, reader.result] }));
            };
            reader.readAsDataURL(file);
        }
    };

    const handleRemoveImage = (index) => {
        const updated = [...formData.images];
        updated.splice(index, 1);
        setFormData((prev) => ({ ...prev, images: updated }));
    };

    const handleAttributeChange = (index, field, value) => {
        const updated = [...formData.attributes];
        updated[index][field] = value;
        setFormData((prev) => ({ ...prev, attributes: updated }));
    };

    const handleAddAttribute = () =>
        setFormData((prev) => ({
            ...prev,
            attributes: [...prev.attributes, { key: '', value: '' }],
        }));

    const handleRemoveAttribute = (index) => {
        const updated = [...formData.attributes];
        updated.splice(index, 1);
        setFormData((prev) => ({ ...prev, attributes: updated }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const payload = {
            tenantId,
            name: formData.name,
            sku: formData.sku, // Include SKU
            description: formData.description,
            brand: formData.brand,
            categoryId: formData.categoryId,
            subCategoryId: formData.subCategoryId,
            price: parseFloat(formData.price),
            stock: parseInt(formData.stock),
            images: formData.images.filter(Boolean),
            attributes: Object.fromEntries(
                formData.attributes.filter(attr => attr.key && attr.value).map(attr => [attr.key, attr.value])
            ),
            tags: formData.tags.filter(Boolean),
            discount: {
                type: formData.discountType,
                value: parseFloat(formData.discountValue),
            },
        };

        try {
            await axios.post('http://localhost:8082/products/addProduct', payload, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'application/json',
                },
            });

            alert('Product added successfully!');
        } catch (err) {
            console.error(err);
            alert('Failed to add product');
        }
    };

    return (
        <Box sx={{ maxWidth: '800px', mx: 'auto', mt: 4, p: 3 }}>
            <Typography variant="h5" gutterBottom>
                Add New Product
            </Typography>
            <form onSubmit={handleSubmit}>
                <Grid container spacing={2}>
                    <Grid item xs={12} md={4}>
                        <TextField name="name" label="Product Name *" fullWidth required value={formData.name} onChange={handleChange} />
                    </Grid>
                    <Grid item xs={12} md={4}>
                        <TextField name="brand" label="Brand *" fullWidth required value={formData.brand} onChange={handleChange} />
                    </Grid>
                    <Grid item xs={12} md={4}>
                        <TextField name="price" label="Price *" type="number" fullWidth required value={formData.price} onChange={handleChange} />
                    </Grid>
                    <Grid item xs={12} md={4}>
                        <TextField name="categoryId" label="Category ID" fullWidth value={formData.categoryId} onChange={handleChange} />
                    </Grid>
                    <Grid item xs={12} md={4}>
                        <TextField name="subCategoryId" label="Subcategory ID" fullWidth value={formData.subCategoryId} onChange={handleChange} />
                    </Grid>
                    <Grid item xs={12} md={4}>
                        <TextField name="stock" label="Stock *" type="number" fullWidth required value={formData.stock} onChange={handleChange} />
                    </Grid>
                    <Grid item xs={12} md={6}>
                        <FormControl fullWidth>
                            <InputLabel>Discount Type</InputLabel>
                            <Select name="discountType" value={formData.discountType} label="Discount Type" onChange={handleChange}>
                                <MenuItem value="FLAT">FLAT</MenuItem>
                                <MenuItem value="PERCENT">PERCENT</MenuItem>
                            </Select>
                        </FormControl>
                    </Grid>
                    <Grid item xs={12} md={6}>
                        <TextField name="discountValue" label="Discount Value" type="number" fullWidth value={formData.discountValue} onChange={handleChange} />
                    </Grid>
                    <Grid item xs={12}>
                        <TextField name="description" label="Description *" multiline rows={3} fullWidth required value={formData.description} onChange={handleChange} />
                    </Grid>

                    <Grid item xs={12}>
                        <Typography variant="subtitle1">Images</Typography>
                        {formData.images.map((img, index) => (
                            <Box key={index} sx={{ display: 'flex', gap: 1, mb: 1, alignItems: 'center' }}>
                                <img src={img} alt={`img-${index}`} width={100} height={100} style={{ objectFit: 'cover' }} />
                                <IconButton onClick={() => handleRemoveImage(index)}><DeleteIcon /></IconButton>
                            </Box>
                        ))}
                        <Button variant="outlined" component="label" startIcon={<AddIcon />}>
                            Upload Image
                            <input type="file" hidden accept="image/*" onChange={handleImageUpload} />
                        </Button>
                    </Grid>

                    <Grid item xs={12}>
                        <Typography variant="subtitle1">Attributes</Typography>
                        {formData.attributes.map((attr, index) => (
                            <Box key={index} sx={{ display: 'flex', gap: 1, mb: 1 }}>
                                <TextField label="Key" value={attr.key} onChange={(e) => handleAttributeChange(index, 'key', e.target.value)} />
                                <TextField label="Value" value={attr.value} onChange={(e) => handleAttributeChange(index, 'value', e.target.value)} />
                                <IconButton onClick={() => handleRemoveAttribute(index)}><DeleteIcon /></IconButton>
                            </Box>
                        ))}
                        <Button onClick={handleAddAttribute} startIcon={<AddIcon />}>Add Attribute</Button>
                    </Grid>
                    {/* Tags Section */}
                    <Grid item xs={12}>
                        <Typography variant="subtitle1">Tags</Typography>
                        <Box sx={{ display: 'flex', gap: 1, mb: 1 }}>
                            <TextField
                                label="New Tag"
                                value={formData.newTag || ''}
                                onChange={(e) =>
                                    setFormData((prev) => ({ ...prev, newTag: e.target.value }))
                                }
                            />
                            <Button
                                onClick={() => {
                                    const trimmedTag = formData.newTag?.trim();
                                    if (trimmedTag) {
                                        setFormData((prev) => ({
                                            ...prev,
                                            tags: [...prev.tags, trimmedTag],
                                            newTag: '',
                                        }));
                                    }
                                }}
                                startIcon={<AddIcon />}
                            >
                                Add Tag
                            </Button>
                        </Box>

                        {/* Display added tags */}
                        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                            {formData.tags.map((tag, index) => (
                                <Box
                                    key={index}
                                    sx={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        bgcolor: 'primary.light',
                                        px: 2,
                                        py: 0.5,
                                        borderRadius: 2,
                                    }}
                                >
                                    <Typography variant="body2">{tag}</Typography>
                                    <IconButton
                                        size="small"
                                        onClick={() => {
                                            const updatedTags = [...formData.tags];
                                            updatedTags.splice(index, 1);
                                            setFormData((prev) => ({
                                                ...prev,
                                                tags: updatedTags,
                                            }));
                                        }}
                                    >
                                        <DeleteIcon fontSize="small" />
                                    </IconButton>
                                </Box>
                            ))}
                        </Box>
                    </Grid>

                    {/* Display generated SKU (read-only) */}
                    <Grid item xs={12}>
                        <TextField name="sku" label="Generated SKU" value={formData.sku} fullWidth disabled />
                    </Grid>

                    <Grid item xs={12}>
                        <Button type="submit" variant="contained" fullWidth sx={{ mt: 2 }}>
                            Submit Product
                        </Button>
                    </Grid>
                </Grid>
            </form>
        </Box>
    );
};

export default AddProduct;
