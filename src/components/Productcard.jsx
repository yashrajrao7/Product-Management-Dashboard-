import React from 'react';
import { FiEdit2, FiTrash2 } from 'react-icons/fi';

export const ProductCard = ({ product, onEdit, onDelete }) => {
  const { title, price, category, rating, image } = product;
  const inStock = rating?.count > 0;

  return (
    <div className="card flex flex-col group h-full">
      <div className="relative aspect-square bg-white flex items-center justify-center border-b border-slate-100 overflow-hidden p-6">
        <img
          src={image}
          alt={title}
          className="object-contain w-full h-full transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3 flex gap-2">
          <span className="px-2 py-1 text-xs font-semibold bg-blue-600 text-white rounded-full shadow-sm capitalize">
            {category}
          </span>
        </div>
      </div>

      <div className="flex flex-col flex-1 p-6 pt-5 gap-5">
        <div className="flex-1">
          <h3 
            className="text-sm font-semibold text-slate-900 line-clamp-2 leading-tight mb-2"
            style={{ minHeight: '40px' }}
          >
            {title}
          </h3>
          <div className="flex items-center gap-2 mb-3">
            <div className="flex text-amber-400">
              {'★'.repeat(Math.round(rating?.rate || 0))}
              {'☆'.repeat(5 - Math.round(rating?.rate || 0))}
            </div>
            <span className="text-xs text-slate-500">
              ({rating?.count || 0})
            </span>
          </div>
          <div className="text-xl font-bold text-slate-900">
            ${parseFloat(price).toFixed(2)}
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-slate-100 mt-auto">
          <span
            className={`text-sm font-medium px-2 py-1 rounded-full ${inStock ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'}`}
          >
            {inStock ? 'In Stock' : 'Out of Stock'}
          </span>

          <div className="flex gap-2">
            <button
              onClick={() => onEdit(product)}
              className="product-action-btn edit"
              title="Edit Product"
            >
              <FiEdit2 size={18} />
            </button>
            <button
              onClick={() => onDelete(product.id)}
              className="product-action-btn delete"
              title="Delete Product"
            >
              <FiTrash2 size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};