import { useState } from 'react';
import { motion } from 'framer-motion';
import { Input } from '../../components/common/ui/input';
import { Button } from '../../components/common/ui/button';
import { adminSignin, storeAuth } from '../../api/auth';
import { useNavigate, Link } from 'react-router-dom';

export default function AdminSignin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setMessage('');
    if (!email || !password) {
      setMessage('Email and password required');
      return;
    }
    setLoading(true);
    try {
      const data = await adminSignin({ email, password });
      storeAuth(data);
      navigate('/admin');
    } catch (e) {
      setMessage(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      className="min-h-[70vh] flex items-start md:items-center justify-center px-4 py-8"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.35 }}
    >
      <div className="w-full max-w-md bg-white rounded-xl shadow-sm p-6 space-y-6">
        <div>
          <h1 className="text-xl md:text-2xl font-semibold tracking-tight">Admin Login</h1>
          <p className="text-xs md:text-sm text-gray-500 mt-1">Restricted access area.</p>
        </div>
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Email</label>
            <Input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="admin@corp.in" />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Password</label>
            <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" />
          </div>
          {message && (
            <p className={`text-sm ${message.toLowerCase().includes('success') ? 'text-green-600' : 'text-red-600'}`}>{message}</p>
          )}
          <Button type="submit" disabled={loading} className="w-full text-sm md:text-base">
            {loading ? 'Signing in...' : 'Sign In'}
          </Button>
        </form>
        <div className="flex flex-col gap-2 text-xs md:text-sm text-gray-600">
          <div className="flex items-center gap-1">
            <span>Need to create an admin?</span>
            <Link to="/admin-signup" className="text-blue-600 hover:underline">Add Admin</Link>
          </div>
          <div className="flex items-center gap-1">
            <span>User instead?</span>
            <Link to="/signin" className="text-blue-600 hover:underline">User login</Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
