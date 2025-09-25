import { useState } from 'react';
import { motion } from 'framer-motion';
import { Input } from '../../components/common/ui/input';
import { Button } from '../../components/common/ui/button';
import { userSignin, storeAuth } from '../../api/auth';
import { Link, useNavigate } from 'react-router-dom';

export default function UserSignin() {
  const [phone, setPhone] = useState('+91');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const normalizeIndianPhone = (raw) => {
    let digits = raw.replace(/[^0-9]/g, '');
    digits = digits.replace(/^0+/, '');
    if (digits.startsWith('91')) digits = digits.slice(2);
    digits = digits.slice(0, 10);
    return '+91' + digits;
  };

  const submit = async (e) => {
    e.preventDefault();
    setMessage('');
    if (!password || phone === '+91') {
      setMessage('Enter phone & password');
      return;
    }
    setLoading(true);
    try {
      const data = await userSignin({ phone, password });
      storeAuth(data);
      navigate('/citizen');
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
          <h1 className="text-xl md:text-2xl font-semibold tracking-tight">Sign In</h1>
          <p className="text-xs md:text-sm text-gray-500 mt-1">Prototype: phone based login maps to a generated email internally.</p>
        </div>
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Phone</label>
            <Input
              value={phone}
              onChange={(e) => setPhone(normalizeIndianPhone(e.target.value))}
              placeholder="+91XXXXXXXXXX"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Password</label>
            <Input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Your password"
            />
          </div>
          {message && (
            <p className={`text-sm ${message.toLowerCase().includes('success') ? 'text-green-600' : 'text-red-600'}`}>{message}</p>
          )}
          <Button type="submit" disabled={loading} className="w-full text-sm md:text-base">
            {loading ? 'Signing in...' : 'Sign In'}
          </Button>
        </form>
        <div className="flex flex-col gap-2 text-xs md:text-sm text-gray-600">
          <Link to="/forgot-password" className="text-blue-600 hover:underline w-fit">Forgot password?</Link>
          <div className="flex items-center gap-1">
            <span>New user?</span>
            <Link to="/signup" className="text-blue-600 hover:underline">Create an account</Link>
          </div>
          <div className="flex items-center gap-1">
            <span>Admin?</span>
            <Link to="/admin-signin" className="text-blue-600 hover:underline">Admin login</Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
