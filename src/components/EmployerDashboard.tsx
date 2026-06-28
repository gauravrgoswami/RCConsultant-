import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Job, Application, ApplicationStatus, User } from '../types';
import { 
  Building2, PlusCircle, Users, CheckSquare, Layers, Briefcase, 
  MapPin, Star, AlertCircle, Trash2, Calendar, FileText, CheckCircle2, 
  Clock, RefreshCw, X, ArrowRight, Check, CheckSquare as CheckSquareIcon, User as UserIcon
} from 'lucide-react';

interface EmployerDashboardProps {
  user: User;
  allJobs: Job[];
  allApplications: Application[];
  onPostJob: (jobData: any) => void;
  onUpdateApplicationStatus: (appId: string, status: ApplicationStatus, notes?: string) => void;
  onDeleteJob: (jobId: string) => void;
}

export default function EmployerDashboard({
  user,
  allJobs,
  allApplications,
  onPostJob,
  onUpdateApplicationStatus,
  onDeleteJob
}: EmployerDashboardProps) {
  const [activeTab, setActiveTab] = useState<'pipeline' | 'post-job' | 'postings'>('pipeline');
  
  // Job Post Form State
  const [jobTitle, setJobTitle] = useState('');
  const [category, setCategory] = useState('Software Engineering');
  const [type, setType] = useState<'Full-time' | 'Part-time' | 'Contract' | 'Remote'>('Full-time');
  const [location, setLocation] = useState('');
  const [salary, setSalary] = useState('');
  const [experienceLevel, setExperienceLevel] = useState<'Entry Level' | 'Mid Level' | 'Senior Level' | 'Executive'>('Mid Level');
  const [description, setDescription] = useState('');
  const [skillsStr, setSkillsStr] = useState('');
  const [reqsStr, setReqsStr] = useState('');
  const [formSuccess, setFormSuccess] = useState(false);

  // Status updating states
  const [updatingAppId, setUpdatingAppId] = useState<string | null>(null);
  const [selectedStatus, setSelectedStatus] = useState<ApplicationStatus>('Applied');
  const [notesText, setNotesText] = useState('');

  // Get jobs published by this employer
  const employerJobs = allJobs.filter(job => job.employerId === user.id);
  const employerJobIds = employerJobs.map(job => job.id);

  // Get applications for this employer's jobs
  const employerApplications = allApplications.filter(app => employerJobIds.includes(app.jobId));

  // Key performance indicators
  const stats = {
    activePostings: employerJobs.length,
    totalApplicants: employerApplications.length,
    interviewing: employerApplications.filter(app => app.status === 'Interviewing').length,
    hired: employerApplications.filter(app => app.status === 'Offered').length,
  };

  const handlePostSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!jobTitle || !location || !salary || !description) return;

    const skills = skillsStr ? skillsStr.split(',').map(s => s.trim()).filter(Boolean) : [];
    const requirements = reqsStr ? reqsStr.split('\n').map(r => r.trim()).filter(Boolean) : [];

    onPostJob({
      title: jobTitle,
      company: user.companyName || 'My Company',
      companyLogo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=80',
      description,
      requirements,
      skills,
      location,
      type,
      salary,
      category,
      experienceLevel
    });

    setFormSuccess(true);
    setTimeout(() => {
      setFormSuccess(false);
      setActiveTab('postings');
      // Reset form
      setJobTitle('');
      setLocation('');
      setSalary('');
      setDescription('');
      setSkillsStr('');
      setReqsStr('');
    }, 1500);
  };

  const startStatusUpdate = (app: Application) => {
    setUpdatingAppId(app.id);
    setSelectedStatus(app.status);
    setNotesText(app.notes || '');
  };

  const saveStatusUpdate = () => {
    if (updatingAppId) {
      onUpdateApplicationStatus(updatingAppId, selectedStatus, notesText);
      setUpdatingAppId(null);
    }
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Overview stats header */}
      <div className="bg-neutral-900 rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden shadow-md">
        <div className="absolute inset-0 bg-gradient-to-r from-violet-500/20 to-indigo-500/20 mix-blend-multiply pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <span className="px-3 py-1 bg-indigo-500/30 text-indigo-300 rounded-full text-xs font-semibold uppercase tracking-wider">
              Employer Workspace
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              {user.companyName || 'Talent Portal'} Control Panel
            </h2>
            <p className="text-neutral-400 text-sm leading-relaxed">
              Publish new opportunities, parse matching candidates, and manage your pipeline funnel with professional tracking tools.
            </p>
          </div>
          <button
            onClick={() => setActiveTab('post-job')}
            className="flex items-center gap-2 px-5 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-semibold transition-all shadow-md cursor-pointer self-start md:self-auto"
          >
            <PlusCircle size={18} />
            Post New Job
          </button>
        </div>
      </div>

      {/* Stats Bento Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="bg-white border border-neutral-200 rounded-2xl p-5 shadow-sm">
          <div className="flex justify-between items-start text-neutral-400">
            <Briefcase size={20} className="text-indigo-600" />
            <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">Jobs</span>
          </div>
          <p className="text-2xl sm:text-3xl font-bold text-neutral-800 mt-2">{stats.activePostings}</p>
          <p className="text-xs text-neutral-500 mt-1">Active postings online</p>
        </div>

        <div className="bg-white border border-neutral-200 rounded-2xl p-5 shadow-sm">
          <div className="flex justify-between items-start text-neutral-400">
            <Users size={20} className="text-violet-600" />
            <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">Applicants</span>
          </div>
          <p className="text-2xl sm:text-3xl font-bold text-neutral-800 mt-2">{stats.totalApplicants}</p>
          <p className="text-xs text-neutral-500 mt-1">Total applications received</p>
        </div>

        <div className="bg-white border border-neutral-200 rounded-2xl p-5 shadow-sm">
          <div className="flex justify-between items-start text-neutral-400">
            <Layers size={20} className="text-amber-600 animate-pulse" />
            <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">Active Interviews</span>
          </div>
          <p className="text-2xl sm:text-3xl font-bold text-neutral-800 mt-2">{stats.interviewing}</p>
          <p className="text-xs text-neutral-500 mt-1">In progress interviewing</p>
        </div>

        <div className="bg-white border border-neutral-200 rounded-2xl p-5 shadow-sm">
          <div className="flex justify-between items-start text-neutral-400">
            <CheckSquare size={20} className="text-emerald-600" />
            <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">Hires</span>
          </div>
          <p className="text-2xl sm:text-3xl font-bold text-neutral-800 mt-2">{stats.hired}</p>
          <p className="text-xs text-neutral-500 mt-1">Offered & closed candidates</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-neutral-200 flex gap-6">
        <button
          onClick={() => setActiveTab('pipeline')}
          className={`pb-4 text-sm font-semibold border-b-2 transition-all cursor-pointer ${
            activeTab === 'pipeline'
              ? 'border-indigo-600 text-indigo-600'
              : 'border-transparent text-neutral-500 hover:text-neutral-700'
          }`}
        >
          Applicants Pipeline ({employerApplications.length})
        </button>
        <button
          onClick={() => setActiveTab('post-job')}
          className={`pb-4 text-sm font-semibold border-b-2 transition-all cursor-pointer ${
            activeTab === 'post-job'
              ? 'border-indigo-600 text-indigo-600'
              : 'border-transparent text-neutral-500 hover:text-neutral-700'
          }`}
        >
          Post a New Job
        </button>
        <button
          onClick={() => setActiveTab('postings')}
          className={`pb-4 text-sm font-semibold border-b-2 transition-all cursor-pointer ${
            activeTab === 'postings'
              ? 'border-indigo-600 text-indigo-600'
              : 'border-transparent text-neutral-500 hover:text-neutral-700'
          }`}
        >
          My Listings ({employerJobs.length})
        </button>
      </div>

      {/* Tab Panels */}
      <div className="space-y-6">
        
        {/* TAB 1: PIPELINE */}
        {activeTab === 'pipeline' && (
          <div className="bg-white border border-neutral-200 rounded-2xl p-6 shadow-sm">
            <h3 className="text-base font-bold text-neutral-800 mb-1">Recruitment Pipeline Funnel</h3>
            <p className="text-xs text-neutral-500 mb-6">Track applicants, read resumes, and transition statuses instantly.</p>

            {employerApplications.length === 0 ? (
              <div className="text-center py-16 border-2 border-dashed border-neutral-100 rounded-xl">
                <Users className="mx-auto text-neutral-300 mb-3" size={36} />
                <h4 className="text-sm font-bold text-neutral-700">No applications received yet</h4>
                <p className="text-xs text-neutral-400 max-w-xs mx-auto mt-1">
                  Once candidates start applying to your active job postings, they will appear right here in your pipeline tracker.
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                {employerApplications.map((app) => {
                  const isUpdating = updatingAppId === app.id;
                  
                  return (
                    <div 
                      key={app.id} 
                      className="border border-neutral-200 rounded-xl p-5 hover:border-neutral-300 transition-all bg-neutral-50/20 shadow-sm"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-neutral-100">
                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center font-bold text-sm">
                            {app.candidateName.charAt(0)}
                          </div>
                          <div>
                            <h4 className="text-sm font-bold text-neutral-800 flex items-center gap-2">
                              {app.candidateName}
                              <span className="text-xs font-medium text-neutral-400">({app.candidateEmail})</span>
                            </h4>
                            <p className="text-xs text-indigo-600 font-semibold mt-0.5 flex items-center gap-1.5">
                              Applying for: <span className="text-neutral-700 font-bold">{app.jobTitle}</span>
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className={`px-2.5 py-1 text-xs font-bold rounded-full uppercase border ${
                            app.status === 'Applied' ? 'bg-blue-50 text-blue-700 border-blue-100' :
                            app.status === 'Screening' ? 'bg-amber-50 text-amber-700 border-amber-100' :
                            app.status === 'Interviewing' ? 'bg-violet-50 text-violet-700 border-violet-100' :
                            app.status === 'Offered' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                            'bg-red-50 text-red-700 border-red-100'
                          }`}>
                            ● {app.status}
                          </span>

                          <button
                            onClick={() => startStatusUpdate(app)}
                            className="px-3 py-1 bg-white border border-neutral-200 hover:border-indigo-400 text-neutral-700 hover:text-indigo-600 text-xs font-bold rounded-lg transition-colors cursor-pointer"
                          >
                            Track & Update Status
                          </button>
                        </div>
                      </div>

                      {/* Expandable Action Controls for Tracker */}
                      {isUpdating && (
                        <div className="my-4 p-4 bg-white border border-indigo-100 rounded-xl space-y-4 shadow-inner">
                          <div className="flex justify-between items-center">
                            <h5 className="text-xs font-bold text-indigo-600 uppercase tracking-wider flex items-center gap-1.5">
                              <CheckSquareIcon size={14} /> Pipeline Stage Status Config
                            </h5>
                            <button onClick={() => setUpdatingAppId(null)} className="text-neutral-400 hover:text-neutral-600">
                              <X size={16} />
                            </button>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-xs font-semibold text-neutral-500 mb-1">Set Stage Status</label>
                              <select
                                value={selectedStatus}
                                onChange={(e) => setSelectedStatus(e.target.value as ApplicationStatus)}
                                className="w-full text-xs p-2 border border-neutral-200 rounded-lg bg-neutral-50 font-semibold focus:outline-none focus:border-indigo-500"
                              >
                                <option value="Applied">Applied (Initial Intake)</option>
                                <option value="Screening">Screening (Resume Parsed)</option>
                                <option value="Interviewing">Interviewing (Scheduling)</option>
                                <option value="Offered">Offered (Send Offer Letter)</option>
                                <option value="Rejected">Rejected (Polite Closure)</option>
                              </select>
                            </div>
                            <div>
                              <label className="block text-xs font-semibold text-neutral-500 mb-1">Feedback/Status Note for Candidate</label>
                              <input
                                type="text"
                                value={notesText}
                                onChange={(e) => setNotesText(e.target.value)}
                                placeholder="E.g. Schedule call on Monday, 3 PM. Resume matches our Stack perfectly."
                                className="w-full text-xs p-2 border border-neutral-200 rounded-lg bg-neutral-50 focus:outline-none focus:border-indigo-500"
                              />
                            </div>
                          </div>

                          <div className="flex justify-end gap-2 pt-1">
                            <button
                              onClick={() => setUpdatingAppId(null)}
                              className="px-3 py-1.5 border border-neutral-200 text-neutral-600 rounded-lg text-xs font-semibold hover:bg-neutral-50 cursor-pointer"
                            >
                              Cancel
                            </button>
                            <button
                              onClick={saveStatusUpdate}
                              className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold cursor-pointer flex items-center gap-1"
                            >
                              <Check size={14} /> Update Candidate Tracker
                            </button>
                          </div>
                        </div>
                      )}

                      {/* Display Resume Content Details */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 text-xs">
                        <div className="md:col-span-2 space-y-2 border-r border-neutral-100 pr-4">
                          <h5 className="font-bold text-neutral-700 uppercase tracking-wide text-[10px]">Candidate Profile & Cover Note</h5>
                          <p className="text-neutral-600 leading-relaxed italic">
                            "{app.coverLetter || 'No cover letter provided. Applying with standard resume profile.'}"
                          </p>

                          {app.resumeTextContent && (
                            <div className="p-3 bg-neutral-100/50 rounded-lg border border-neutral-200/40 mt-2 font-mono text-[10px] text-neutral-600 overflow-y-auto max-h-24">
                              <span className="font-bold text-neutral-700 block mb-1">✓ Parsed Resume File Extract:</span>
                              {app.resumeTextContent}
                            </div>
                          )}
                        </div>

                        <div className="space-y-3">
                          <div>
                            <h5 className="font-bold text-neutral-700 uppercase tracking-wide text-[10px] mb-1.5">Captured Skills</h5>
                            {app.candidateSkills && app.candidateSkills.length > 0 ? (
                              <div className="flex flex-wrap gap-1">
                                {app.candidateSkills.map((skill, idx) => (
                                  <span key={idx} className="bg-indigo-50/50 text-indigo-700 border border-indigo-100 text-[10px] px-1.5 py-0.5 rounded font-medium">
                                    {skill}
                                  </span>
                                ))}
                              </div>
                            ) : (
                              <span className="text-neutral-400 italic text-[10px]">No skills uploaded.</span>
                            )}
                          </div>

                          {app.notes && (
                            <div>
                              <h5 className="font-bold text-indigo-600 uppercase tracking-wide text-[10px] mb-1">Feedback Log:</h5>
                              <p className="text-neutral-600 text-[10px] bg-indigo-50/30 border border-indigo-100/30 p-2 rounded-lg">
                                {app.notes}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>

                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: POST A NEW JOB */}
        {activeTab === 'post-job' && (
          <div className="bg-white border border-neutral-200 rounded-2xl p-6 sm:p-8 shadow-sm">
            <h3 className="text-lg font-bold text-neutral-800 mb-1">Job Publishing Studio</h3>
            <p className="text-xs text-neutral-500 mb-6">Create high-quality job postings targeting matching skill sectors.</p>

            {formSuccess && (
              <div className="mb-6 p-4 bg-emerald-50 text-emerald-700 text-sm font-semibold rounded-xl border border-emerald-100 flex items-center gap-2 animate-bounce">
                <CheckCircle2 size={18} /> Opportunity Published Successfully! Syncing Listings Panel...
              </div>
            )}

            <form onSubmit={handlePostSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-neutral-600 uppercase tracking-wider mb-1.5">Job Title</label>
                  <input
                    type="text"
                    required
                    value={jobTitle}
                    onChange={(e) => setJobTitle(e.target.value)}
                    placeholder="e.g. Lead Senior Cloud Architect"
                    className="w-full px-4 py-2.5 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-neutral-600 uppercase tracking-wider mb-1.5">Job Sector Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-4 py-2.5 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500 bg-white"
                  >
                    <option value="Software Engineering">Software Engineering</option>
                    <option value="Design & Creative">Design & Creative</option>
                    <option value="DevOps & SRE">DevOps & SRE</option>
                    <option value="Data Science & AI">Data Science & AI</option>
                    <option value="Finance & Accounting">Finance & Accounting</option>
                    <option value="Marketing">Marketing</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-neutral-600 uppercase tracking-wider mb-1.5">Commitment Type</label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value as any)}
                    className="w-full px-4 py-2.5 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500 bg-white"
                  >
                    <option value="Full-time">Full-time</option>
                    <option value="Part-time">Part-time</option>
                    <option value="Contract">Contract</option>
                    <option value="Remote">Remote Only</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-neutral-600 uppercase tracking-wider mb-1.5">Experience Level Required</label>
                  <select
                    value={experienceLevel}
                    onChange={(e) => setExperienceLevel(e.target.value as any)}
                    className="w-full px-4 py-2.5 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500 bg-white"
                  >
                    <option value="Entry Level">Entry Level (0-2 years)</option>
                    <option value="Mid Level">Mid Level (2-5 years)</option>
                    <option value="Senior Level">Senior Level (5+ years)</option>
                    <option value="Executive">Executive / Director</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-neutral-600 uppercase tracking-wider mb-1.5">Location</label>
                  <input
                    type="text"
                    required
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. San Francisco, CA or Remote"
                    className="w-full px-4 py-2.5 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-neutral-600 uppercase tracking-wider mb-1.5">Salary Compensation Range</label>
                  <input
                    type="text"
                    required
                    value={salary}
                    onChange={(e) => setSalary(e.target.value)}
                    placeholder="e.g. $120,000 - $150,000"
                    className="w-full px-4 py-2.5 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-600 uppercase tracking-wider mb-1.5">Target Skills (Comma Separated)</label>
                <input
                  type="text"
                  value={skillsStr}
                  onChange={(e) => setSkillsStr(e.target.value)}
                  placeholder="e.g. AWS, Python, Kubernetes, Docker"
                  className="w-full px-4 py-2.5 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-600 uppercase tracking-wider mb-1.5">Requirements List (One per line)</label>
                <textarea
                  value={reqsStr}
                  onChange={(e) => setReqsStr(e.target.value)}
                  rows={4}
                  placeholder="E.g.&#10;Must have 3+ years experience with Kubernetes.&#10;BS in Computer Science or equivalent work experience.&#10;Excellent communication skills."
                  className="w-full px-4 py-2.5 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-600 uppercase tracking-wider mb-1.5">Job Overview Description</label>
                <textarea
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={4}
                  placeholder="Describe the team, product focus, responsibilities, and benefits in detail..."
                  className="w-full px-4 py-2.5 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="border-t border-neutral-100 pt-6">
                <button
                  type="submit"
                  className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm rounded-xl shadow-md transition-colors cursor-pointer flex items-center gap-2"
                >
                  <PlusCircle size={16} /> Publish Job Listing
                </button>
              </div>
            </form>
          </div>
        )}

        {/* TAB 3: MANAGE LISTINGS */}
        {activeTab === 'postings' && (
          <div className="bg-white border border-neutral-200 rounded-2xl p-6 shadow-sm">
            <h3 className="text-base font-bold text-neutral-800 mb-1">My Active Postings</h3>
            <p className="text-xs text-neutral-500 mb-6">Manage and monitor active job opportunities online.</p>

            {employerJobs.length === 0 ? (
              <div className="text-center py-16 border-2 border-dashed border-neutral-100 rounded-xl">
                <Building2 className="mx-auto text-neutral-300 mb-3" size={36} />
                <h4 className="text-sm font-bold text-neutral-700">No active job listings</h4>
                <p className="text-xs text-neutral-400 max-w-xs mx-auto mt-1">
                  You haven't posted any jobs yet. Use the 'Post a New Job' panel to publish matching opportunities!
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {employerJobs.map((job) => {
                  const jobAppCount = allApplications.filter(app => app.jobId === job.id).length;
                  return (
                    <div 
                      key={job.id} 
                      className="border border-neutral-200 rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-neutral-50/10 hover:border-neutral-300 transition-all shadow-sm"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h4 className="text-sm font-bold text-neutral-800">{job.title}</h4>
                          <span className="px-2 py-0.5 bg-neutral-100 text-neutral-600 border border-neutral-200 rounded text-[9px] font-semibold uppercase">
                            {job.type}
                          </span>
                        </div>
                        <p className="text-xs text-neutral-500 flex items-center gap-1.5">
                          <MapPin size={12} className="text-neutral-400" />
                          {job.location} • <span className="font-semibold text-indigo-600">{job.salary}</span>
                        </p>
                        
                        <div className="flex flex-wrap gap-1.5 pt-2">
                          {job.skills.map((skill, idx) => (
                            <span key={idx} className="bg-white text-neutral-600 border border-neutral-200 text-[9px] font-semibold px-2 py-0.5 rounded">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center gap-4 border-t sm:border-t-0 border-neutral-100 pt-3 sm:pt-0">
                        <div className="text-left sm:text-right">
                          <span className="block text-base font-bold text-neutral-800">{jobAppCount}</span>
                          <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">Applicants</span>
                        </div>

                        <button
                          onClick={() => onDeleteJob(job.id)}
                          className="p-2.5 text-neutral-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all cursor-pointer"
                          title="Delete Posting"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
