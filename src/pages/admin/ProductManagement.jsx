import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts, deleteProduct, createProduct, updateProduct } from '../../redux/slices/productSlice';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import Input from '../../components/common/Input';
import Spinner from '../../components/common/Spinner';
import { FiEdit, FiTrash2, FiPlus } from 'react-icons/fi';

/**
 * Product Management Page (Admin)
 * CRUD operations for products with Bilingual Support
 */
const ProductManagement = () => {
  const dispatch = useDispatch();
  const { products, loading } = useSelector((state) => state.products);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  
  // Form State
  const [formData, setFormData] = useState({
    nameEn: '',
    nameBn: '',
    descriptionEn: '',
    descriptionBn: '',
    category: 'other', // Default to 'other' for courses
    basePrice: '',
    stock: '100', // Default stock for digital products
    images: [],
    rating: '5',
    duration: '3 Months',
    customizable: false,
    featured: false,
  });

  useEffect(() => {
    dispatch(fetchProducts({}));
  }, [dispatch]);

  const handleEdit = (product) => {
    setEditingProduct(product);
    
    // Parse Bilingual Data
    let nameEn = product.name;
    let nameBn = '';
    try {
      const nameObj = JSON.parse(product.name);
      nameEn = nameObj.en || product.name;
      nameBn = nameObj.bn || '';
    } catch (e) {
      // Not JSON
    }

    let descEn = product.description;
    let descBn = '';
    try {
      const descObj = JSON.parse(product.description);
      descEn = descObj.en || product.description;
      descBn = descObj.bn || '';
    } catch (e) {
      // Not JSON
    }

    // Parse Metadata
    let rating = '5';
    let duration = '3 Months';
    if (product.materials && product.materials.length > 0) {
      product.materials.forEach(item => {
        if (item.startsWith('Rating:')) rating = item.split(':')[1].trim();
        if (item.startsWith('Duration:')) duration = item.split(':')[1].trim();
      });
    }

    setFormData({
      nameEn,
      nameBn,
      descriptionEn: descEn,
      descriptionBn: descBn,
      category: product.category,
      basePrice: product.basePrice,
      stock: product.stock,
      images: product.images || [],
      rating,
      duration,
      customizable: product.customizable,
      featured: product.featured || false,
    });
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      dispatch(deleteProduct(id));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Pack Bilingual Data
    const nameJSON = JSON.stringify({
      en: formData.nameEn,
      bn: formData.nameBn
    });

    const descriptionJSON = JSON.stringify({
      en: formData.descriptionEn,
      bn: formData.descriptionBn
    });

    // Pack Metadata into materials array
    const materials = [
      `Rating: ${formData.rating}`,
      `Duration: ${formData.duration}`
    ];

    const productData = {
      name: nameJSON,
      description: descriptionJSON,
      category: formData.category,
      basePrice: parseFloat(formData.basePrice),
      stock: parseInt(formData.stock),
      images: formData.images,
      materials: materials,
      customizable: formData.customizable,
      featured: formData.featured,
    };

    if (editingProduct) {
      dispatch(updateProduct({ productId: editingProduct._id, productData }));
    } else {
      dispatch(createProduct(productData));
    }

    setIsModalOpen(false);
    resetForm();
  };

  const resetForm = () => {
    setEditingProduct(null);
    setFormData({
      nameEn: '',
      nameBn: '',
      descriptionEn: '',
      descriptionBn: '',
      category: 'other',
      basePrice: '',
      stock: '100',
      images: [],
      rating: '5',
      duration: '3 Months',
      customizable: false,
      featured: false,
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900">Course Management</h1>
          <Button
            onClick={() => {
              resetForm();
              setIsModalOpen(true);
            }}
            className="flex items-center space-x-2"
          >
            <FiPlus className="w-5 h-5" />
            <span>Add Course</span>
          </Button>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <Spinner size="lg" />
          </div>
        ) : (
          <>
            {/* Desktop View */}
            <div className="hidden md:block bg-white rounded-xl shadow-md overflow-hidden">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Course Name (EN)
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Category
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Price
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {products.map((product) => {
                    let displayName = product.name;
                    try {
                      const nameObj = JSON.parse(product.name);
                      displayName = nameObj.en || product.name;
                    } catch (e) {}

                    return (
                      <tr key={product._id}>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="flex-shrink-0 h-10 w-10">
                              <img
                                className="h-10 w-10 rounded object-cover"
                                src={product.images?.[0] || '/placeholder-product.jpg'}
                                alt={displayName}
                              />
                            </div>
                            <div className="ml-4">
                              <div className="text-sm font-medium text-gray-900">{displayName}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-primary-100 text-primary-800 capitalize">
                            {product.category === 'other' ? 'Academy Course' : product.category}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          ৳{product.basePrice.toLocaleString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <button
                            onClick={() => handleEdit(product)}
                            className="text-primary-600 hover:text-primary-900 mr-4"
                          >
                            <FiEdit className="w-5 h-5" />
                          </button>
                          <button
                            onClick={() => handleDelete(product._id)}
                            className="text-red-600 hover:text-red-900"
                          >
                            <FiTrash2 className="w-5 h-5" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile View */}
            <div className="md:hidden space-y-4">
              {products.map((product) => {
                let displayName = product.name;
                try {
                  const nameObj = JSON.parse(product.name);
                  displayName = nameObj.en || product.name;
                } catch (e) {}

                return (
                  <div key={product._id} className="bg-white p-4 rounded-xl shadow-md space-y-4">
                    <div className="flex items-start space-x-4">
                      <img
                        src={product.images?.[0] || '/placeholder-product.jpg'}
                        alt={displayName}
                        className="w-20 h-20 rounded-lg object-cover flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <h3 className="text-base font-semibold text-gray-900 truncate">{displayName}</h3>
                        <span className="mt-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-primary-100 text-primary-800 capitalize">
                          {product.category === 'other' ? 'Academy Course' : product.category}
                        </span>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 border-t border-gray-100 pt-4">
                      <div>
                        <p className="text-xs text-gray-500 uppercase tracking-wider">Price</p>
                        <p className="text-sm font-medium text-gray-900">৳{product.basePrice.toLocaleString()}</p>
                      </div>
                    </div>

                    <div className="flex justify-end space-x-3 pt-2 border-t border-gray-100">
                      <button
                        onClick={() => handleEdit(product)}
                        className="flex items-center px-3 py-2 text-sm font-medium text-primary-600 bg-primary-50 rounded-lg hover:bg-primary-100"
                      >
                        <FiEdit className="w-4 h-4 mr-2" />
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(product._id)}
                        className="flex items-center px-3 py-2 text-sm font-medium text-red-600 bg-red-50 rounded-lg hover:bg-red-100"
                      >
                        <FiTrash2 className="w-4 h-4 mr-2" />
                        Delete
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}

        {/* Add/Edit Modal */}
        <Modal
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            resetForm();
          }}
          title={editingProduct ? 'Edit Course' : 'Add New Course'}
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Bilingual Name */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Course Name (English)"
                name="nameEn"
                value={formData.nameEn}
                onChange={(e) => setFormData({ ...formData, nameEn: e.target.value })}
                required
              />
              <Input
                label="Course Name (Bangla)"
                name="nameBn"
                value={formData.nameBn}
                onChange={(e) => setFormData({ ...formData, nameBn: e.target.value })}
                required
              />
            </div>

            {/* Bilingual Description */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description (English)
                </label>
                <textarea
                  name="descriptionEn"
                  value={formData.descriptionEn}
                  onChange={(e) => setFormData({ ...formData, descriptionEn: e.target.value })}
                  rows="3"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description (Bangla)
                </label>
                <textarea
                  name="descriptionBn"
                  value={formData.descriptionBn}
                  onChange={(e) => setFormData({ ...formData, descriptionBn: e.target.value })}
                  rows="3"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  required
                />
              </div>
            </div>

            {/* Metadata */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Input
                label="Price (Taka)"
                type="number"
                step="0.01"
                name="basePrice"
                value={formData.basePrice}
                onChange={(e) => setFormData({ ...formData, basePrice: e.target.value })}
                required
              />
              <Input
                label="Rating (1-5)"
                type="number"
                step="0.1"
                max="5"
                name="rating"
                value={formData.rating}
                onChange={(e) => setFormData({ ...formData, rating: e.target.value })}
                required
              />
              <Input
                label="Duration"
                name="duration"
                value={formData.duration}
                onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                placeholder="e.g. 3 Months"
                required
              />
            </div>

            {/* Hidden Fields for Compatibility */}
            <input type="hidden" name="category" value="other" />
            <input type="hidden" name="stock" value="100" />

            {/* Image Upload Section */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Course Thumbnail
              </label>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={async (e) => {
                  const files = Array.from(e.target.files);
                  if (files.length === 0) return;

                  // Show uploading state
                  const uploadingImages = files.map(f => URL.createObjectURL(f));
                  setFormData({ ...formData, uploadingImages });

                  try {
                    const uploadedUrls = [];
                    
                    for (const file of files) {
                      const formDataUpload = new FormData();
                      formDataUpload.append('image', file);

                      const response = await fetch('/api/upload', {
                        method: 'POST',
                        headers: {
                          'Authorization': `Bearer ${localStorage.getItem('token')}`,
                        },
                        body: formDataUpload,
                      });

                      const data = await response.json();
                      if (data.success) {
                        uploadedUrls.push(data.imageUrl);
                      }
                    }

                    setFormData({
                      ...formData,
                      images: [...(formData.images || []), ...uploadedUrls],
                      uploadingImages: null,
                    });
                  } catch (error) {
                    console.error('Upload failed:', error);
                    alert('Failed to upload images');
                    setFormData({ ...formData, uploadingImages: null });
                  }
                }}
                className="w-full px-4 py-3 sm:py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-base"
              />
              
              {/* Display uploaded images */}
              {formData.images && formData.images.length > 0 && (
                <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {formData.images.map((url, index) => (
                    <div key={index} className="relative">
                      <img
                        src={url}
                        alt={`Course ${index + 1}`}
                        className="w-full h-20 object-cover rounded"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const newImages = formData.images.filter((_, i) => i !== index);
                          setFormData({ ...formData, images: newImages });
                        }}
                        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs hover:bg-red-600"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* Show uploading state */}
              {formData.uploadingImages && (
                <div className="mt-3">
                  <p className="text-sm text-primary-600">Uploading images...</p>
                </div>
              )}
            </div>

            <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4 pt-4">
              <Button type="submit" variant="primary" fullWidth>
                {editingProduct ? 'Update Course' : 'Create Course'}
              </Button>
              <Button
                type="button"
                variant="outline"
                fullWidth
                onClick={() => {
                  setIsModalOpen(false);
                  resetForm();
                }}
              >
                Cancel
              </Button>
            </div>
          </form>
        </Modal>
      </div>
    </div>
  );
};

export default ProductManagement;
