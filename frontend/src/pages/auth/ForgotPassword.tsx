
import { useState } from 'react';
import type { FormEvent } from 'react';
import { authService } from '../../api/authService';
import { FormInput } from '../../components/FormInput';
import { Button } from '../../components/Button';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true); setError(''); setMsg('');
    try {
      const res = await authService.forgotPassword({ email });
      setMsg(res.data?.message || 'Check your email for reset instructions.');
    } catch (err: any) {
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
