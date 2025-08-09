import React, { useState, useEffect } from 'react';
import Cards from '../components/Cards';
import { ShoppingCart } from 'lucide-react';
import { getProducts } from '../../services/productApi';

const Products = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const data = await getProducts();
      // Append full URL for images
      const productsWithImages = data.map((p) => ({
        ...p,
        image: `http://localhost:8000/uploads/${p.image}`,
      }));
      setProducts(productsWithImages);
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 flex items-center gap-2">
            {/* <ShoppingCart className="w-8 h-8 text-blue-800" /> */}
           Your uploads
          </h1>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {products.length > 0 ? (
            products.map((product) => (
              <Cards key={product._id} product={product} />
            ))
          ) : (
            <p className="text-center col-span-3 text-gray-500">
              No pics available
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Products;
