
import React, { useState } from 'react';
import { analyzeResume } from '../services/geminiService';
import { AnalysisResult } from '../types';

const ResumeAnalyzer: React.FC = () => {
  const [text, setText] = useState('');
  const [target, setTarget] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const handleAnalyze = async () => {
    if (!text) return;
    setLoading(true);
    try {
      const analysis = await analyzeResume(text, target);
      setResult(analysis);
    } catch (error) {
      console.error(error);
      alert('Failed to analyze resume. Please check your API key.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-extrabold text-slate-900 mb-2">AI Resume Optimizer</h1>
        <p className="text-slate-500">Paste your resume text below to get instant feedback and improvements from Gemini.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <label className="block text-sm font-semibold text-slate-700 mb-2">Target Job (Optional)</label>
            <input 
              type="text" 
              placeholder="e.g. Senior Frontend Developer"
              value={target}
              onChange={(e) => setTarget(e.target.value)}
              className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
            />
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <label className="block text-sm font-semibold text-slate-700 mb-2">Resume Text</label>
            <textarea 
              rows={12}
              placeholder="Paste your resume content here..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all resize-none text-sm"
            ></textarea>
            <button
              onClick={handleAnalyze}
              disabled={loading || !text}
              className={`w-full mt-4 py-3 rounded-xl font-bold transition-all ${loading || !text ? 'bg-slate-200 text-slate-400 cursor-not-allowed' : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-100'}`}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                  Analyzing with AI...
                </span>
              ) : 'Scan Resume'}
            </button>
          </div>
        </div>

        <div>
          {result ? (
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden animate-fade-in">
              <div className="bg-indigo-600 p-6 text-white">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold uppercase tracking-wider opacity-80">Analysis Score</span>
                  <span className="text-4xl font-black">{result.score}/100</span>
                </div>
                <div className="mt-4 bg-white/20 h-2 rounded-full overflow-hidden">
                  <div className="h-full bg-white transition-all duration-1000" style={{ width: `${result.score}%` }}></div>
                </div>
              </div>

              <div className="p-6 space-y-6 max-h-[600px] overflow-y-auto">
                <section>
                  <h4 className="font-bold text-slate-800 mb-2 flex items-center gap-2">
                    <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    Summary
                  </h4>
                  <p className="text-sm text-slate-600 leading-relaxed">{result.summary}</p>
                </section>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <section className="bg-green-50 p-4 rounded-xl border border-green-100">
                    <h4 className="font-bold text-green-800 text-sm mb-2 flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                      Strengths
                    </h4>
                    <ul className="text-xs text-green-700 space-y-1">
                      {result.strengths.map((s, i) => <li key={i}>• {s}</li>)}
                    </ul>
                  </section>
                  <section className="bg-amber-50 p-4 rounded-xl border border-amber-100">
                    <h4 className="font-bold text-amber-800 text-sm mb-2 flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
                      Weaknesses
                    </h4>
                    <ul className="text-xs text-amber-700 space-y-1">
                      {result.weaknesses.map((w, i) => <li key={i}>• {w}</li>)}
                    </ul>
                  </section>
                </div>

                <section>
                  <h4 className="font-bold text-slate-800 mb-2">Recommendations</h4>
                  <div className="space-y-2">
                    {result.recommendations.map((r, i) => (
                      <div key={i} className="flex gap-3 p-3 bg-slate-50 rounded-lg border border-slate-100 text-sm text-slate-600">
                        <span className="flex-shrink-0 w-6 h-6 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center font-bold text-xs">{i + 1}</span>
                        {r}
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center p-12 bg-slate-50 border-2 border-dashed border-slate-200 rounded-2xl text-slate-400">
              <svg className="w-16 h-16 mb-4 opacity-20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
              <p className="font-medium">No analysis yet</p>
              <p className="text-xs">Paste your resume and click "Scan Resume" to start</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResumeAnalyzer;
