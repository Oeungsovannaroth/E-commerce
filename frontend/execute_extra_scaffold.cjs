const fs = require('fs');
const path = require('path');

const pagesDir = path.join(__dirname, 'src', 'pages');

const extraPages = {
  'auth/ForgotPassword.tsx': `
import React, { useState } from 'react';
import { authService } from '../../api/authService';
import { FormInput } from '../../components/FormInput';
import { Button } from '../../components/Button';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); setError(''); setMsg('');
    try {
      const res = await authService.forgotPassword({ email });
      setMsg(res.data?.message || 'Check your email for reset instructions.');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to request reset.');
    } finally { setLoading(false); }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-8 border rounded shadow-sm bg-white">
      <h2 className="text-2xl font-bold mb-4">Forgot Password</h2>
      {error && <div className="text-red-500 mb-4">{error}</div>}
      {msg && <div className="text-green-500 mb-4">{msg}</div>}
      <form onSubmit={handleSubmit}>
        <FormInput label="Email Address" type="email" value={email} onChange={e => setEmail(e.target.value)} required />
        <Button type="submit" isLoading={loading} className="w-full">Request Reset Link</Button>
      </form>
    </div>
  );
};
export default ForgotPassword;
`,
  'catalog/CategoryProducts.tsx': `
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axiosInstance from '../../api/axios';

const CategoryProducts = () => {
  const { slug } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axiosInstance.get(\`/categories/\${slug}\`);
        setProducts(data.data?.products || []);
      } catch (err) {
        setError('Failed to load category products');
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [slug]);

  if (loading) return <div className="p-8">Loading category products...</div>;
  if (error) return <div className="p-8 text-red-500">{error}</div>;

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Category: {slug}</h1>
      {products.length === 0 ? <p>No products found in this category.</p> : (
        <div className="grid grid-cols-3 gap-4">
          {products.map(p => (
            <div key={p.id} className="border p-4 rounded shadow-sm">
              <h3 className="font-bold">{p.name}</h3>
              <p>\${p.selling_price}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
export default CategoryProducts;
`,
  'admin/catalog/Products.tsx': `
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axiosInstance from '../../../api/axios';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axiosInstance.get('/admin/products');
        setProducts(data.data || []);
      } catch (err) {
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
                <td className="py-2 px-4 border-b">\${p.selling_price}</td>
                <td className="py-2 px-4 border-b text-right">
                  <Link to={\`/admin/products/\${p.id}/edit\`} className="text-indigo-600 mr-2 hover:underline">Edit</Link>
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
`
};

Object.entries(extraPages).forEach(([relPath, content]) => {
  const fullPath = path.join(pagesDir, relPath);
  fs.writeFileSync(fullPath, content);
  console.log('Updated:', relPath);
});
