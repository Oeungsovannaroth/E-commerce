
import { useState, useEffect } from 'react';
import type { FormEvent } from 'react';
import axiosInstance from '../../api/axios';
import { FormInput } from '../../components/FormInput';
import { Button } from '../../components/Button';

const Addresses = () => {
  const [addresses, setAddresses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({ label: '', address_line_1: '', city: '', state: '', postal_code: '', country: '' });

  useEffect(() => { fetchAddresses(); }, []);

  const fetchAddresses = async () => {
    try {
      const { data } = await axiosInstance.get('/addresses');
      setAddresses(data.data || []);
      setError('');
    } catch (err: any) {
      setError('Failed to load addresses');
    } finally { setLoading(false); }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await axiosInstance.post('/addresses', formData);
      setSuccessMsg('Address added!');
      setShowForm(false);
      fetchAddresses();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to add address');
    } finally { setIsSubmitting(false); }
  };

  if (loading) return <div className="p-8">Loading addresses...</div>;

  return (
    <div className="max-w-4xl mx-auto mt-8 p-8 bg-white border rounded shadow-sm">
      <h1 className="text-2xl font-bold mb-4">My Addresses</h1>
      {error && <div className="bg-red-50 text-red-600 p-3 rounded mb-4">{error}</div>}
      {successMsg && <div className="bg-green-50 text-green-600 p-3 rounded mb-4">{successMsg}</div>}
      
      {!showForm ? (
        <Button onClick={() => setShowForm(true)} className="mb-6">Add New Address</Button>
      ) : (
        <form onSubmit={handleSubmit} className="mb-8 p-4 border rounded bg-gray-50">
          <FormInput label="Label (e.g. Home, Work)" value={formData.label} onChange={e => setFormData({...formData, label: e.target.value})} required />
          <FormInput label="Address Line 1" value={formData.address_line_1} onChange={e => setFormData({...formData, address_line_1: e.target.value})} required />
          <div className="grid grid-cols-2 gap-4">
            <FormInput label="City" value={formData.city} onChange={e => setFormData({...formData, city: e.target.value})} required />
            <FormInput label="State" value={formData.state} onChange={e => setFormData({...formData, state: e.target.value})} required />
            <FormInput label="Postal Code" value={formData.postal_code} onChange={e => setFormData({...formData, postal_code: e.target.value})} required />
            <FormInput label="Country" value={formData.country} onChange={e => setFormData({...formData, country: e.target.value})} required />
          </div>
          <div className="flex gap-2 mt-4">
            <Button type="submit" isLoading={isSubmitting}>Save Address</Button>
            <Button type="button" variant="secondary" onClick={() => setShowForm(false)}>Cancel</Button>
          </div>
        </form>
      )}

      {addresses.length === 0 ? <p className="text-gray-500">No addresses saved.</p> : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {addresses.map(addr => (
            <div key={addr.id} className="p-4 border rounded relative">
              {addr.is_default && <span className="absolute top-2 right-2 bg-indigo-100 text-indigo-800 text-xs px-2 py-1 rounded">Default</span>}
              <h3 className="font-bold">{addr.label}</h3>
              <p className="text-gray-600">{addr.address_line_1}</p>
              <p className="text-gray-600">{addr.city}, {addr.state} {addr.postal_code}</p>
              <p className="text-gray-600">{addr.country}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
export default Addresses;
