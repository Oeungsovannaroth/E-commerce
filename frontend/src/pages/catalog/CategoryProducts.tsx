
import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axiosInstance from '../../api/axios';

const CategoryProducts = () => {
  const { slug } = useParams();
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axiosInstance.get(`/categories/${slug}`);
        setProducts(data.data?.products || []);
      } catch (err: any) {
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
              <p>${p.selling_price}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
export default CategoryProducts;
