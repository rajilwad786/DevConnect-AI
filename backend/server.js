import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import jwt from 'jsonwebtoken';

// Environment variables load karein
dotenv.config();

const app = express();

// ⚠️ MIDDLEWARES (CORS sabse upar hona chahiye)
app.use(cors());
app.use(express.json());

// Free Gemini AI Initialize karein
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// ==========================================
// 1. MOCK DATABASES (Temporary In-Memory Storage)
// ==========================================
let jobsList = [
  {
    id: "1",
    title: "Frontend Engineer (React)",
    company: "Google",
    location: "Remote / Bangalore",
    salary: "₹18,00,000 - ₹24,00,000",
    requirements: "React, JavaScript, Tailwind CSS"
  },
  {
    id: "2",
    title: "Backend Developer (Node.js)",
    company: "Amazon",
    location: "Hyderabad",
    salary: "₹22,00,000 - ₹30,00,000",
    requirements: "Node.js, Express, PostgreSQL"
  }
];

let chatMessages = [
  { id: "1", sender: "System", text: "Welcome to DevConnect General Room! Say Hi to everyone. 👋", timestamp: "00:00" }
];


// ==========================================
// 2. CORE ROUTES / ENDPOINTS
// ==========================================

// Test Route
app.get('/', (req, res) => {
  res.send("🚀 DevConnect AI Master Backend Running Perfectly!");
});

// --- AUTH ROUTES (Bypassed for Testing) ---
app.post('/api/auth/signup', async (req, res) => {
  const { email, password, name } = req.body;
  console.log("Signup Request:", { email, name });
  return res.status(201).json({ success: true, message: "Account successfully ban gaya!" });
});

app.post('/api/auth/login', async (req, res) => {
  const { email } = req.body;
  const token = jwt.sign({ id: "mock-id" }, process.env.JWT_SECRET || "secret", { expiresIn: '1d' });
  return res.status(200).json({
    success: true,
    token,
    user: { id: "mock-id", name: email.split('@')[0], email }
  });
});

// --- AI RESUME ROUTE ---
app.post('/api/ai/resume-review', async (req, res) => {
  const { resumeText, targetJobTitle } = req.body;
  try {
    const prompt = `Analyze this resume for ${targetJobTitle}. Return data strictly in valid JSON format with keys: atsScore (number out of 100), missingKeywords (array of strings), improvementTips (array of strings). Do not wrap the JSON in markdown code blocks. Resume: ${resumeText}`;
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    res.json({ success: true, data: JSON.parse(response.text.trim()) });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// --- AI INTERVIEW ROUTES ---
app.post('/api/ai/interview-start', async (req, res) => {
  const { techStack, interviewType } = req.body;
  try {
    const prompt = `You are a senior interviewer conducting a ${interviewType} interview for a ${techStack} developer role. Generate exactly 3 technical interview questions. Return data strictly in valid JSON format with a single key 'questions' which is an array of strings. Do not wrap in markdown blocks.`;
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    res.json({ success: true, data: JSON.parse(response.text.trim()) });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.post('/api/ai/interview-evaluate', async (req, res) => {
  const { question, userAnswer } = req.body;
  try {
    const prompt = `Review this interview answer. Question: "${question}", User Answer: "${userAnswer}". Evaluate it and return data strictly in valid JSON format with keys: isCorrect (boolean), score (number out of 10), constructiveFeedback (string), idealAnswer (string). Do not wrap in markdown blocks.`;
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    res.json({ success: true, data: JSON.parse(response.text.trim()) });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// --- JOB PORTAL ROUTES ---
app.get('/api/jobs', (req, res) => {
  res.json({ success: true, data: jobsList });
});

app.post('/api/jobs', (req, res) => {
  const { title, company, location, salary, requirements } = req.body;
  const newJob = {
    id: String(jobsList.length + 1),
    title,
    company,
    location: location || "Remote",
    salary: salary || "Not Disclosed",
    requirements: requirements || "Any Tech Stack"
  };
  jobsList.unshift(newJob);
  res.json({ success: true, message: "Job successfully post ho gayi!", data: newJob });
});

// --- REAL-TIME CHAT ROUTES ---
app.get('/api/chat', (req, res) => {
  res.json({ success: true, data: chatMessages });
});

app.post('/api/chat', (req, res) => {
  const { sender, text } = req.body;
  const newMessage = {
    id: String(chatMessages.length + 1),
    sender,
    text,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  };
  chatMessages.push(newMessage);
  res.json({ success: true, data: newMessage });
});

// ==========================================
// 3. SERVER INITIALIZATION
// ==========================================
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Free Server with AI, Auth, Jobs, & Chat running on port ${PORT}`);
});