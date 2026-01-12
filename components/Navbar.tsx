
import React from 'react';
import { ViewType } from '../types';

interface NavbarProps {
  currentView: ViewType;
  setView: (view: ViewType) => void;
  isEmployer: boolean;
  setIsEmployer: (val: boolean) => void;
  userName: string;
}

const Navbar: React.FC<NavbarProps> = ({ currentView, setView, isEmployer, setIsEmployer, userName }) => {
  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-slate-200 px-4 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer" 
          onClick={() => setView(ViewType.JOB_SEARCH)}
        >
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
            HirePulse AI
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          <button 
            onClick={() => setView(isEmployer ? ViewType.EMPLOYER_DASHBOARD : ViewType.JOB_SEARCH)}
            className={`text-sm font-medium transition-colors ${currentView === (isEmployer ? ViewType.EMPLOYER_DASHBOARD : ViewType.JOB_SEARCH) ? 'text-indigo-600' : 'text-slate-600 hover:text-indigo-600'}`}
          >
            Dashboard
          </button>
          <button 
            onClick={() => setView(ViewType.JOB_SEARCH)}
            className={`text-sm font-medium transition-colors ${currentView === ViewType.JOB_SEARCH ? 'text-indigo-600' : 'text-slate-600 hover:text-indigo-600'}`}
          >
            Find Jobs
          </button>
          {!isEmployer && (
            <button 
              onClick={() => setView(ViewType.RESUME_ANALYZER)}
              className={`text-sm font-medium transition-colors ${currentView === ViewType.RESUME_ANALYZER ? 'text-indigo-600' : 'text-slate-600 hover:text-indigo-600'}`}
            >
              AI Resume Helper
            </button>
          )}
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={() => {
              setIsEmployer(!isEmployer);
              setView(isEmployer ? ViewType.JOB_SEARCH : ViewType.EMPLOYER_DASHBOARD);
            }}
            className="text-xs font-semibold px-3 py-1.5 rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors"
          >
            Switch to {isEmployer ? 'Candidate' : 'Employer'}
          </button>
          
          <button 
            onClick={() => setView(ViewType.PROFILE)}
            className={`flex items-center gap-2 group p-1 pr-3 rounded-full transition-all border ${currentView === ViewType.PROFILE ? 'bg-indigo-50 border-indigo-200' : 'bg-white border-transparent hover:bg-slate-50'}`}
          >
            <div className="w-8 h-8 rounded-full bg-indigo-100 border border-indigo-200 overflow-hidden shrink-0">
              <img src={`https://picsum.photos/seed/${userName || 'user'}/32/32`} alt="Avatar" />
            </div>
            <span className="text-sm font-medium text-slate-700 max-w-[100px] truncate">{userName || 'Set Profile'}</span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
