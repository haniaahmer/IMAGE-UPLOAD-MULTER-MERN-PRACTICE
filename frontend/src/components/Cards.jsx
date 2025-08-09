// src/components/Cards.jsx
import React from 'react';

const Cards = ({ product, onAddToCart }) => {
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition p-5 flex flex-col">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-48 object-cover rounded-md mb-4"
      />
      <h2 className="text-xl font-semibold text-gray-800 mb-2">{product.name}</h2>
      <p className="text-gray-600 text-sm mb-4">{product.description}</p>
      {/* <button
        onClick={() => onAddToCart(product)}
        className="mt-auto bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded"
      >
        Add to Cart
      </button> */}
    </div>
  );
};

export default Cards;
