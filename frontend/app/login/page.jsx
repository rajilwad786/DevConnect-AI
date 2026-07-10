"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import API from '../../utils/api';
import Link from 'next/link';

export default function Login() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const router = useRouter();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await API.post('/auth/login', formData);
      if (res.data.success) {
        localStorage.setItem('token', res.data.token);
        localStorage.setItem('user', JSON.stringify(res.data.user));
        router.push('/dashboard'); // Login ke baad direct dashboard par bhejein
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Email ya Password galat hai.');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-900 text-white p-4">
      <div className="w-full max-w-md bg-gray-800 p-8 rounded-lg shadow-md">
        <h2 className="text-3xl font-bold text-center text-blue-500 mb-6">Welcome Back</h2>
        
        {error && <div className="bg-red-500 text-sm p-2 rounded mb-4">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Email Address</label>
            <input type="email" name="email" onChange={handleChange} required className="w-full p-2 rounded bg-gray-750 border border-gray-600 focus:outline-none focus:border-blue-500 text-black" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input type="password" name="password" onChange={handleChange} required className="w-full p-2 rounded bg-gray-750 border border-gray-600 focus:outline-none focus:border-blue-500 text-black" />
          </div>
          <button type="submit" className="w-full bg-blue-600 py-2 rounded font-semibold hover:bg-blue-500 transition-colors">Log In</button>
        </form>
        <p className="mt-4 text-sm text-center text-gray-400">Naya account banana hai? <Link href="/signup" className="text-blue-400 hover:underline">Register karein</Link></p>
      </div>
    </div>
  );
}