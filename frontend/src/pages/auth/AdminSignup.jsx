import { useState } from 'react';
import { motion } from 'framer-motion';
import { Input } from '../../components/common/ui/input';
import { Button } from '../../components/common/ui/button';
import { adminSignup, storeAuth } from '../../api/auth';
import { useNavigate, Link } from 'react-router-dom';

export default function AdminSignup() {
  const [form, setForm] = useState({
    corporationName: '',
    location: '',
    headName: '',
    headAadhar: '',
    workersSanitation: '',
    workersWater: '',
    workersRoads: '',
    email: '',
    password: '',
    phone: ''
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const submit = async (e) => {
    e.preventDefault();
    setMessage('');
    if (!form.email || !form.password || !form.corporationName) {
      setMessage('Required fields missing');
      return;
    }
    setLoading(true);
    try {
      // For prototype we flatten corporation fields into name + meta in headName
      const payload = {
        name: form.corporationName,
        email: form.email,
        password: form.password,
        phone: form.phone
      };
      const data = await adminSignup(payload, localStorage.getItem('token'));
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
      <div className="w-full max-w-2xl bg-white rounded-xl shadow-sm p-6 space-y-6">
        <div>
          <h1 className="text-xl md:text-2xl font-semibold tracking-tight">Create Admin (Only Existing Admin Can create an Admin)</h1>
          <p className="text-xs md:text-sm text-gray-500 mt-1">Prototype: extra corporation fields are not yet stored in backend.</p>
        </div>
        <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label className="block text-xs font-medium mb-1">Corporation Name *</label>
            <Input name="corporationName" value={form.corporationName} onChange={handleChange} placeholder="Municipal Corporation" />
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs font-medium mb-1">Location</label>
            <Input name="location" value={form.location} onChange={handleChange} placeholder="City / Region" />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1">Head / Incharge Name</label>
            <Input name="headName" value={form.headName} onChange={handleChange} placeholder="Head Name" />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1">Head Aadhar Number</label>
            <Input name="headAadhar" value={form.headAadhar} onChange={handleChange} placeholder="XXXX-XXXX-XXXX" />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1">Workers (Sanitation)</label>
            <Input name="workersSanitation" value={form.workersSanitation} onChange={handleChange} placeholder="Number" type="number" />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1">Workers (Water)</label>
            <Input name="workersWater" value={form.workersWater} onChange={handleChange} placeholder="Number" type="number" />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1">Workers (Roads)</label>
            <Input name="workersRoads" value={form.workersRoads} onChange={handleChange} placeholder="Number" type="number" />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1">Contact Phone</label>
            <Input name="phone" value={form.phone} onChange={handleChange} placeholder="Optional phone" />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1">Admin Email *</label>
            <Input name="email" type="email" value={form.email} onChange={handleChange} placeholder="admin@corp.in" />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1">Password *</label>
            <Input name="password" type="password" value={form.password} onChange={handleChange} placeholder="Password" />
          </div>
          {message && <p className={`md:col-span-2 text-sm ${message.toLowerCase().includes('success') ? 'text-green-600' : 'text-red-600'}`}>{message}</p>}
          <div className="md:col-span-2">
            <Button type="submit" disabled={loading} className="w-full">{loading ? 'Creating...' : 'Create Admin'}</Button>
          </div>
        </form>
        <div className="text-xs md:text-sm text-gray-600">
          <span>Need to sign in instead? </span>
          <Link to="/admin-signin" className="text-blue-600 hover:underline">Admin login</Link>
        </div>
      </div>
    </motion.div>
  );
}
