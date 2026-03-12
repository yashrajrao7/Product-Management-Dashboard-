import React, { useState, useEffect } from 'react';
import { FiX } from 'react-icons/fi';

export const ProductForm = ({ product, onSubmit, onCancel, categories }) => {
    const [formData, setFormData] = useState({
        title: '',
        price: '',
        category: '',
        description: '',
        rating: { rate: 0, count: 0 },
        image: 'https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg' // Default placeholder image
    });

    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (product) {
            setFormData(product);
        } else if (categories && categories.length > 0) {
            // Set default category to first available
            setFormData(prev => ({ ...prev, category: categories.find(c => c !== 'All') || '' }))
        }
    }, [product, categories]);

    const validate = () => {
        const newErrors = {};
        if (!formData.title.trim()) newErrors.title = 'Title is required';
        if (!formData.price || isNaN(formData.price) || Number(formData.price) <= 0) {
            newErrors.price = 'Valid price is required';
        }
        if (!formData.category) newErrors.category = 'Category is required';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validate()) {
            onSubmit(formData);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        // Clear error on change
        if (errors[name]) {
            setErrors((prev) => ({ ...prev, [name]: null }));
        }
    };

    return (
        <div className="modal-overlay">
            <div className="modal-container">
                <div className="modal-header">
                    <h2 className="modal-title">
                        {product ? 'Edit Product' : 'Add New Product'}
                    </h2>
                    <button
                        onClick={onCancel}
                        className="modal-close-btn"
                    >
                        <FiX size={20} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="modal-body">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">
                            Product Name *
                        </label>
                        <input
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            className={`input-field ${errors.title ? 'border-red-500' : ''}`}
                            placeholder="e.g. Wireless Headphones"
                        />
                        {errors.title && <p className="mt-1 text-sm text-red-500">{errors.title}</p>}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">
                                Price *
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <span className="text-slate-500 text-sm">$</span>
                                </div>
                                <input
                                    type="number"
                                    step="0.01"
                                    name="price"
                                    value={formData.price}
                                    onChange={handleChange}
                                    className={`input-field pl-7 ${errors.price ? 'border-red-500' : ''}`}
                                    placeholder="0.00"
                                    style={{ paddingLeft: '1.75rem' }}
                                />
                            </div>
                            {errors.price && <p className="mt-1 text-sm text-red-500">{errors.price}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">
                                Category *
                            </label>
                            <select
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                className={`input-field ${errors.category ? 'border-red-500' : ''}`}
                            >
                                <option value="">Select a category</option>
                                {categories.filter(c => c !== 'All').map((cat) => (
                                    <option key={cat} value={cat}>
                                        {cat.charAt(0).toUpperCase() + cat.slice(1)}
                                    </option>
                                ))}
                            </select>
                            {errors.category && <p className="mt-1 text-sm text-red-500">{errors.category}</p>}
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">
                            Description
                        </label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            rows={3}
                            className="input-field"
                            placeholder="Product description..."
                        />
                    </div>

                    <div className="flex items-center gap-3">
                        <label className="text-sm font-medium text-slate-700">In Stock:</label>
                        <input
                            type="checkbox"
                            checked={formData.rating?.count > 0}
                            onChange={(e) => setFormData(prev => ({
                                ...prev,
                                rating: { ...prev.rating, count: e.target.checked ? 100 : 0 }
                            }))}
                            className="w-4 h-4 text-blue-600 border-slate-300 rounded"
                        />
                    </div>

                    <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 mt-6">
                        <button
                            type="button"
                            onClick={onCancel}
                            className="btn btn-secondary"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="btn btn-primary"
                        >
                            {product ? 'Save Changes' : 'Create Product'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};
