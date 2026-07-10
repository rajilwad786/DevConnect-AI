"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import API from '../../utils/api';
import Link from 'next/link';

export default function Signup() {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const router = useRouter();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      const res = await API.post('/auth/signup', formData);
      if (res.data.success) {
        setSuccess('Account successfully ban gaya! Redirecting...');
        setTimeout(() => router.push('/login'), 2000);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Kuch galat hua. Phir se try karein.');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-900 text-white p-4">
      <div className="w-full max-w-md bg-gray-800 p-8 rounded-lg shadow-md">
        <h2 className="text-3xl font-bold text-center text-blue-500 mb-6">Create Account</h2>
        
        {error && <div className="bg-red-500 text-sm p-2 rounded mb-4">{error}</div>}
        {success && <div className="bg-green-500 text-sm p-2 rounded mb-4">{success}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Full Name</label>
            <input type="text" name="name" onChange={handleChange} required className="w-full p-2 rounded bg-gray-750 border border-gray-600 focus:outline-none focus:border-blue-500 text-black" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input type="email" name="email" onChange={handleChange} required className="w-full p-2 rounded bg-gray-750 border border-gray-600 focus:outline-none focus:border-blue-500 text-black" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input type="password" name="password" onChange={handleChange} required className="w-full p-2 rounded bg-gray-750 border border-gray-600 focus:outline-none focus:border-blue-500 text-black" />
          </div>
          <button type="submit" className="w-full bg-blue-600 py-2 rounded font-semibold hover:bg-blue-500 transition-colors">Sign Up</button>
        </form>
        <p className="mt-4 text-sm text-center text-gray-400">Pehle se account hai? <Link href="/login" className="text-blue-400 hover:underline">Login karein</Link></p>
      </div>
    </div>
  );
}