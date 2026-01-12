
import React, { useState, useEffect } from 'react';
import { CandidateProfile, EmployerProfile } from '../types';

interface ProfileEditorProps {
  isEmployer: boolean;
  onSave: (profile: any) => void;
  initialProfile: any;
}

const ProfileEditor: React.FC<ProfileEditorProps> = ({ isEmployer, onSave, initialProfile }) => {
  const [candidateData, setCandidateData] = useState<CandidateProfile>({
    name: '',
    email: '',
    bio: '',
    skills: [],
    linkedin: ''
  });

  const [employerData, setEmployerData] = useState<EmployerProfile>({
    name: '',
    email: '',
    companyName: '',
    industry: '',
    website: ''
  });

  const [skillInput, setSkillInput] = useState('');

  useEffect(() => {
    if (isEmployer) {
      setEmployerData(prev => ({ ...prev, ...initialProfile }));
    } else {
      setCandidateData(prev => ({ ...prev, ...initialProfile }));
    }
  }, [initialProfile, isEmployer]);

  const handleCandidateChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setCandidateData(prev => ({ ...prev, [name]: value }));
  };

  const handleEmployerChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setEmployerData(prev => ({ ...prev, [name]: value }));
  };

  const addSkill = () => {
    if (skillInput.trim() && !candidateData.skills.includes(skillInput.trim())) {
      setCandidateData(prev => ({
        ...prev,
        skills: [...prev.skills, skillInput.trim()]
      }));
      setSkillInput('');
    }
  };

  const removeSkill = (skill: string) => {
    setCandidateData(prev => ({
      ...prev,
      skills: prev.skills.filter(s => s !== skill)
    }));
  };

  const handleSave = () => {
    onSave(isEmployer ? employerData : candidateData);
    alert('Profile saved successfully!');
  };

  return (
    <div className="max-w-3xl mx-auto p-4 md:p-8 animate-fade-in">
      <div className="mb-10 text-center">
        <h1 className="text-3xl font-extrabold text-slate-900 mb-2">My Profile</h1>
        <p className="text-slate-500">Update your information to get better matches.</p>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-8">
          {isEmployer ? (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Full Name</label>
                  <input 
                    name="name"
                    value={employerData.name}
                    onChange={handleEmployerChange}
                    className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
                    placeholder="Your Name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Work Email</label>
                  <input 
                    name="email"
                    value={employerData.email}
                    onChange={handleEmployerChange}
                    className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
                    placeholder="email@company.com"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Company Name</label>
                  <input 
                    name="companyName"
                    value={employerData.companyName}
                    onChange={handleEmployerChange}
                    className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
                    placeholder="Acme Inc."
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Industry</label>
                  <input 
                    name="industry"
                    value={employerData.industry}
                    onChange={handleEmployerChange}
                    className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
                    placeholder="Tech, Health, etc."
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Website</label>
                <input 
                  name="website"
                  value={employerData.website}
                  onChange={handleEmployerChange}
                  className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
                  placeholder="https://company.com"
                />
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Full Name</label>
                  <input 
                    name="name"
                    value={candidateData.name}
                    onChange={handleCandidateChange}
                    className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Email Address</label>
                  <input 
                    name="email"
                    value={candidateData.email}
                    onChange={handleCandidateChange}
                    className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Bio</label>
                <textarea 
                  name="bio"
                  rows={4}
                  value={candidateData.bio}
                  onChange={handleCandidateChange}
                  className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 transition-all outline-none resize-none"
                  placeholder="Tell us about yourself..."
                ></textarea>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Skills</label>
                <div className="flex gap-2 mb-3">
                  <input 
                    value={skillInput}
                    onChange={(e) => setSkillInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && addSkill()}
                    className="flex-grow px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
                    placeholder="Add a skill (e.g. React)"
                  />
                  <button 
                    onClick={addSkill}
                    className="px-4 py-2 bg-slate-100 text-slate-700 font-bold rounded-xl hover:bg-slate-200 transition-all"
                  >
                    Add
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {candidateData.skills.map(skill => (
                    <span key={skill} className="flex items-center gap-1 px-3 py-1.5 bg-indigo-50 text-indigo-700 rounded-full text-xs font-bold border border-indigo-100">
                      {skill}
                      <button onClick={() => removeSkill(skill)} className="hover:text-red-500 transition-colors">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                      </button>
                    </span>
                  ))}
                  {candidateData.skills.length === 0 && <span className="text-xs text-slate-400 italic">No skills added yet</span>}
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">LinkedIn URL</label>
                <input 
                  name="linkedin"
                  value={candidateData.linkedin}
                  onChange={handleCandidateChange}
                  className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
                  placeholder="https://linkedin.com/in/username"
                />
              </div>
            </div>
          )}

          <div className="mt-10 pt-6 border-t border-slate-100 flex justify-end">
            <button 
              onClick={handleSave}
              className="px-8 py-3 bg-indigo-600 text-white font-bold rounded-2xl shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all active:scale-95"
            >
              Save Profile
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileEditor;
