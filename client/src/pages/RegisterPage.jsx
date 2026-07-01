import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const RegisterPage = ({ auth }) => {
  const navigate = useNavigate();
  const { setUser, setToken } = auth;
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '', location: '' });
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('/api/auth/register', form);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      setToken(res.data.token);
      setUser(res.data.user);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-8 rounded-[32px] border border-white/70 bg-white/80 p-8 shadow-soft backdrop-blur-xl lg:flex-row lg:items-center">
      <div className="flex-1 space-y-4">
        <h1 className="text-3xl font-semibold text-slate-900">Create your health profile</h1>
        <p className="text-slate-600">Join the AI Rural Healthcare Guardian community and start using intelligent health support.</p>
      </div>
      <form onSubmit={handleSubmit} className="flex-1 space-y-4 rounded-[28px] border border-slate-200 bg-slate-50 p-6">
        {error ? <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-600">{error}</div> : null}
        <input className="w-full rounded-2xl border border-slate-200 px-4 py-3" placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input className="w-full rounded-2xl border border-slate-200 px-4 py-3" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input className="w-full rounded-2xl border border-slate-200 px-4 py-3" placeholder="Password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        <input className="w-full rounded-2xl border border-slate-200 px-4 py-3" placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
        <input className="w-full rounded-2xl border border-slate-200 px-4 py-3" placeholder="Location" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
        <button className="w-full rounded-2xl bg-brand-500 px-4 py-3 font-semibold text-white">Create account</button>
      </form>
    </div>
  );
};

export default RegisterPage;
