import React, { useState, useEffect } from 'react';
import { 
  Briefcase, Building2, Layers, MapPin, Search, Compass, 
  TrendingUp, UserCheck, CheckCircle2, ChevronRight, LogOut, 
  FileText, ShieldCheck, HelpCircle, ArrowUpRight, BarChart3, Star
} from 'lucide-react';
import { Job, User, Application, UserRole, ApplicationStatus } from './types';
import { INITIAL_JOBS } from './data/mockJobs';
import AuthModal from './components/AuthModal';
import CandidateDashboard from './components/CandidateDashboard';
import EmployerDashboard from './components/EmployerDashboard';
import JobSearch from './components/JobSearch';

export default function App() {
  // Authentication & Profile States
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authInitialRole, setAuthInitialRole] = useState<UserRole>('candidate');

  // Core Data States (persisted in localStorage)
  const [jobs, setJobs] = useState<Job[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  
  // Navigation / Tab state: 'dashboard' | 'search' | 'candidate-workspace' | 'employer-workspace'
  const [currentTab, setCurrentTab] = useState<'dashboard' | 'search' | 'candidate-workspace' | 'employer-workspace'>('dashboard');

  // Support jumping to job detail from outside
  const [selectedJobExternal, setSelectedJobExternal] = useState<Job | null>(null);

  // Quick landing search values
  const [landingKeyword, setLandingKeyword] = useState('');
  const [landingLocation, setLandingLocation] = useState('');

  // Initial Seed Load
  useEffect(() => {
    // Load Jobs
    const storedJobs = localStorage.getItem('jcp_jobs');
    if (storedJobs) {
      setJobs(JSON.parse(storedJobs));
    } else {
      setJobs(INITIAL_JOBS);
      localStorage.setItem('jcp_jobs', JSON.stringify(INITIAL_JOBS));
    }

    // Load Applications
    const storedApps = localStorage.getItem('jcp_applications');
    if (storedApps) {
      setApplications(JSON.parse(storedApps));
    } else {
      // Seed initial mock application
      const initialApps: Application[] = [
        {
          id: 'app-mock-1',
          jobId: 'job-1',
          jobTitle: 'Senior Frontend Engineer (React)',
          company: 'TechNexus Solutions',
          candidateId: 'cand-123',
          candidateName: 'Gaurav Goswami',
          candidateEmail: 'gauravggoswami007@gmail.com',
          candidateTitle: 'React Developer',
          candidateSkills: ['React', 'TypeScript', 'Tailwind CSS'],
          status: 'Interviewing',
          appliedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
          coverLetter: 'I am highly enthusiastic about joining TechNexus Solutions and bringing my React & TypeScript skillset to the team!',
          notes: 'Schedule phone call for next Tuesday at 3:00 PM.'
        }
      ];
      setApplications(initialApps);
      localStorage.setItem('jcp_applications', JSON.stringify(initialApps));
    }

    // Check Active Session
    const sessionUser = localStorage.getItem('jcp_active_user');
    if (sessionUser) {
      setCurrentUser(JSON.parse(sessionUser));
    } else {
      // Seed a default logged-in candidate so the user can immediately experience the interactive tracking dashboard!
      const defaultUser: User = {
        id: 'cand-123',
        email: 'gauravggoswami007@gmail.com',
        name: 'Gaurav Goswami',
        role: 'candidate',
        title: 'React & TypeScript Engineer',
        skills: ['React', 'TypeScript', 'Tailwind CSS', 'Figma', 'Next.js'],
        location: 'Remote',
        phone: '+1 (555) 019-2834',
        bio: 'Passionate frontend developer focused on high-performance web applications and beautiful design systems.',
        resumeName: 'Gaurav_Resume_React_Engineer.pdf',
        resumeUploadedAt: '2026-06-26'
      };
      setCurrentUser(defaultUser);
      localStorage.setItem('jcp_active_user', JSON.stringify(defaultUser));
    }
  }, []);

  // Sync state changes with localStorage
  const handleUpdateJobs = (updatedJobs: Job[]) => {
    setJobs(updatedJobs);
    localStorage.setItem('jcp_jobs', JSON.stringify(updatedJobs));
  };

  const handleUpdateApplications = (updatedApps: Application[]) => {
    setApplications(updatedApps);
    localStorage.setItem('jcp_applications', JSON.stringify(updatedApps));
  };

  const handleUpdateUser = (updatedUser: User | null) => {
    setCurrentUser(updatedUser);
    if (updatedUser) {
      localStorage.setItem('jcp_active_user', JSON.stringify(updatedUser));
      // Sync in user list as well
      const storedUsers: User[] = JSON.parse(localStorage.getItem('jcp_users') || '[]');
      const userIndex = storedUsers.findIndex(u => u.id === updatedUser.id);
      if (userIndex !== -1) {
        storedUsers[userIndex] = { ...storedUsers[userIndex], ...updatedUser };
        localStorage.setItem('jcp_users', JSON.stringify(storedUsers));
      }
    } else {
      localStorage.removeItem('jcp_active_user');
    }
  };

  // Login handler
  const handleLoginSuccess = (user: User) => {
    handleUpdateUser(user);
    if (user.role === 'candidate') {
      setCurrentTab('candidate-workspace');
    } else {
      setCurrentTab('employer-workspace');
    }
  };

  // Apply Action triggered from anywhere
  const handleApplyForJob = (jobId: string, coverLetter?: string) => {
    if (!currentUser) return;
    const matchedJob = jobs.find(j => j.id === jobId);
    if (!matchedJob) return;

    const newApp: Application = {
      id: `app-${Date.now()}`,
      jobId,
      jobTitle: matchedJob.title,
      company: matchedJob.company,
      candidateId: currentUser.id,
      candidateName: currentUser.name,
      candidateEmail: currentUser.email,
      candidateTitle: currentUser.title,
      candidateSkills: currentUser.skills,
      status: 'Applied',
      appliedAt: new Date().toISOString(),
      coverLetter: coverLetter || '',
      resumeName: currentUser.resumeName,
      resumeTextContent: currentUser.resumeTextContent
    };

    const nextApps = [newApp, ...applications];
    handleUpdateApplications(nextApps);
  };

  // Job Posting Action for Employers
  const handlePostJob = (jobData: any) => {
    if (!currentUser) return;
    const newJob: Job = {
      id: `job-${Date.now()}`,
      employerId: currentUser.id,
      ...jobData,
      postedAt: new Date().toISOString()
    };

    const nextJobs = [newJob, ...jobs];
    handleUpdateJobs(nextJobs);
  };

  // Application Pipeline Management
  const handleUpdateApplicationStatus = (appId: string, status: ApplicationStatus, notes?: string) => {
    const nextApps = applications.map(app => {
      if (app.id === appId) {
        return {
          ...app,
          status,
          notes: notes !== undefined ? notes : app.notes
        };
      }
      return app;
    });
    handleUpdateApplications(nextApps);
  };

  // Delete Job Posting Action
  const handleDeleteJob = (jobId: string) => {
    // Remove the job
    const nextJobs = jobs.filter(job => job.id !== jobId);
    handleUpdateJobs(nextJobs);
    // Move corresponding applications to 'Closed' or filter them out
    const nextApps = applications.map(app => {
      if (app.jobId === jobId) {
        return { ...app, status: 'Rejected' as ApplicationStatus, notes: 'Position has been closed or removed by the employer.' };
      }
      return app;
    });
    handleUpdateApplications(nextApps);
  };

  // Navigate to particular job on job list
  const handleSelectJob = (job: Job) => {
    setSelectedJobExternal(job);
    setCurrentTab('search');
  };

  // Landing Search execution
  const handleLandingSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentTab('search');
  };

  // Logout routine
  const handleLogout = () => {
    handleUpdateUser(null);
    setCurrentTab('dashboard');
  };

  // Open Auth modal for specific role
  const openAuth = (role: UserRole) => {
    setAuthInitialRole(role);
    setIsAuthOpen(true);
  };

  // Stats calculation
  const totalOpenPostings = jobs.length;
  const popularSectors = Array.from(new Set(jobs.map(j => j.category)));

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans flex flex-col antialiased">
      {/* Elegant Header Navbar */}
      <nav id="bento-navigation" className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 sm:px-8 flex-shrink-0 z-30 sticky top-0">
        <div className="flex items-center gap-8">
          <div 
            onClick={() => setCurrentTab('dashboard')}
            className="flex items-center gap-2 cursor-pointer group"
          >
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold transition-transform group-hover:scale-105">R</div>
            <span className="text-xl font-bold tracking-tight">RC<span className="text-blue-600">TALENT</span></span>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex gap-6 text-sm font-medium text-slate-500">
            <button 
              onClick={() => { setCurrentTab('dashboard'); setSelectedJobExternal(null); }}
              className={`hover:text-blue-600 transition-colors cursor-pointer font-bold ${currentTab === 'dashboard' ? 'text-blue-600' : ''}`}
            >
              Overview
            </button>
            <button 
              onClick={() => { setCurrentTab('search'); setSelectedJobExternal(null); }}
              className={`hover:text-blue-600 transition-colors cursor-pointer font-bold ${currentTab === 'search' ? 'text-blue-600' : ''}`}
            >
              Job Directory
            </button>
            
            {currentUser?.role === 'candidate' && (
              <button 
                onClick={() => setCurrentTab('candidate-workspace')}
                className={`hover:text-blue-600 transition-colors cursor-pointer font-bold ${currentTab === 'candidate-workspace' ? 'text-blue-600' : ''}`}
              >
                Candidate Hub
              </button>
            )}

            {currentUser?.role === 'employer' && (
              <button 
                onClick={() => setCurrentTab('employer-workspace')}
                className={`hover:text-blue-600 transition-colors cursor-pointer font-bold ${currentTab === 'employer-workspace' ? 'text-blue-600' : ''}`}
              >
                Employer Console
              </button>
            )}
          </div>
        </div>

        {/* Auth / Role Controls */}
        <div className="flex items-center gap-4">
          {currentUser ? (
            <div className="flex items-center gap-3">
              <div className="hidden sm:block text-right">
                <p className="text-xs font-bold text-slate-800">{currentUser.name}</p>
                <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">{currentUser.role} Account</p>
              </div>
              
              {/* Shortcut buttons to active dashboard */}
              <button
                onClick={() => setCurrentTab(currentUser.role === 'candidate' ? 'candidate-workspace' : 'employer-workspace')}
                className="w-8 h-8 rounded-full bg-blue-50 hover:bg-blue-100 border border-blue-200 flex items-center justify-center font-bold text-blue-600 text-sm cursor-pointer transition-colors"
                title="Go to My Workspace"
              >
                {currentUser.name.charAt(0)}
              </button>

              <button
                onClick={handleLogout}
                className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                title="Log Out"
              >
                <LogOut size={16} />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <div className="bg-slate-100 p-1 rounded-xl text-xs font-semibold flex items-center">
                <button 
                  onClick={() => openAuth('candidate')}
                  className="px-3.5 py-1.5 bg-white rounded-lg shadow-sm text-blue-600 cursor-pointer"
                >
                  Candidate
                </button>
                <button 
                  onClick={() => openAuth('employer')}
                  className="px-3.5 py-1.5 text-slate-500 hover:text-slate-800 cursor-pointer"
                >
                  Employer
                </button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 space-y-6">

        {/* Tab switcher for Mobile devices */}
        <div className="md:hidden grid grid-cols-3 gap-1 bg-slate-100 p-1 rounded-xl text-xs font-semibold mb-2">
          <button
            onClick={() => setCurrentTab('dashboard')}
            className={`py-2 px-1 text-center rounded-lg transition-all ${currentTab === 'dashboard' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500'}`}
          >
            Overview
          </button>
          <button
            onClick={() => setCurrentTab('search')}
            className={`py-2 px-1 text-center rounded-lg transition-all ${currentTab === 'search' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500'}`}
          >
            Jobs Directory
          </button>
          <button
            onClick={() => {
              if (currentUser) {
                setCurrentTab(currentUser.role === 'candidate' ? 'candidate-workspace' : 'employer-workspace');
              } else {
                openAuth('candidate');
              }
            }}
            className={`py-2 px-1 text-center rounded-lg transition-all ${
              currentTab === 'candidate-workspace' || currentTab === 'employer-workspace'
                ? 'bg-white text-blue-600 shadow-sm' 
                : 'text-slate-500'
            }`}
          >
            {currentUser ? 'My Workspace' : 'Portal Login'}
          </button>
        </div>

        {/* SWITCHER COMPONENT PANELS */}
        
        {/* VIEW 1: HOME BENTO DASHBOARD */}
        {currentTab === 'dashboard' && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            
            {/* Bento Box 1: Search Banner (span-8) */}
            <div className="md:col-span-8 bg-blue-600 rounded-3xl p-6 sm:p-8 flex flex-col justify-center relative overflow-hidden shadow-lg shadow-blue-100 min-h-[220px]">
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500 rounded-full -mr-20 -mt-20 opacity-20 pointer-events-none" />
              <div className="relative z-10 space-y-4 w-full">
                <span className="text-[10px] sm:text-xs font-bold text-blue-100 uppercase tracking-widest bg-blue-500/40 px-3 py-1 rounded-full border border-blue-400/20">
                  ⚡ RC Consultants Recruitment Hub
                </span>
                <h1 className="text-2xl sm:text-3.5xl font-extrabold text-white tracking-tight leading-none">
                  Find your next professional leap.
                </h1>
                
                {/* Embedded quick search workspace inline */}
                <form onSubmit={handleLandingSearchSubmit} className="flex flex-col sm:flex-row gap-2 bg-white/10 p-2 rounded-2xl backdrop-blur-md">
                  <div className="flex-1 bg-white rounded-xl flex items-center px-3.5">
                    <Search className="w-4 h-4 text-slate-400 mr-2 flex-shrink-0" />
                    <input 
                      type="text" 
                      placeholder="Skill, technology, or title" 
                      value={landingKeyword}
                      onChange={(e) => setLandingKeyword(e.target.value)}
                      className="w-full h-11 outline-none text-slate-800 text-sm focus:ring-0 bg-transparent"
                    />
                  </div>
                  <div className="flex-1 bg-white rounded-xl flex items-center px-3.5">
                    <MapPin className="w-4 h-4 text-slate-400 mr-2 flex-shrink-0" />
                    <input 
                      type="text" 
                      placeholder="Location or 'Remote'" 
                      value={landingLocation}
                      onChange={(e) => setLandingLocation(e.target.value)}
                      className="w-full h-11 outline-none text-slate-800 text-sm focus:ring-0 bg-transparent"
                    />
                  </div>
                  <button 
                    type="submit"
                    className="bg-slate-900 hover:bg-slate-800 text-white font-bold px-6 py-2.5 rounded-xl text-sm transition-all shadow cursor-pointer whitespace-nowrap"
                  >
                    Quick Search
                  </button>
                </form>
              </div>
            </div>

            {/* Bento Box 2: Employer Console Starter (span-4) */}
            <div className="md:col-span-4 bg-white rounded-3xl border border-slate-200 p-6 flex flex-col shadow-sm hover:shadow-md transition-shadow justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-base font-bold text-slate-800">Employer Panel</h2>
                  <span className="text-[10px] bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full font-bold uppercase border border-emerald-200/50">
                    Active Hiring
                  </span>
                </div>
                
                <p className="text-xs text-slate-500 mb-4 leading-relaxed">
                  Join hundreds of top employers parsing elite candidate resumes and scheduling interview tracking funnels.
                </p>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center justify-between text-xs p-2 bg-slate-50 rounded-xl border border-slate-100">
                    <span className="font-semibold text-slate-700">TechNexus Solutions</span>
                    <span className="text-blue-600 font-bold">2 active openings</span>
                  </div>
                  <div className="flex items-center justify-between text-xs p-2 bg-slate-50 rounded-xl border border-slate-100">
                    <span className="font-semibold text-slate-700">MindAI Labs</span>
                    <span className="text-blue-600 font-bold">1 active opening</span>
                  </div>
                </div>
              </div>

              <button 
                onClick={() => {
                  if (currentUser?.role === 'employer') {
                    setCurrentTab('employer-workspace');
                  } else {
                    openAuth('employer');
                  }
                }}
                className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold text-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5"
              >
                <Building2 size={14} /> {currentUser?.role === 'employer' ? 'Go to Employer Console' : 'Login as Employer'}
              </button>
            </div>

            {/* Bento Box 3: Applications Tracker Summary (span-5) */}
            <div className="md:col-span-5 bg-white rounded-3xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-base font-bold text-slate-800">Interactive Applications Pipeline</h2>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Tracking Tools</span>
                </div>

                <div className="space-y-3">
                  {applications.slice(0, 3).map((app) => (
                    <div 
                      key={app.id} 
                      onClick={() => {
                        if (currentUser?.role === 'candidate') {
                          setCurrentTab('candidate-workspace');
                        }
                      }}
                      className="flex items-center justify-between p-3 rounded-2xl hover:bg-slate-50/50 border border-slate-100 cursor-pointer transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-indigo-50 rounded-xl flex items-center justify-center font-bold text-indigo-600 text-sm">
                          {app.company.charAt(0)}
                        </div>
                        <div>
                          <p className="text-xs font-bold text-slate-800">{app.jobTitle}</p>
                          <p className="text-[10px] text-slate-400">{app.company}</p>
                        </div>
                      </div>

                      <span className={`text-[9px] px-2 py-0.5 font-bold rounded uppercase ${
                        app.status === 'Interviewing' ? 'bg-amber-100 text-amber-800' :
                        app.status === 'Offered' ? 'bg-emerald-100 text-emerald-800' :
                        app.status === 'Applied' ? 'bg-blue-100 text-blue-800' :
                        'bg-slate-100 text-slate-500'
                      }`}>
                        {app.status}
                      </span>
                    </div>
                  ))}

                  {applications.length === 0 && (
                    <div className="text-center py-8 text-xs text-slate-400 italic">
                      No jobs applied yet. Browse our job board directories and apply today!
                    </div>
                  )}
                </div>
              </div>

              <button 
                onClick={() => {
                  if (currentUser) {
                    setCurrentTab(currentUser.role === 'candidate' ? 'candidate-workspace' : 'employer-workspace');
                  } else {
                    openAuth('candidate');
                  }
                }}
                className="w-full mt-4 py-2.5 border border-slate-200 hover:border-slate-300 text-slate-700 font-bold text-xs rounded-xl flex items-center justify-center gap-1 cursor-pointer transition-colors"
              >
                View Pipeline Tracking Panel <ArrowUpRight size={14} />
              </button>
            </div>

            {/* Bento Box 4: Resume Status Box (span-3) */}
            <div className="md:col-span-3 bg-white rounded-3xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Resume Engine</h2>
                  {currentUser?.resumeName ? (
                    <div className="w-5 h-5 text-emerald-500 flex items-center justify-center">
                      <CheckCircle2 size={16} />
                    </div>
                  ) : (
                    <div className="w-2 h-2 rounded-full bg-amber-400" />
                  )}
                </div>

                <p className="text-xs font-bold text-slate-700">
                  {currentUser?.resumeName ? 'Active Profile Resume Linked' : 'Profile Missing Resume'}
                </p>
                <p className="text-[10px] text-slate-400 mt-1">
                  {currentUser?.resumeName ? currentUser.resumeName : 'Upload a CV to autofill parsed developer skills.'}
                </p>
              </div>

              <div className="mt-4 flex-1 min-h-[90px] flex flex-col items-center justify-center border-2 border-dashed border-slate-100 rounded-2xl bg-slate-50/50 hover:bg-slate-50 transition-colors cursor-pointer"
                   onClick={() => {
                     if (currentUser?.role === 'candidate') {
                       setCurrentTab('candidate-workspace');
                     } else {
                       openAuth('candidate');
                     }
                   }}>
                <FileText className="w-5 h-5 text-slate-300 mb-1" />
                <span className="text-[10px] font-bold text-slate-500">
                  {currentUser?.resumeName ? 'Update CV / Resume' : 'Link Resume File'}
                </span>
              </div>
            </div>

            {/* Bento Box 5: Market Trends (span-4) */}
            <div className="md:col-span-4 bg-white rounded-3xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1.5 mb-3">
                  <TrendingUp size={16} className="text-blue-600" />
                  <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Market Trends & Statistics</h2>
                </div>

                <div className="space-y-2.5">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-blue-500" />
                    <span className="text-xs font-semibold text-slate-700">Remote Software Engineer</span>
                    <span className="ml-auto text-[10px] font-bold text-emerald-500 bg-emerald-50 px-1.5 py-0.2 rounded border border-emerald-100">+14%</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-orange-500" />
                    <span className="text-xs font-semibold text-slate-700">UI/UX & Product Design</span>
                    <span className="ml-auto text-[10px] font-bold text-emerald-500 bg-emerald-50 px-1.5 py-0.2 rounded border border-emerald-100">+8%</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-purple-500" />
                    <span className="text-xs font-semibold text-slate-700">Generative AI / LLM Integration</span>
                    <span className="ml-auto text-[10px] font-bold text-emerald-500 bg-emerald-50 px-1.5 py-0.2 rounded border border-emerald-100">+32%</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span className="text-xs font-semibold text-slate-700">DevOps & AWS Cloud Admin</span>
                    <span className="ml-auto text-[10px] font-bold text-emerald-500 bg-emerald-50 px-1.5 py-0.2 rounded border border-emerald-100">+11%</span>
                  </div>
                </div>
              </div>

              <button 
                onClick={() => { setSelectedJobExternal(null); setCurrentTab('search'); }}
                className="w-full mt-4 text-center text-xs font-bold text-blue-600 hover:text-blue-700 transition-colors cursor-pointer"
              >
                Browse Matching Opportunities
              </button>
            </div>

            {/* Featured Jobs Directory preview (span-12 full-width) */}
            <div className="md:col-span-12 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
                <div>
                  <h2 className="text-base font-bold text-slate-800">Featured Opportunities Board</h2>
                  <p className="text-xs text-slate-500">Premium listings synchronized with corporate consultants</p>
                </div>
                <button
                  onClick={() => { setSelectedJobExternal(null); setCurrentTab('search'); }}
                  className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1 cursor-pointer"
                >
                  View full job listings list ({totalOpenPostings} total) <ChevronRight size={14} />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {jobs.slice(0, 3).map((job) => (
                  <div 
                    key={job.id}
                    onClick={() => handleSelectJob(job)}
                    className="p-5 border border-slate-200 hover:border-blue-300 rounded-2xl bg-slate-50/50 hover:bg-slate-50 transition-all hover:shadow-sm cursor-pointer flex flex-col justify-between h-44"
                  >
                    <div>
                      <div className="flex justify-between items-start gap-1">
                        <span className="text-[8px] font-bold uppercase tracking-widest text-blue-600 bg-blue-50 px-2 py-0.5 rounded border border-blue-100">
                          {job.experienceLevel}
                        </span>
                        <span className="text-[8px] font-bold uppercase tracking-wider text-slate-500">
                          {job.type}
                        </span>
                      </div>
                      <h3 className="text-xs sm:text-sm font-bold text-slate-800 mt-2 hover:text-blue-600 transition-colors line-clamp-1">
                        {job.title}
                      </h3>
                      <p className="text-xs font-semibold text-slate-400">{job.company}</p>
                    </div>

                    <div className="flex items-center justify-between border-t border-slate-200/50 pt-2 text-[10px] text-slate-500 font-semibold mt-4">
                      <span className="flex items-center gap-1">
                        <MapPin size={11} className="text-slate-400" />
                        {job.location}
                      </span>
                      <span className="text-blue-600 font-bold font-mono">{job.salary}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bento Grid Footer: Trusted logos / copyright */}
            <div className="md:col-span-12 h-14 bg-white border border-slate-200 rounded-2xl px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 shadow-sm">
              <div className="flex items-center gap-2 sm:gap-4 text-[10px] sm:text-xs font-semibold text-slate-400">
                <span className="hidden sm:inline">Trusted by over 40,000+ companies globally</span>
                <span className="hidden sm:inline w-1 h-1 bg-slate-300 rounded-full"></span>
                <span className="flex gap-4">
                  <span className="text-slate-800 opacity-30 font-bold uppercase tracking-widest italic text-[10px]">Spotify</span>
                  <span className="text-slate-800 opacity-30 font-bold uppercase tracking-widest italic text-[10px]">Discord</span>
                  <span className="text-slate-800 opacity-30 font-bold uppercase tracking-widest italic text-[10px]">Notion</span>
                </span>
              </div>
              <div className="text-[10px] sm:text-xs text-slate-400">© 2026 RC Talent Consultancy Platform</div>
            </div>

          </div>
        )}

        {/* VIEW 2: JOB BOARD DIRECTORY */}
        {currentTab === 'search' && (
          <JobSearch 
            allJobs={jobs}
            allApplications={applications}
            currentUser={currentUser}
            onApplyForJob={handleApplyForJob}
            onLoginClick={() => openAuth('candidate')}
            selectedJobExternal={selectedJobExternal}
            onSelectJobExternal={setSelectedJobExternal}
          />
        )}

        {/* VIEW 3: CANDIDATE HUB */}
        {currentTab === 'candidate-workspace' && currentUser && (
          <CandidateDashboard 
            user={currentUser}
            onUpdateUser={handleUpdateUser}
            allJobs={jobs}
            allApplications={applications}
            onApplyForJob={handleApplyForJob}
            onSelectJob={handleSelectJob}
          />
        )}

        {/* VIEW 4: EMPLOYER CONSOLE */}
        {currentTab === 'employer-workspace' && currentUser && (
          <EmployerDashboard 
            user={currentUser}
            allJobs={jobs}
            allApplications={applications}
            onPostJob={handlePostJob}
            onUpdateApplicationStatus={handleUpdateApplicationStatus}
            onDeleteJob={handleDeleteJob}
          />
        )}

      </main>

      {/* Persistent Sign-In Modal */}
      <AuthModal 
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLoginSuccess={handleLoginSuccess}
        initialRole={authInitialRole}
      />
    </div>
  );
}
