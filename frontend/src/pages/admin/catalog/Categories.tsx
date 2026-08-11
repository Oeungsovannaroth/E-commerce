
import { useState, useEffect } from 'react';
import axiosInstance from '../../../api/axios';

const Categories = () => {
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const { data } = await axiosInstance.get('/admin/categories');
      setCategories(data.data || []);
    } catch (err: any) {
      setError('Failed to load categories');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="p-8">Loading categories...</div>;
  if (error) return <div className="p-8 text-red-500">{error}</div>;

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Manage Categories</h1>
      <button className="mb-4 bg-blue-500 text-white px-4 py-2 rounded">Create Category</button>
      {categories.length === 0 ? <p>No categories found.</p> : (
        <table className="min-w-full bg-white border">
          <thead>
            <tr><th className="py-2 px-4 border-b">Name</th><th className="py-2 px-4 border-b">Actions</th></tr>
          </thead>
          <tbody>
            {categories.map(cat => (
              <tr key={cat.id}>
                <td className="py-2 px-4 border-b">{cat.name}</td>
                <td className="py-2 px-4 border-b">Edit | Delete</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};
export default Categories;
  