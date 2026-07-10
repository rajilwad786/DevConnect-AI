"use client";

import { useState, useEffect, useRef } from 'react';
import API from '../../utils/api';
import Link from 'next/link';

export default function ChatRoom() {
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [username, setUsername] = useState('Anonymous Dev');
  const chatEndRef = useRef(null);

  // Fetch messages from backend
  const fetchMessages = async () => {
    try {
      const res = await API.get('/chat');
      if (res.data.success) {
        setMessages(res.data.data);
      }
    } catch (err) {
      console.error("Chat fetch error:", err);
    }
  };

  // Real-time Simulation: Har 3 second me naye messages fetch karein
  useEffect(() => {
    fetchMessages();
    const interval = setInterval(fetchMessages, 3000);
    return () => clearInterval(interval);
  }, []);

  // Auto-scroll to bottom whenever messages update
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Handle Send Message
  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    try {
      const res = await API.post('/chat', {
        sender: username,
        text: inputMessage
      });
      if (res.data.success) {
        setInputMessage('');
        fetchMessages(); // Immediate refresh
      }
    } catch (err) {
      alert("Message send nahi ho paya.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white p-6 flex flex-col justify-between">
      <div className="max-w-4xl w-full mx-auto flex-1 flex flex-col">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-6 border-b border-gray-800 pb-4">
          <div>
            <h1 className="text-3xl font-bold text-blue-500">💬 Global Dev Chatroom</h1>
            <p className="text-xs text-gray-400 mt-1">Live status: <span className="text-green-400 font-semibold">● Connected (Auto-Syncing)</span></p>
          </div>
          <Link href="/dashboard" className="bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded text-sm transition-colors">
            ← Dashboard
          </Link>
        </div>

        {/* Username/Profile Customizer Section */}
        <div className="bg-gray-900 p-3 rounded-lg border border-gray-800 mb-4 flex items-center gap-3">
          <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Your Chat Name:</label>
          <input 
            type="text" 
            value={username}
            onChange={(e) => setUsername(e.target.value || 'Anonymous Dev')}
            className="bg-gray-850 border border-gray-700 rounded px-2 py-1 text-sm font-medium text-blue-400 focus:outline-none focus:border-blue-500"
          />
        </div>

        {/* Chat Messages Window */}
        <div className="flex-1 bg-gray-900 rounded-lg border border-gray-800 p-4 overflow-y-auto max-h-[60vh] space-y-3.5 custom-scrollbar">
          {messages.map((msg) => {
            const isMe = msg.sender === username;
            return (
              <div key={msg.id} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                <div className="flex items-center gap-2 mb-0.5">
                  <span className={`text-xs font-bold ${isMe ? 'text-blue-400' : 'text-purple-400'}`}>
                    {msg.sender}
                  </span>
                  <span className="text-[10px] text-gray-500">{msg.timestamp || 'Just now'}</span>
                </div>
                <div className={`p-3 rounded-lg text-sm max-w-md ${isMe ? 'bg-blue-600 text-white rounded-tr-none' : 'bg-gray-800 text-gray-200 rounded-tl-none border border-gray-700'}`}>
                  {msg.text}
                </div>
              </div>
            );
          })}
          <div ref={chatEndRef} />
        </div>

        {/* Input Message Form */}
        <form onSubmit={handleSendMessage} className="mt-4 flex gap-3">
          <input 
            type="text" 
            placeholder="Apna message type karein..."
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            required
            className="flex-1 p-3 rounded-lg bg-gray-900 border border-gray-700 text-black focus:outline-none focus:border-blue-500 text-sm"
          />
          <button 
            type="submit"
            className="bg-blue-600 hover:bg-blue-500 px-6 rounded-lg font-bold text-sm transition-colors"
          >
            Send
          </button>
        </form>

      </div>
    </div>
  );
}