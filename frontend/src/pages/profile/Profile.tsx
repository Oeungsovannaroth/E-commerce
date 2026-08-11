
import { useState } from 'react';
import type { FormEvent } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { FormInput } from '../../components/FormInput';
import { Button } from '../../components/Button';
import axiosInstance from '../../api/axios';

const Profile = () => {
  const { user, checkAuth } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [formData, setFormData] = useState({
    first_name: user?.first_name || '',
    last_name: user?.last_name || '',
    phone_number: user?.phone_number || ''
  });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      await axiosInstance.put('/profile', formData);
      setSuccess('Profile updated successfully!');
      checkAuth(); // refresh user data
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-8 p-8 bg-white border rounded shadow-sm">
      <h1 className="text-2xl font-bold mb-6">My Profile</h1>
      {error && <div className="bg-red-50 text-red-600 p-3 rounded mb-4">{error}</div>}
      {success && <div className="bg-green-50 text-green-600 p-3 rounded mb-4">{success}</div>}
      
      <div className="mb-8 p-4 bg-gray-50 rounded">
        <p><strong>Email:</strong> {user?.email} <span className="text-sm ml-2 px-2 py-1 bg-gray-200 rounded">{user?.email_verified_at ? 'Verified' : 'Unverified'}</span></p>
        <p><strong>Status:</strong> {user?.status}</p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-2 gap-4">
          <FormInput label="First Name" value={formData.first_name} onChange={e => setFormData({...formData, first_name: e.target.value})} required />
          <FormInput label="Last Name" value={formData.last_name} onChange={e => setFormData({...formData, last_name: e.target.value})} required />
        </div>
        <FormInput label="Phone Number" value={formData.phone_number} onChange={e => setFormData({...formData, phone_number: e.target.value})} required />
        <Button type="submit" isLoading={loading}>Update Profile</Button>
      </form>
    </div>
  );
};
export default Profile;
