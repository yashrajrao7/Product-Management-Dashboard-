import React from 'react';

export const Filter = ({ categories, selectedCategory, onSelectCategory }) => {
    return (
        <div className="filter-container flex gap-2 overflow-x-auto pb-2 -mb-2 scrollbar-hide">
            {categories.map((category) => (
                <button
                    key={category}
                    onClick={() => onSelectCategory(category)}
                    className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
                >
                    {category.charAt(0).toUpperCase() + category.slice(1)}
                </button>
            ))}
        </div>
    );
};
