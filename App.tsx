
import React, { useState, useEffect } from 'react';
import { ViewType, Job, Application, CandidateProfile, EmployerProfile } from './types';
import { INITIAL_JOBS } from './constants';
import Navbar from './components/Navbar';
import JobCard from './components/JobCard';
import ResumeAnalyzer from './components/ResumeAnalyzer';
import ProfileEditor from './components/ProfileEditor';
import { generateJobDescription } from './services/geminiService';

const App: React.FC = () => {
  const [currentView, setView] = useState<ViewType>(ViewType.JOB_SEARCH);
  const [isEmployer, setIsEmployer] = useState(false);
  const [jobs, setJobs] = useState<Job[]>(INITIAL_JOBS);
  const [applications, setApplications] = useState<Application[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Profile State
  const [candidateProfile, setCandidateProfile] = useState<CandidateProfile | null>(null);
  const [employerProfile, setEmployerProfile] = useState<EmployerProfile | null>(null);

  // Employer UI State
  const [selectedJobId, setSelectedJobId] = useState<string | null>(null);
  const [newJobTitle, setNewJobTitle] = useState('');
  const [newJobRequirements, setNewJobRequirements] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedDesc, setGeneratedDesc] = useState('');

  // Load profiles on mount
  useEffect(() => {
    const savedCandidate = localStorage.getItem('hp_candidate_profile');
    if (savedCandidate) setCandidateProfile(JSON.parse(savedCandidate));

    const savedEmployer = localStorage.getItem('hp_employer_profile');
    if (savedEmployer) setEmployerProfile(JSON.parse(savedEmployer));

    const savedApps = localStorage.getItem('hp_applications');
    if (savedApps) setApplications(JSON.parse(savedApps));
  }, []);

  // Sync applications to localStorage
  useEffect(() => {
    localStorage.setItem('hp_applications', JSON.stringify(applications));
  }, [applications]);

  const handleApply = (job: Job) => {
    const alreadyApplied = applications.some(a => a.jobId === job.id);
    if (alreadyApplied) {
      alert('You have already applied for this position.');
      return;
    }

    const newApp: Application = {
      id: Math.random().toString(36).substr(2, 9),
      jobId: job.id,
      jobTitle: job.title,
      company: job.company,
      applicantName: candidateProfile?.name || "Alex Candidate",
      applicantEmail: candidateProfile?.email || "alex@example.com",
      status: 'Pending',
      appliedDate: new Date().toISOString().split('T')[0]
    };
    
    setApplications([...applications, newApp]);
    alert(`Successfully applied to ${job.company}!`);
  };

  const updateApplicationStatus = (appId: string, newStatus: Application['status']) => {
    setApplications(prev => prev.map(app => 
      app.id === appId ? { ...app, status: newStatus } : app
    ));
  };

  const handleSaveProfile = (profile: any) => {
    if (isEmployer) {
      setEmployerProfile(profile);
      localStorage.setItem('hp_employer_profile', JSON.stringify(profile));
    } else {
      setCandidateProfile(profile);
      localStorage.setItem('hp_candidate_profile', JSON.stringify(profile));
    }
  };

  const handleGenerateDescription = async () => {
    if (!newJobTitle || !newJobRequirements) return;
    setIsGenerating(true);
    try {
      const desc = await generateJobDescription(newJobTitle, employerProfile?.companyName || 'Your Company', newJobRequirements);
      setGeneratedDesc(desc);
    } catch (error) {
      console.error(error);
      alert('Generation failed.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handlePostJob = () => {
    const newJob: Job = {
      id: Math.random().toString(36).substr(2, 9),
      title: newJobTitle,
      company: employerProfile?.companyName || 'Your Company',
      location: 'Remote',
      type: 'Full-time',
      salary: '$100k - $150k',
      category: 'Engineering',
      description: generatedDesc,
      postedDate: new Date().toISOString().split('T')[0],
      logo: `https://picsum.photos/seed/${employerProfile?.companyName || 'company'}/100/100`
    };
    setJobs([newJob, ...jobs]);
    setView(ViewType.EMPLOYER_DASHBOARD);
    setNewJobTitle('');
    setNewJobRequirements('');
    setGeneratedDesc('');
    alert('Job posted successfully!');
  };

  const filteredJobs = jobs.filter(j => 
    j.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    j.company.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusColor = (status: Application['status']) => {
    switch (status) {
      case 'Pending': return 'bg-amber-100 text-amber-700';
      case 'Interview': return 'bg-blue-100 text-blue-700';
      case 'Offered': return 'bg-green-100 text-green-700';
      case 'Rejected': return 'bg-red-100 text-red-700';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  const currentUserName = isEmployer ? employerProfile?.name : candidateProfile?.name;

  return (
    <div className="min-h-screen pb-20">
      <Navbar 
        currentView={currentView} 
        setView={setView} 
        isEmployer={isEmployer} 
        setIsEmployer={setIsEmployer}
        userName={currentUserName || ''}
      />

      <main className="max-w-7xl mx-auto px-4 pt-8">
        {currentView === ViewType.JOB_SEARCH && (
          <div className="space-y-10 animate-fade-in">
            {/* Hero Section */}
            <div className="relative rounded-3xl overflow-hidden bg-indigo-600 p-8 md:p-16 text-white text-center shadow-xl">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <svg className="w-64 h-64" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path></svg>
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold mb-4 relative z-10">Find your dream job with AI</h1>
              <p className="text-indigo-100 text-lg md:text-xl mb-8 max-w-2xl mx-auto relative z-10">
                Thousands of curated opportunities from leading tech companies, optimized with intelligent matching.
              </p>
              
              <div className="max-w-2xl mx-auto flex flex-col md:flex-row gap-3 relative z-10">
                <div className="flex-grow relative">
                  <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                  <input 
                    type="text" 
                    placeholder="Search by job title, company..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 rounded-2xl text-slate-900 shadow-lg focus:ring-4 focus:ring-indigo-400 outline-none transition-all"
                  />
                </div>
                <button className="px-8 py-4 bg-white text-indigo-600 font-bold rounded-2xl shadow-lg hover:bg-slate-50 transition-all active:scale-95">
                  Search
                </button>
              </div>
            </div>

            {/* Jobs Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredJobs.length > 0 ? (
                filteredJobs.map(job => (
                  <JobCard key={job.id} job={job} onApply={handleApply} />
                ))
              ) : (
                <div className="col-span-full py-20 text-center text-slate-400">
                  <p className="text-xl font-medium">No jobs found matching your search.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {currentView === ViewType.RESUME_ANALYZER && <ResumeAnalyzer />}

        {currentView === ViewType.PROFILE && (
          <ProfileEditor 
            isEmployer={isEmployer} 
            onSave={handleSaveProfile} 
            initialProfile={isEmployer ? employerProfile : candidateProfile} 
          />
        )}

        {currentView === ViewType.EMPLOYER_DASHBOARD && (
          <div className="animate-fade-in space-y-8">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-bold text-slate-900">Employer Dashboard</h1>
                <p className="text-slate-500">Manage your active listings and evaluate applicants.</p>
              </div>
              <button 
                onClick={() => setView(ViewType.POST_JOB)}
                className="px-6 py-3 bg-indigo-600 text-white font-bold rounded-xl shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all flex items-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
                Post New Job
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Job Listings Column */}
              <div className="lg:col-span-2 space-y-4">
                <h2 className="text-xl font-bold text-slate-800 mb-4">Your Job Listings</h2>
                {jobs.filter(j => j.company === (employerProfile?.companyName || 'Your Company') || j.id === '1').map(job => {
                  const jobApps = applications.filter(a => a.jobId === job.id);
                  const isSelected = selectedJobId === job.id;
                  
                  return (
                    <div 
                      key={job.id} 
                      onClick={() => setSelectedJobId(job.id)}
                      className={`p-5 rounded-2xl border transition-all cursor-pointer ${isSelected ? 'border-indigo-500 bg-indigo-50/30 ring-1 ring-indigo-500' : 'border-slate-200 bg-white hover:border-indigo-300 shadow-sm'}`}
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-bold text-slate-900">{job.title}</h3>
                          <p className="text-sm text-slate-500">{job.category} • Posted {job.postedDate}</p>
                        </div>
                        <div className="text-right">
                          <span className="text-xs font-bold bg-white px-3 py-1 rounded-full border border-slate-200 shadow-sm">
                            {jobApps.length} Applicants
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Applicants Column */}
              <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6">
                <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                  <svg className="w-6 h-6 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
                  Applicants
                </h2>
                
                {!selectedJobId ? (
                  <div className="text-center py-20 text-slate-400">
                    <p className="text-sm">Select a job listing to view specific applicants.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {applications.filter(a => a.jobId === selectedJobId).length === 0 ? (
                      <div className="text-center py-10 text-slate-400">
                        <p className="text-sm">No applications yet for this role.</p>
                      </div>
                    ) : (
                      applications.filter(a => a.jobId === selectedJobId).map(app => (
                        <div key={app.id} className="p-4 rounded-xl border border-slate-100 bg-slate-50/50 space-y-3">
                          <div className="flex justify-between items-start">
                            <div>
                              <div className="font-bold text-slate-900">{app.applicantName}</div>
                              <div className="text-xs text-slate-500">{app.applicantEmail}</div>
                            </div>
                            <span className="text-[10px] text-slate-400">{app.appliedDate}</span>
                          </div>
                          
                          <div className="pt-2 flex flex-col gap-2">
                            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Update Status</label>
                            <select 
                              value={app.status}
                              onChange={(e) => updateApplicationStatus(app.id, e.target.value as Application['status'])}
                              className={`w-full p-2 rounded-lg text-xs font-bold border-none ring-1 ring-slate-200 focus:ring-2 focus:ring-indigo-500 transition-all ${getStatusColor(app.status)}`}
                            >
                              <option value="Pending">Pending</option>
                              <option value="Interview">Interviewing</option>
                              <option value="Offered">Offered</option>
                              <option value="Rejected">Rejected</option>
                            </select>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {currentView === ViewType.POST_JOB && (
          <div className="max-w-3xl mx-auto animate-fade-in">
             <div className="mb-8">
              <button onClick={() => setView(ViewType.EMPLOYER_DASHBOARD)} className="text-indigo-600 text-sm font-bold flex items-center gap-1 mb-4">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
                Back to Dashboard
              </button>
              <h1 className="text-3xl font-extrabold text-slate-900">Post a Job</h1>
              <p className="text-slate-500">Let Gemini help you write a perfect job description.</p>
            </div>

            <div className="space-y-6">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">Job Title</label>
                    <input 
                      type="text" 
                      value={newJobTitle}
                      onChange={(e) => setNewJobTitle(e.target.value)}
                      placeholder="e.g. Senior Product Manager"
                      className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">Key Requirements</label>
                    <input 
                      type="text" 
                      value={newJobRequirements}
                      onChange={(e) => setNewJobRequirements(e.target.value)}
                      placeholder="e.g. 5+ years exp, React, Node"
                      className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                    />
                  </div>
                </div>
                <button 
                  onClick={handleGenerateDescription}
                  disabled={isGenerating || !newJobTitle}
                  className="w-full py-3 bg-indigo-50 text-indigo-600 font-bold rounded-xl border border-indigo-100 hover:bg-indigo-100 transition-all disabled:opacity-50"
                >
                  {isGenerating ? 'Generating with Gemini AI...' : 'Generate Description with AI'}
                </button>
              </div>

              {generatedDesc && (
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Job Description (Preview & Edit)</label>
                  <textarea 
                    rows={15}
                    value={generatedDesc}
                    onChange={(e) => setGeneratedDesc(e.target.value)}
                    className="w-full px-4 py-3 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 transition-all resize-none text-sm leading-relaxed"
                  ></textarea>
                  <button 
                    onClick={handlePostJob}
                    className="w-full mt-4 py-4 bg-indigo-600 text-white font-bold rounded-xl shadow-lg hover:bg-indigo-700 transition-all"
                  >
                    Confirm & Post Job
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Floating Application Tracker for Candidates */}
      {!isEmployer && applications.length > 0 && (
        <div className="fixed bottom-6 right-6 z-40">
          <div className="bg-white rounded-2xl shadow-2xl border border-indigo-100 p-4 w-72 md:w-80 animate-fade-in max-h-[80vh] overflow-hidden flex flex-col">
            <div className="flex items-center justify-between mb-3 border-b border-slate-100 pb-2">
              <h4 className="font-bold text-slate-900 flex items-center gap-2">
                <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                My Applications ({applications.length})
              </h4>
            </div>
            <div className="space-y-3 overflow-y-auto pr-1">
              {applications.map(app => (
                <div key={app.id} className="p-3 bg-slate-50 rounded-xl border border-slate-100 group transition-all hover:border-indigo-200">
                  <div className="flex justify-between items-start mb-2">
                    <div className="max-w-[150px]">
                      <div className="font-bold text-xs text-slate-900 truncate">{app.jobTitle}</div>
                      <div className="text-[10px] text-slate-500">{app.company}</div>
                    </div>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold shadow-sm ${getStatusColor(app.status)}`}>
                      {app.status}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-slate-400 mt-1">
                    <span>Applied {app.appliedDate}</span>
                    {app.status === 'Interview' && (
                      <span className="text-indigo-600 font-bold animate-pulse">Action Required!</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
