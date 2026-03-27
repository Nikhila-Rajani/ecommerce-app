import React, { useState, useCallback } from 'react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../features/cart/cartSlice';
import Toast from './Toast';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const [showToast, setShowToast] = useState(false);

  const handleAddToCart = () => {
    dispatch(addToCart(product));
    setShowToast(true);
  };

  const handleClose = useCallback(() => {
    setShowToast(false);
  }, []);

  return (
    <>
      <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col overflow-hidden">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="h-48 w-full object-cover"
        />
        <div className="p-4 flex flex-col flex-grow">
          <h3 className="font-semibold text-gray-800 text-sm line-clamp-1">{product.title}</h3>
          <p className="text-gray-500 text-xs mt-1 line-clamp-2">{product.description}</p>
          <div className="mt-auto pt-3 flex items-center justify-between">
            <span className="text-indigo-600 font-bold text-lg">${product.price}</span>
            <span className="text-yellow-500 text-xs">⭐ {product.rating}</span>
          </div>
          <button
            onClick={handleAddToCart}
            className="mt-3 w-full bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white py-2 rounded-lg text-sm font-medium transition-all"
          >
            🛒 Add to Cart
          </button>
        </div>
      </div>

      {showToast && (
        <Toast
          message={`"${product.title.slice(0, 30)}..." added to cart!`}
          onClose={handleClose}
        />
      )}
    </>
  );
};

export default ProductCard;