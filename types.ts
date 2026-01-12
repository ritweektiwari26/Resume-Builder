
export enum ViewType {
  CANDIDATE_DASHBOARD = 'CANDIDATE_DASHBOARD',
  EMPLOYER_DASHBOARD = 'EMPLOYER_DASHBOARD',
  JOB_SEARCH = 'JOB_SEARCH',
  RESUME_ANALYZER = 'RESUME_ANALYZER',
  POST_JOB = 'POST_JOB',
  PROFILE = 'PROFILE'
}

export interface CandidateProfile {
  name: string;
  email: string;
  bio: string;
  skills: string[];
  linkedin: string;
}

export interface EmployerProfile {
  name: string;
  email: string;
  companyName: string;
  industry: string;
  website: string;
}

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: 'Full-time' | 'Part-time' | 'Contract' | 'Remote';
  salary: string;
  category: string;
  description: string;
  postedDate: string;
  logo: string;
}

export interface Application {
  id: string;
  jobId: string;
  jobTitle: string;
  company: string;
  applicantName: string;
  applicantEmail: string;
  status: 'Pending' | 'Interview' | 'Rejected' | 'Offered';
  appliedDate: string;
}

export interface AnalysisResult {
  score: number;
  summary: string;
  strengths: string[];
  weaknesses: string[];
  recommendations: string[];
}
