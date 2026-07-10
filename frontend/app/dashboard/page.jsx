"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function DashboardHub() {
  const router = useRouter();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (!storedUser) {
      router.push('/login');
    } else {
      setUser(JSON.parse(storedUser));
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.clear();
    router.push('/login');
  };

  if (!user) return <div className="min-h-screen bg-gray-950 text-white flex items-center justify-center">Loading Ecosystem...</div>;

  const modules = [
    {
      title: "🤖 AI Resume Reviewer",
      desc: "Apna resume scan karwayein, ATS score check karein aur Gemini AI se missing keywords nikalwein.",
      link: "/dashboard", // Yeh iska current page hi hai jo pehle se functional hai
      color: "border-blue-500 hover:bg-blue-950/20 text-blue-400"
    },
    {
      title: "🎙️ AI Interview Simulator",
      desc: "Custom Tech Stack select karke real-time AI interview dein aur instant score aur feedback payein.",
      link: "/interview",
      color: "border-purple-500 hover:bg-purple-950/20 text-purple-400"
    },
    {
      title: "💼 Developer Job Portal",
      desc: "Top companies ki active jobs dekhein, apply karein ya fir khud recruiter ban kar vacancy post karein.",
      link: "/jobs",
      color: "border-green-500 hover:bg-green-950/20 text-green-400"
    },
    {
      title: "💬 Global Peer Chatroom",
      desc: "Duniya bhar ke developers ke sath real-time sync chat karein aur network build karein.",
      link: "/chat",
      color: "border-amber-500 hover:bg-amber-950/20 text-amber-400"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col">
      {/* Top Navbar */}
      <nav className="bg-gray-900 p-4 flex justify-between items-center border-b border-gray-800 shadow-md">
        <div className="flex items-center gap-2">
          <span className="text-xl font-extrabold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
            DevConnect AI
          </span>
          <span className="text-xs bg-gray-800 border border-gray-700 px-2 py-0.5 rounded text-gray-400 font-mono">v1.0 Suite</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-300">Welcome, <strong className="text-white">@{user.name}</strong></span>
          <button onClick={handleLogout} className="bg-red-600 hover:bg-red-500 px-3 py-1.5 rounded text-sm font-semibold transition-colors shadow">
            Logout
          </button>
        </div>
      </nav>

      {/* Grid Dashboard Content */}
      <div className="flex-1 p-8 max-w-6xl w-full mx-auto">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-100">Welcome to Your Workspace</h2>
          <p className="text-gray-400 text-sm mt-1">Ek hi space se apne saare AI models aur developer utilities ko manage karein.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {modules.map((mod, index) => (
            <div key={index} className={`bg-gray-900 p-6 rounded-xl border transition-all duration-300 transform hover:-translate-y-1 flex flex-col justify-between ${mod.color}`}>
              <div>
                <h3 className="text-xl font-bold mb-2 text-gray-100">{mod.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">{mod.desc}</p>
              </div>
              <Link href={mod.link} className="inline-block text-center bg-gray-850 hover:bg-gray-800 border border-gray-700 px-4 py-2 rounded-lg font-semibold text-sm text-white transition-all">
                Launch Module →
              </Link>
            </div>
          ))}
        </div>

        {/* Info Banner */}
        <div className="mt-8 p-4 bg-blue-950/20 border border-blue-900/50 rounded-lg text-center">
          <p className="text-xs text-blue-400">💡 <strong>Pro Tip:</strong> Open another browser tab on <code className="bg-gray-900 px-1 py-0.5 rounded text-white">/chat</code> to test instant sync messaging live!</p>
        </div>
      </div>
    </div>
  );
}git branch -M main