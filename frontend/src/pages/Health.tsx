import { useEffect, useState } from 'react';
import axiosInstance from '../api/axios';

interface HealthResponse {
  success: boolean;
  message: string;
  database: string;
}

const Health: React.FC = () => {
  const [data, setData] = useState<HealthResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchHealth = async () => {
      try {
        const response = await axiosInstance.get<HealthResponse>('/health');
        setData(response.data);
      } catch (err: any) {
        setError(err.message || 'Failed to connect to API');
      }
    };

    fetchHealth();
  }, []);

  return (
    <div className="p-8 max-w-md mx-auto mt-10 bg-white rounded-xl shadow-md space-y-4">
      <h1 className="text-2xl font-bold text-gray-900">System Health</h1>
      
      {error ? (
        <div className="p-4 bg-red-100 text-red-700 rounded-md">
          <strong>API Connection:</strong> Failed - {error}
        </div>
      ) : data ? (
        <div className="space-y-3">
          <div className="p-4 bg-green-100 text-green-800 rounded-md">
            <strong>API Connection:</strong> Connected
          </div>
          <div className={`p-4 rounded-md ${data.database === 'connected' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-700'}`}>
            <strong>MongoDB Connection:</strong> {data.database === 'connected' ? 'Connected' : 'Disconnected'}
          </div>
          <div className="p-4 bg-gray-100 text-gray-700 rounded-md">
            <strong>Message:</strong> {data.message}
          </div>
        </div>
      ) : (
        <div className="text-gray-500">Checking health status...</div>
      )}
    </div>
  );
};

export default Health;
