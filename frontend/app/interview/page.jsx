"use client";

import { useState } from 'react';
import API from '../../utils/api';
import Link from 'next/link';

export default function InterviewSimulator() {
  const [techStack, setTechStack] = useState('React');
  const [roundType, setRoundType] = useState('Technical');
  const [questions, setQuestions] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [loading, setLoading] = useState(false);
  const [evaluation, setEvaluation] = useState(null);
  const [interviewStarted, setInterviewStarted] = useState(false);

  const startInterview = async () => {
    setLoading(true);
    try {
      const res = await API.post('/ai/interview-start', { techStack, interviewType: roundType });
      if (res.data.success) {
        setQuestions(res.data.data.questions);
        setCurrentIdx(0);
        setInterviewStarted(true);
        setEvaluation(null);
        setUserAnswer('');
      }
    } catch (err) {
      alert("Questions generate nahi ho paye.");
    } finally {
      setLoading(false);
    }
  };

  const submitAnswer = async () => {
    if (!userAnswer.trim()) return alert("Pehle apna answer type karein!");
    setLoading(true);
    setEvaluation(null);
    try {
      const res = await API.post('/ai/interview-evaluate', {
        question: questions[currentIdx],
        userAnswer
      });
      if (res.data.success) {
        setEvaluation(res.data.data);
      }
    } catch (err) {
      alert("Answer evaluate karne me dikkat aayi.");
    } finally {
      setLoading(false);
    }
  };

  const nextQuestion = () => {
    setEvaluation(null);
    setUserAnswer('');
    setCurrentIdx((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white p-6">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-8 border-b border-gray-800 pb-4">
          <h1 className="text-3xl font-bold text-blue-500">🤖 AI Interview Simulator</h1>
          <Link href="/dashboard" className="bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded text-sm transition-colors">
            ← Back to Dashboard
          </Link>
        </div>

        {/* Setup Screen */}
        {!interviewStarted ? (
          <div className="bg-gray-900 p-6 rounded-lg border border-gray-800 max-w-md mx-auto">
            <h2 className="text-xl font-semibold mb-4 text-gray-200">Configure Your Interview</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1 text-gray-400">Tech Stack / Language</label>
                <input 
                  type="text" 
                  value={techStack} 
                  onChange={(e) => setTechStack(e.target.value)}
                  className="w-full p-2 rounded bg-gray-800 border border-gray-700 text-white focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1 text-gray-400">Interview Round</label>
                <select 
                  value={roundType} 
                  onChange={(e) => setRoundType(e.target.value)}
                  className="w-full p-2 rounded bg-gray-800 border border-gray-700 text-white focus:outline-none"
                >
                  <option value="Technical">Technical Round</option>
                  <option value="HR">HR Round</option>
                  <option value="System Design">System Design</option>
                </select>
              </div>
              <button 
                onClick={startInterview} 
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-500 py-2.5 rounded font-bold transition-all disabled:bg-blue-800"
              >
                {loading ? "Generating Questions..." : "Start Free Interview"}
              </button>
            </div>
          </div>
        ) : (
          /* Active Interview Screen */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Left: Question & Answer Input */}
            <div className="bg-gray-900 p-6 rounded-lg border border-gray-800 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-xs bg-blue-900/50 border border-blue-800 text-blue-300 px-2 py-1 rounded font-semibold">
                    Question {currentIdx + 1} of {questions.length}
                  </span>
                </div>
                <h3 className="text-xl font-medium text-gray-100 mb-6 leading-relaxed">
                  "{questions[currentIdx]}"
                </h3>
                
                <label className="block text-sm font-medium mb-2 text-gray-400">Your Answer:</label>
                <textarea 
                  rows={6}
                  value={userAnswer}
                  onChange={(e) => setUserAnswer(e.target.value)}
                  disabled={evaluation}
                  placeholder="Apna answer yahan detail me type karein..."
                  className="w-full p-3 rounded bg-gray-850 border border-gray-700 text-black focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="mt-4 flex gap-3">
                {!evaluation ? (
                  <button 
                    onClick={submitAnswer}
                    disabled={loading}
                    className="flex-1 bg-green-600 hover:bg-green-500 py-2.5 rounded font-bold transition-colors disabled:bg-green-800"
                  >
                    {loading ? "Evaluating..." : "Submit Answer"}
                  </button>
                ) : (
                  currentIdx < questions.length - 1 ? (
                    <button 
                      onClick={nextQuestion}
                      className="flex-1 bg-blue-600 hover:bg-blue-500 py-2.5 rounded font-bold transition-colors"
                    >
                      Next Question →
                    </button>
                  ) : (
                    <button 
                      onClick={() => setInterviewStarted(false)}
                      className="flex-1 bg-purple-600 hover:bg-purple-500 py-2.5 rounded font-bold transition-colors"
                    >
                      Finish & Restart
                    </button>
                  )
                )}
              </div>
            </div>

            {/* Right: AI Feedback Report */}
            <div className="bg-gray-900 p-6 rounded-lg border border-gray-800 flex flex-col min-h-[350px]">
              <h2 className="text-xl font-bold text-green-400 mb-4">📊 AI Evaluation Report</h2>
              
              {!evaluation && !loading && (
                <div className="flex-1 flex flex-col items-center justify-center text-gray-500 border-2 border-dashed border-gray-800 rounded p-4 text-center">
                  <p>Aapke answer ka live report yahan dikhega.</p>
                  <p className="text-xs mt-1">Answer submit karne ke baad Gemini use check karega.</p>
                </div>
              )}

              {loading && (
                <div className="flex-1 flex flex-col items-center justify-center text-blue-400 space-y-2">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
                  <p className="text-sm">AI aapka answer read kar raha hai...</p>
                </div>
              )}

              {evaluation && (
                <div className="space-y-4">
                  <div className="bg-gray-850 p-3 rounded border border-gray-700 flex justify-between items-center">
                    <span className="text-sm text-gray-300">Answer Score:</span>
                    <span className={`text-2xl font-extrabold ${evaluation.score >= 7 ? 'text-green-400' : evaluation.score >= 4 ? 'text-yellow-400' : 'text-red-400'}`}>
                      {evaluation.score}/10
                    </span>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-blue-400 mb-1">💡 Feedback:</h4>
                    <p className="text-sm text-gray-300 leading-relaxed bg-gray-950 p-3 rounded border border-gray-850">{evaluation.constructiveFeedback}</p>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-amber-400 mb-1">🎯 Ideal Answer Includes:</h4>
                    <p className="text-sm text-gray-400 leading-relaxed bg-gray-950 p-3 rounded border border-gray-850">{evaluation.idealAnswer}</p>
                  </div>
                </div>
              )}
            </div>

          </div>
        )}
      </div>
    </div>
  );
}