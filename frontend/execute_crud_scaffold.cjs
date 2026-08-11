const fs = require('fs');
const path = require('path');

const pagesDir = path.join(__dirname, 'src', 'pages');

const createCrudPage = (title, endpoint) => `
import React, { useState, useEffect } from 'react';
import axiosInstance from '../../../api/axios';
import { FormInput } from '../../../components/FormInput';
import { Button } from '../../../components/Button';

const ${title.replace(/\s+/g, '')} = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: '' });
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      const { data } = await axiosInstance.get('${endpoint}');
      setItems(data.data || []);
      setError('');
    } catch (err) {
      setError('Failed to load data from ${endpoint}');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSuccessMsg('');
    setError('');
    try {
      await axiosInstance.post('${endpoint}', formData);
      setSuccessMsg('Successfully saved!');
      setShowForm(false);
      setFormData({ name: '' });
      fetchItems();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) return <div className="p-8 flex justify-center"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div></div>;

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Manage ${title}</h1>
      {error && <div className="bg-red-50 text-red-600 p-3 rounded mb-4">{error}</div>}
      {successMsg && <div className="bg-green-50 text-green-600 p-3 rounded mb-4">{successMsg}</div>}
      
      {!showForm ? (
        <Button onClick={() => setShowForm(true)} className="mb-4">Create New</Button>
      ) : (
        <form onSubmit={handleSubmit} className="mb-8 p-4 border rounded bg-gray-50">
          <FormInput 
            label="Name" 
            value={formData.name} 
            onChange={e => setFormData({ ...formData, name: e.target.value })} 
            required 
          />
          <div className="flex gap-2 mt-4">
            <Button type="submit" isLoading={isSubmitting}>Save</Button>
            <Button type="button" variant="secondary" onClick={() => setShowForm(false)}>Cancel</Button>
          </div>
        </form>
      )}

      {items.length === 0 ? (
        <div className="text-center py-8 text-gray-500 bg-white border rounded">No ${title.toLowerCase()} found.</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border rounded">
            <thead className="bg-gray-50">
              <tr>
                <th className="py-3 px-4 border-b text-left text-sm font-medium text-gray-500 uppercase">ID / Name</th>
                <th className="py-3 px-4 border-b text-right text-sm font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item, idx) => (
                <tr key={item.id || idx} className="hover:bg-gray-50">
                  <td className="py-3 px-4 border-b text-sm text-gray-900">{item.name || item.id}</td>
                  <td className="py-3 px-4 border-b text-sm text-right">
                    <button className="text-indigo-600 hover:text-indigo-900 mr-3">Edit</button>
                    <button className="text-red-600 hover:text-red-900">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
export default ${title.replace(/\s+/g, '')};
`;

const pages = {
  'admin/catalog/Subcategories.tsx': createCrudPage('Subcategories', '/admin/subcategories'),
  'admin/catalog/Brands.tsx': createCrudPage('Brands', '/admin/brands'),
  'admin/catalog/Attributes.tsx': createCrudPage('Attributes', '/admin/attributes'),
  'admin/catalog/Tags.tsx': createCrudPage('Tags', '/admin/tags'),
  'admin/catalog/Collections.tsx': createCrudPage('Collections', '/admin/collections'),
  'admin/catalog/Bundles.tsx': createCrudPage('Bundles', '/admin/bundles'),
  'admin/users/Roles.tsx': createCrudPage('Roles', '/admin/roles'),
  'admin/users/Permissions.tsx': createCrudPage('Permissions', '/admin/permissions'),
};

Object.entries(pages).forEach(([relPath, content]) => {
  const fullPath = path.join(pagesDir, relPath);
  fs.writeFileSync(fullPath, content);
  console.log('Updated CRUD for:', relPath);
});
