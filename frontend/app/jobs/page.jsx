"use client";

import { useState, useEffect } from 'react';
import API from '../../utils/api';
import Link from 'next/link';

export default function JobPortal() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Recruiter Form States
  const [newJob, setNewJob] = useState({
    title: '', company: '', location: '', salary: '', requirements: ''
  });
  const [formLoading, setFormLoading] = useState(false);

  // Fetch Jobs from backend
  const fetchJobs = async () => {
    try {
      const res = await API.get('/jobs');
      if (res.data.success) {
        setJobs(res.data.data);
      }
    } catch (err) {
      console.error("Jobs fetch karne me error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  // Form Input Change Handler
  const handleInputChange = (e) => {
    setNewJob({ ...newJob, [e.target.name]: e.target.value });
  };

  // Job Post Submit Handler
  const handlePostJob = async (e) => {
    e.preventDefault();
    setFormLoading(true);
    try {
      const res = await API.post('/jobs', newJob);
      if (res.data.success) {
        alert(res.data.message);
        setNewJob({ title: '', company: '', location: '', salary: '', requirements: '' });
        fetchJobs(); // List refresh karein
      }
    } catch (err) {
      alert("Job post nahi ho payi.");
    } finally {
      setFormLoading(false);
    }
  };

  const handleApply = (jobTitle) => {
    alert(`Safalta poorvak applied for ${jobTitle}! Recruiter ko aapka profile bhej diya gaya hai.`);
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white p-6">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-8 border-b border-gray-800 pb-4">
          <h1 className="text-3xl font-bold text-blue-500">💼 DevConnect Job Portal</h1>
          <Link href="/dashboard" className="bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded text-sm transition-colors">
            ← Back to Dashboard
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: Recruiter Panel (Job Posting) */}
          <div className="bg-gray-900 p-6 rounded-lg border border-gray-800 h-fit">
            <h2 className="text-xl font-bold text-purple-400 mb-2">📢 Recruiter Corner</h2>
            <p className="text-gray-400 text-xs mb-4">Kya aap kisi ko hire kar rahe hain? Nayi job vacancy yahan se list karein.</p>
            
            <form onSubmit={handlePostJob} className="space-y-3.5">
              <div>
                <label className="block text-xs font-medium mb-1 text-gray-300">Job Title *</label>
                <input type="text" name="title" value={newJob.title} onChange={handleInputChange} required placeholder="e.g. Node.js Expert" className="w-full p-2 rounded bg-gray-850 border border-gray-700 text-black text-sm focus:outline-none" />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1 text-gray-300">Company Name *</label>
                <input type="text" name="company" value={newJob.company} onChange={handleInputChange} required placeholder="e.g. Meta" className="w-full p-2 rounded bg-gray-850 border border-gray-700 text-black text-sm focus:outline-none" />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1 text-gray-300">Location</label>
                <input type="text" name="location" value={newJob.location} onChange={handleInputChange} placeholder="e.g. Remote / Pune" className="w-full p-2 rounded bg-gray-850 border border-gray-700 text-black text-sm focus:outline-none" />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1 text-gray-300">Salary Package</label>
                <input type="text" name="salary" value={newJob.salary} onChange={handleInputChange} placeholder="e.g. ₹12,00,000 Lpa" className="w-full p-2 rounded bg-gray-850 border border-gray-700 text-black text-sm focus:outline-none" />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1 text-gray-300">Requirements (Skills)</label>
                <input type="text" name="requirements" value={newJob.requirements} onChange={handleInputChange} placeholder="e.g. Next.js, Prisma, Redis" className="w-full p-2 rounded bg-gray-850 border border-gray-700 text-black text-sm focus:outline-none" />
              </div>
              <button type="submit" disabled={formLoading} className="w-full bg-purple-600 hover:bg-purple-500 disabled:bg-purple-800 py-2 rounded text-sm font-bold transition-all">
                {formLoading ? "Listing Job..." : "Post This Vacancy"}
              </button>
            </form>
          </div>

          {/* Right/Center Column: Live Job Feed Feed (2/3 width) */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-xl font-bold text-green-400 mb-2">🔥 Active Developer Jobs</h2>
            
            {loading ? (
              <p className="text-gray-400 text-sm">Jobs load ho rahi hain...</p>
            ) : jobs.length === 0 ? (
              <p className="text-gray-500 text-sm">Abhi koi jobs open nahi hain.</p>
            ) : (
              jobs.map((job) => (
                <div key={job.id} className="bg-gray-900 p-5 rounded-lg border border-gray-800 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:border-gray-700 transition-all">
                  <div>
                    <h3 className="text-lg font-bold text-gray-100">{job.title}</h3>
                    <p className="text-sm font-semibold text-blue-400 mb-2">{job.company} <span className="text-xs text-gray-500 font-normal">| {job.location}</span></p>
                    <p className="text-xs text-gray-400">💰 Package: <strong className="text-gray-300">{job.salary}</strong></p>
                    <p className="text-xs text-gray-400 mt-1">🛠️ Skills needed: <span className="text-gray-300">{job.requirements}</span></p>
                  </div>
                  <button 
                    onClick={() => handleApply(job.title)}
                    className="w-full md:w-auto bg-blue-600 hover:bg-blue-500 text-sm px-5 py-2 rounded font-semibold transition-colors"
                  >
                    Apply Now
                  </button>
                </div>
              ))
            )}
          </div>

        </div>

      </div>
    </div>
  );
}