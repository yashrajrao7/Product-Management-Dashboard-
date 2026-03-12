import { useState, useEffect, useCallback, useMemo } from 'react';
import { fetchProducts, createProduct, updateProduct, deleteProduct as removeProductAPI } from '../services/api';

export const useProducts = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Filters & Search
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');

    // Pagination
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    useEffect(() => {
        const loadProducts = async () => {
            try {
                setLoading(true);
                const data = await fetchProducts();
                setProducts(data);
                setError(null);
            } catch (err) {
                setError(err.message || 'Failed to fetch products');
            } finally {
                setLoading(false);
            }
        };

        loadProducts();
    }, []);

    const addProduct = async (product) => {
        try {
            // Optimistic Update
            const optimisticProduct = { ...product, id: Date.now() }; // Temp ID
            setProducts((prev) => [optimisticProduct, ...prev]);

            const newProduct = await createProduct(product);

            // Update with real ID from API
            setProducts((prev) =>
                prev.map((p) => (p.id === optimisticProduct.id ? { ...p, id: newProduct.id } : p))
            );
            return { success: true };
        } catch (err) {
            // Revert optimistic update ideally, but here we just return error
            return { success: false, error: err.message };
        }
    };

    const editProduct = async (id, updatedData) => {
        try {
            // Optimistic update
            setProducts((prev) =>
                prev.map((p) => (p.id === id ? { ...p, ...updatedData } : p))
            );
            await updateProduct(id, updatedData);
            return { success: true };
        } catch (err) {
            return { success: false, error: err.message };
        }
    };

    const deleteProduct = async (id) => {
        try {
            // Optimistic update
            setProducts((prev) => prev.filter((p) => p.id !== id));
            await removeProductAPI(id);
            return { success: true };
        } catch (err) {
            return { success: false, error: err.message };
        }
    };

    // Derived state for filtering and searching
    const filteredProducts = useMemo(() => {
        let result = products;

        if (selectedCategory !== 'All') {
            result = result.filter((p) => p.category === selectedCategory);
        }

        if (searchQuery) {
            const lowerQuery = searchQuery.toLowerCase();
            result = result.filter((p) =>
                p.title.toLowerCase().includes(lowerQuery)
            );
        }

        return result;
    }, [products, searchQuery, selectedCategory]);

    const paginatedProducts = useMemo(() => {
        const startIndex = (currentPage - 1) * itemsPerPage;
        return filteredProducts.slice(startIndex, startIndex + itemsPerPage);
    }, [filteredProducts, currentPage, itemsPerPage]);

    const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

    // Reset page when filters change
    useEffect(() => {
        setCurrentPage(1);
    }, [searchQuery, selectedCategory]);

    const categories = useMemo(() => {
        const cats = [...new Set(products.map((p) => p.category))];
        return ['All', ...cats];
    }, [products]);

    return {
        products: paginatedProducts,
        loading,
        error,
        searchQuery,
        setSearchQuery,
        selectedCategory,
        setSelectedCategory,
        categories,
        currentPage,
        setCurrentPage,
        totalPages,
        addProduct,
        editProduct,
        deleteProduct,
    };
};
