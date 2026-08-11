const fs = require('fs');
const path = require('path');

const pagesDir = path.join(__dirname, 'src', 'pages');

const pages = {
  // Phase 1 - Admin Users CRUD Example
  'admin/users/Users.tsx': `
import React, { useState, useEffect } from 'react';
import axiosInstance from '../../../api/axios';
import { Link } from 'react-router-dom';

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const { data } = await axiosInstance.get('/admin/users');
      setUsers(data.data || []);
      setError('');
    } catch (err) {
      setError('Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="p-8">Loading users...</div>;
  if (error) return <div className="p-8 text-red-500">{error}</div>;

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Manage Users</h1>
      {users.length === 0 ? <p>No users found.</p> : (
        <table className="min-w-full bg-white border">
          <thead>
            <tr>
              <th className="py-2 px-4 border-b">Name</th>
              <th className="py-2 px-4 border-b">Email</th>
              <th className="py-2 px-4 border-b">Status</th>
              <th className="py-2 px-4 border-b">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user.id}>
                <td className="py-2 px-4 border-b">{user.first_name} {user.last_name}</td>
                <td className="py-2 px-4 border-b">{user.email}</td>
                <td className="py-2 px-4 border-b">{user.status}</td>
                <td className="py-2 px-4 border-b">
                  <Link to={\`/admin/users/\${user.id}\`} className="text-blue-500 hover:underline">View</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};
export default Users;
  `,
  // Additional CRUD components follow a similar pattern
  'admin/catalog/Categories.tsx': `
import React, { useState, useEffect } from 'react';
import axiosInstance from '../../../api/axios';

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const { data } = await axiosInstance.get('/admin/categories');
      setCategories(data.data || []);
    } catch (err) {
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
  `
};

Object.entries(pages).forEach(([relPath, content]) => {
  const fullPath = path.join(pagesDir, relPath);
  const dir = path.dirname(fullPath);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(fullPath, content);
  console.log('Updated:', relPath);
});
