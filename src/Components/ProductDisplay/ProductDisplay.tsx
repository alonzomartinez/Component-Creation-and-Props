import React from 'react';
import type { ProductDisplayProps } from '../../types';

/**
 * Displays product information with configurable display options.
 * @param product - The product information to display.
 * @param showDescription - Controls whether the product description is displayed.
 * @param showStockStatus - Controls whether the stock status is displayed.
 * @param onAddToCart - Optional callback called with the product ID.
 * @param children - Optional additional content displayed in the product card. */
export const ProductDisplay: React.FC<ProductDisplayProps> = ({
  product,
  showDescription = false,
  showStockStatus = false,
  onAddToCart,
  children,
}) => {
  return (
    <div className="p-6 border rounded-lg shadow-md bg-white">
      {product.imageUrl && (
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-48 object-cover rounded-md mb-4"
        />
      )}

      <h2 className="text-xl font-semibold">
        {product.name}
      </h2>

      <p className="text-lg font-bold mt-2">
        ${product.price.toFixed(2)}
      </p>

      {showDescription && (
        <p className="text-gray-600 mt-2">
          {product.description}
        </p>
      )}

      {showStockStatus && (
        <p
          className={`mt-2 font-medium ${
            product.inStock
              ? 'text-green-600'
              : 'text-red-600'
          }`}
        >
          {product.inStock ? 'In Stock' : 'Out of Stock'}
        </p>
      )}

      {product.inStock && onAddToCart && (
        <button
          type="button"
          onClick={() => onAddToCart(product.id)}
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Add to Cart
        </button>
      )}

      {children && (
        <div className="mt-4">
          {children}
        </div>
      )}
    </div>
  );
};
