
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axiosInstance from '../../../api/axios';

const Products = () => {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axiosInstance.get('/admin/products');
        setProducts(data.data || []);
      } catch (err: any) {
        setError('Failed to load products');
      } finally { setLoading(false); }
    };
    fetchProducts();
  }, []);

  if (loading) return <div className="p-8">Loading products...</div>;
  if (error) return <div className="p-8 text-red-500">{error}</div>;

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Manage Products</h1>
      <Link to="/admin/products/create" className="inline-block mb-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">Create New Product</Link>
      {products.length === 0 ? <p>No products found.</p> : (
        <table className="min-w-full bg-white border rounded">
          <thead className="bg-gray-50">
            <tr>
              <th className="py-2 px-4 border-b text-left">Name</th>
              <th className="py-2 px-4 border-b text-left">SKU</th>
              <th className="py-2 px-4 border-b text-left">Price</th>
              <th className="py-2 px-4 border-b text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map(p => (
              <tr key={p.id} className="hover:bg-gray-50">
                <td className="py-2 px-4 border-b">{p.name}</td>
                <td className="py-2 px-4 border-b">{p.sku}</td>
                <td className="py-2 px-4 border-b">${p.selling_price}</td>
                <td className="py-2 px-4 border-b text-right">
                  <Link to={`/admin/products/${p.id}/edit`} className="text-indigo-600 mr-2 hover:underline">Edit</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};
export default Products;
