import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axiosInstance from '../../api/axios';
import type { Product } from '../../types/catalog';

const ProductList: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);

  const [loading, setLoading] = useState<boolean>(true);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');

  const fetchProducts = async () => {
    setLoading(true);
    try {
      // Build query string
      const params = new URLSearchParams();
      if (search) params.append('search', search);
      if (categoryFilter) params.append('category', categoryFilter);
      
      const response = await axiosInstance.get(`/products?${params.toString()}`);
      // Assuming paginated response with data array
      setProducts(response.data.data || []);
    } catch (error) {
      console.error('Failed to fetch products', error);
    } finally {
      setLoading(false);
    }
  };

  
  useEffect(() => {
    fetchProducts();
  }, [search, categoryFilter]);

  return (
    <div className="flex flex-col md:flex-row gap-8">
      {/* Sidebar Filters */}
      <aside className="w-full md:w-64 space-y-6">
        <div>
          <h3 className="font-bold text-lg mb-4">Search</h3>
          <input
            type="text"
            placeholder="Search products..."
            className="w-full p-2 border rounded"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div>
          <h3 className="font-bold text-lg mb-4">Categories</h3>
          <select 
            className="w-full p-2 border rounded"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <option value="">All Categories</option>
            <option value="electronics">Electronics</option>
            <option value="fashion">Fashion</option>
          </select>
        </div>
      </aside>

      {/* Product Grid */}
      <div className="flex-1">
        <h2 className="text-2xl font-bold mb-6">Products</h2>
        
        {loading ? (
          <div className="flex justify-center py-10">Loading products...</div>
        ) : products.length === 0 ? (
          <div className="text-gray-500 py-10">No products found.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <div key={product.id} className="border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition">
                <div className="h-48 bg-gray-200 flex items-center justify-center text-gray-400">
                  {/* Placeholder Image */}
                  No Image
                </div>
                <div className="p-4">
                  <div className="text-xs text-gray-500 mb-1">{product.category?.name}</div>
                  <h3 className="font-bold text-lg mb-2">
                    <Link to={`/products/${product.slug}`} className="hover:text-blue-600">
                      {product.name}
                    </Link>
                  </h3>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-xl">${product.selling_price}</span>
                    {(product.discount_value ?? 0) > 0 && (
                      <span className="text-sm text-gray-500 line-through">${product.price}</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductList;
