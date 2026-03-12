import React, { useState } from 'react';
import { useProducts } from '../hooks/useProducts';
import { ProductCard } from '../components/Productcard';
import { SearchBar } from '../components/Searchbar';
import { Filter } from '../components/Filter';
import { Pagination } from '../components/Pagination';
import { ProductForm } from '../components/Productform';
import { FiPlus, FiAlertCircle, FiSearch } from 'react-icons/fi';

export const Dashboard = () => {
    const {
        products,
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
    } = useProducts();

    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);

    const handleCreateNew = () => {
        setEditingProduct(null);
        setIsFormOpen(true);
    };

    const handleEdit = (product) => {
        setEditingProduct(product);
        setIsFormOpen(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            await deleteProduct(id);
        }
    };

    const handleFormSubmit = async (formData) => {
        if (editingProduct) {
            await editProduct(editingProduct.id, formData);
        } else {
            await addProduct(formData);
        }
        setIsFormOpen(false);
    };

    // Modern Skeleton Loader
    const renderSkeletons = () => (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="card p-5 animate-pulse flex flex-col gap-4">
                    <div className="aspect-square bg-slate-200 rounded-lg w-full"></div>
                    <div className="flex-1 space-y-3 pt-2">
                        <div className="h-4 bg-slate-200 rounded" style={{ width: '75%' }}></div>
                        <div className="h-4 bg-slate-200 rounded" style={{ width: '50%' }}></div>
                        <div className="h-6 bg-slate-200 rounded mt-4" style={{ width: '25%' }}></div>
                        <div className="h-10 bg-slate-200 rounded w-full mt-auto"></div>
                    </div>
                </div>
            ))}
        </div>
    );

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col">
            {/* Header Area */}
            <header className="dashboard-header">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row md:items-center justify-between py-4 gap-4">
                        <div>
                            <h1 className="dashboard-title">
                                Product Dashboard
                            </h1>
                            <p className="dashboard-subtitle">
                               Take control of your inventory like a pro!
                            </p>
                        </div>

                        <div className="dashboard-actions">
                            <SearchBar onSearch={setSearchQuery} />
                            <button
                                onClick={handleCreateNew}
                                className="btn btn-primary sm:flex"
                                style={{ whiteSpace: 'nowrap' }}
                            >
                                <FiPlus style={{ marginRight: '0.5rem' }} /> Add Product
                            </button>
                        </div>
                    </div>

                    {/* Filter Area */}
                    <div className="dashboard-filter-row">
                        <Filter
                            categories={categories}
                            selectedCategory={selectedCategory}
                            onSelectCategory={setSelectedCategory}
                        />

                        <button
                            onClick={handleCreateNew}
                            className="btn btn-primary shrink-0 sm:hidden"
                            title="Add Product"
                        >
                            <FiPlus />
                        </button>
                    </div>
                </div>
            </header>

            {/* Main Content Area */}
            <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
                {error ? (
                    <div className="error-state">
                        <FiAlertCircle size={48} className="mb-4 text-red-500" />
                        <h2 className="text-lg font-semibold mb-2">Error Loading Products</h2>
                        <p>{error}</p>
                    </div>
                ) : loading ? (
                    renderSkeletons()
                ) : products.length === 0 ? (
                    <div className="empty-state">
                        <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mb-6" style={{ width: '6rem', height: '6rem' }}>
                            <FiSearch size={32} className="text-slate-400" />
                        </div>
                        <h2 className="text-xl font-medium text-slate-900 mb-2">No products found</h2>
                        <p className="text-slate-500 max-w-md">
                            We couldn't find any products matching your current filters and search query. Try adjusting your criteria.
                        </p>
                        <button
                            onClick={() => {
                                setSearchQuery('');
                                setSelectedCategory('All');
                            }}
                            className="mt-6 text-blue-600 font-medium"
                            style={{ background: 'none', border: 'none', cursor: 'pointer' }}
                        >
                            Clear all filters
                        </button>
                    </div>
                ) : (
                    <>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {products.map((product) => (
                                <ProductCard
                                    key={product.id}
                                    product={product}
                                    onEdit={handleEdit}
                                    onDelete={handleDelete}
                                />
                            ))}
                        </div>

                        <Pagination
                            currentPage={currentPage}
                            totalPages={totalPages}
                            onPageChange={setCurrentPage}
                        />
                    </>
                )}
            </main>

            {/* Form Modal */}
            {isFormOpen && (
                <ProductForm
                    product={editingProduct}
                    categories={categories}
                    onClose={() => setIsFormOpen(false)}
                    onCancel={() => setIsFormOpen(false)}
                    onSubmit={handleFormSubmit}
                />
            )}
        </div>
    );
};
