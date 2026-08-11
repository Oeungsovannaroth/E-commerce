import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axiosInstance from '../../api/axios';
import type { Product } from '../../types/catalog';

const ProductDetails: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const response = await axiosInstance.get<{data: Product}>(`/products/${slug}`);
        setProduct(response.data.data);
      } catch (err: any) {
        setError(err.response?.data?.message || 'Product not found');
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      fetchProduct();
    }
  }, [slug]);

  if (loading) return <div className="py-20 text-center">Loading product details...</div>;
  if (error || !product) return <div className="py-20 text-center text-red-500">{error}</div>;

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-4 text-sm text-gray-500">
        <Link to="/products" className="hover:underline">Products</Link> / {product.name}
      </div>
      
      <div className="flex flex-col md:flex-row gap-10">
        {/* Images */}
        <div className="w-full md:w-1/2">
          <div className="bg-gray-100 aspect-square rounded-lg flex items-center justify-center text-gray-400 text-xl">
            Product Image Gallery
          </div>
        </div>

        {/* Details */}
        <div className="w-full md:w-1/2 space-y-6">
          <div>
            <h1 className="text-3xl font-bold">{product.name}</h1>
            <p className="text-gray-500 mt-2">SKU: {product.sku}</p>
          </div>

          <div className="flex items-end gap-3 border-b pb-6">
            <span className="text-4xl font-bold text-gray-900">${product.selling_price}</span>
            {(product.discount_value ?? 0) > 0 && (
              <span className="text-xl text-gray-500 line-through mb-1">${product.price}</span>
            )}
            {product.discount_type === 'percentage' && (
              <span className="bg-red-100 text-red-700 px-2 py-1 rounded text-sm font-bold ml-2 mb-1">
                -{product.discount_value ?? 0}% OFF
              </span>
            )}
          </div>

          <div>
            <h3 className="font-bold mb-2">Description</h3>
            <p className="text-gray-700 leading-relaxed">
              {product.description || product.short_description || 'No description available.'}
            </p>
          </div>

          <div className="space-y-4 pt-4">
            {/* Disabled Add to Cart as per Phase 2 rules */}
            <button 
              disabled 
              className="w-full bg-gray-300 text-gray-600 font-bold py-3 px-4 rounded cursor-not-allowed"
            >
              Add to Cart (Coming in Phase 5)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
