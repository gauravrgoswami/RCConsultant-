import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Job, User, Application } from '../types';
import { Search, MapPin, Tag, Briefcase, DollarSign, Calendar, ChevronRight, FileText, CheckCircle2, AlertCircle, Building2, UserX } from 'lucide-react';
import { POPULAR_SKILLS, POPULAR_LOCATIONS } from '../data/mockJobs';

interface JobSearchProps {
  allJobs: Job[];
  allApplications: Application[];
  currentUser: User | null;
  onApplyForJob: (jobId: string, coverLetter?: string) => void;
  onLoginClick: () => void;
  selectedJobExternal: Job | null;
  onSelectJobExternal: (job: Job | null) => void;
}

export default function JobSearch({
  allJobs,
  allApplications,
  currentUser,
  onApplyForJob,
  onLoginClick,
  selectedJobExternal,
  onSelectJobExternal
}: JobSearchProps) {
  // Search parameters
  const [keyword, setKeyword] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('All');
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedJobLocal, setSelectedJobLocal] = useState<Job | null>(null);

  // Application Cover Letter Dialog
  const [isApplying, setIsApplying] = useState(false);
  const [coverLetter, setCoverLetter] = useState('');
  const [applyCompleted, setApplyCompleted] = useState(false);

  // Resolve which job is active (internal or external selection override)
  const activeJob = useMemo(() => {
    if (selectedJobExternal) {
      return selectedJobExternal;
    }
    if (selectedJobLocal) {
      return selectedJobLocal;
    }
    // Default to first job in list if present
    return allJobs[0] || null;
  }, [selectedJobExternal, selectedJobLocal, allJobs]);

  // Handle skill selection toggling
  const toggleSkill = (skill: string) => {
    setSelectedSkills(prev => 
      prev.includes(skill) ? prev.filter(s => s !== skill) : [...prev, skill]
    );
  };

  // Extract unique categories
  const categories = useMemo(() => {
    const list = new Set(allJobs.map(job => job.category));
    return ['All', ...Array.from(list)];
  }, [allJobs]);

  // Extract unique locations from active jobs for select options
  const locationsList = useMemo(() => {
    const list = new Set(allJobs.map(job => job.location));
    return ['All', ...Array.from(list)];
  }, [allJobs]);

  // Search filter core logic
  const filteredJobs = useMemo(() => {
    return allJobs.filter(job => {
      // Keyword matching (title, company, description)
      const matchesKeyword = 
        keyword === '' || 
        job.title.toLowerCase().includes(keyword.toLowerCase()) ||
        job.company.toLowerCase().includes(keyword.toLowerCase()) ||
        job.description.toLowerCase().includes(keyword.toLowerCase());

      // Location matching
      const matchesLocation = 
        selectedLocation === 'All' || 
        job.location.toLowerCase().includes(selectedLocation.toLowerCase()) ||
        (selectedLocation === 'Remote' && job.location.toLowerCase().includes('remote'));

      // Category matching
      const matchesCategory = 
        selectedCategory === 'All' || 
        job.category === selectedCategory;

      // Skills matching (must contain ALL selected skills or if empty matching all)
      const matchesSkills = 
        selectedSkills.length === 0 ||
        selectedSkills.every(skill => 
          job.skills.some(js => js.toLowerCase() === skill.toLowerCase())
        );

      return matchesKeyword && matchesLocation && matchesCategory && matchesSkills;
    });
  }, [allJobs, keyword, selectedLocation, selectedCategory, selectedSkills]);

  // Reset all filters
  const resetFilters = () => {
    setKeyword('');
    setSelectedLocation('All');
    setSelectedSkills([]);
    setSelectedCategory('All');
  };

  // Check if candidate has already applied to active job
  const hasAppliedToActiveJob = useMemo(() => {
    if (!currentUser || !activeJob) return false;
    return allApplications.some(
      app => app.candidateId === currentUser.id && app.jobId === activeJob.id
    );
  }, [currentUser, activeJob, allApplications]);

  const handleApplyClick = () => {
    if (!currentUser) {
      onLoginClick();
      return;
    }
    setIsApplying(true);
  };

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeJob) return;

    onApplyForJob(activeJob.id, coverLetter);
    setApplyCompleted(true);
    
    setTimeout(() => {
      setApplyCompleted(false);
      setIsApplying(false);
      setCoverLetter('');
    }, 1500);
  };

  const selectJob = (job: Job) => {
    onSelectJobExternal(null); // Clear external override
    setSelectedJobLocal(job);
  };

  return (
    <div className="space-y-6">
      
      {/* Quick Search Filtering Control Bar */}
      <div className="bg-white border border-neutral-200 rounded-2xl p-5 shadow-sm space-y-4">
        <h3 className="text-sm font-bold text-neutral-800 uppercase tracking-wider flex items-center gap-1.5">
          <Search size={16} className="text-indigo-600" /> Quick Search Workspace
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Keyword Search */}
          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-neutral-400">
              <Search size={16} />
            </span>
            <input
              type="text"
              placeholder="Search by role title, company, tech..."
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-neutral-50 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-colors"
            />
          </div>

          {/* Location Picker */}
          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-neutral-400">
              <MapPin size={16} />
            </span>
            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-neutral-50 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-colors appearance-none font-medium text-neutral-700"
            >
              <option value="All">Locations: Worldwide</option>
              {locationsList.filter(l => l !== 'All').map((loc, idx) => (
                <option key={idx} value={loc}>{loc}</option>
              ))}
              <option value="Remote">Remote Only</option>
            </select>
          </div>

          {/* Category Picker */}
          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-neutral-400">
              <Briefcase size={16} />
            </span>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-neutral-50 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-colors appearance-none font-medium text-neutral-700"
            >
              <option value="All">All Specializations</option>
              {categories.filter(c => c !== 'All').map((cat, idx) => (
                <option key={idx} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Skill-based Filtering Pills */}
        <div className="border-t border-neutral-100 pt-3">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2">
            <span className="text-xs font-bold text-neutral-500 uppercase tracking-wider flex items-center gap-1">
              <Tag size={12} /> Skill Filters:
            </span>
            <div className="flex flex-wrap gap-1.5 flex-1">
              {POPULAR_SKILLS.map((skill, idx) => {
                const isSelected = selectedSkills.includes(skill);
                return (
                  <button
                    key={idx}
                    onClick={() => toggleSkill(skill)}
                    className={`text-[10px] px-2.5 py-1 rounded-full font-bold transition-all border cursor-pointer ${
                      isSelected
                        ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm'
                        : 'bg-neutral-50 border-neutral-200 text-neutral-600 hover:border-neutral-300'
                    }`}
                  >
                    {skill}
                  </button>
                );
              })}
            </div>
            {(selectedSkills.length > 0 || keyword || selectedLocation !== 'All' || selectedCategory !== 'All') && (
              <button
                onClick={resetFilters}
                className="text-xs font-semibold text-red-500 hover:text-red-600 transition-colors cursor-pointer self-end sm:self-auto"
              >
                Clear Filters
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Jobs Listing Split View */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        
        {/* Left Side: Match Results */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex justify-between items-center text-xs text-neutral-500 font-semibold px-1">
            <span>Showing {filteredJobs.length} matching listings</span>
            {selectedSkills.length > 0 && <span className="text-indigo-600">Skill matching active</span>}
          </div>

          <div className="space-y-3 overflow-y-auto max-h-[600px] pr-1">
            {filteredJobs.map((job) => {
              const isActive = activeJob?.id === job.id;
              return (
                <motion.div
                  key={job.id}
                  onClick={() => selectJob(job)}
                  className={`border rounded-2xl p-4 cursor-pointer transition-all hover:shadow-sm ${
                    isActive
                      ? 'border-indigo-600 bg-indigo-50/10 shadow-sm'
                      : 'border-neutral-200 bg-white hover:border-neutral-300'
                  }`}
                  whileHover={{ y: -1 }}
                >
                  <div className="flex justify-between items-start">
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5">
                        <h4 className="text-sm font-bold text-neutral-800 line-clamp-1">{job.title}</h4>
                        {job.isFeatured && (
                          <span className="bg-amber-100 text-amber-800 font-bold px-1.5 py-0.5 rounded text-[8px] uppercase tracking-wide border border-amber-200">
                            Featured
                          </span>
                        )}
                      </div>
                      <p className="text-xs font-medium text-neutral-600">{job.company}</p>
                    </div>

                    <span className="text-[9px] font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100">
                      {job.type}
                    </span>
                  </div>

                  {/* Skills tags */}
                  <div className="flex flex-wrap gap-1 mt-3">
                    {job.skills.slice(0, 4).map((s, idx) => (
                      <span key={idx} className="text-[9px] bg-neutral-100 text-neutral-600 border border-neutral-200/40 px-1.5 py-0.5 rounded">
                        {s}
                      </span>
                    ))}
                    {job.skills.length > 4 && (
                      <span className="text-[9px] text-neutral-400 font-semibold self-center pl-1">
                        +{job.skills.length - 4} more
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between border-t border-neutral-100 pt-3 mt-4 text-[10px] text-neutral-400 font-semibold">
                    <span className="flex items-center gap-1">
                      <MapPin size={10} />
                      {job.location}
                    </span>
                    <span className="text-indigo-600 font-bold font-mono">{job.salary}</span>
                  </div>
                </motion.div>
              );
            })}

            {filteredJobs.length === 0 && (
              <div className="text-center py-12 bg-white border border-neutral-200 rounded-2xl">
                <UserX size={32} className="mx-auto text-neutral-300 mb-2" />
                <h4 className="text-sm font-bold text-neutral-700">No jobs match your criteria</h4>
                <p className="text-xs text-neutral-400 max-w-xs mx-auto mt-1">
                  Try clearing some skill pills or widening your location search to discover opportunities!
                </p>
                <button
                  onClick={resetFilters}
                  className="mt-4 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold cursor-pointer"
                >
                  Reset Search
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right Side: Detailed Viewport */}
        <div className="lg:col-span-3">
          {activeJob ? (
            <div className="bg-white border border-neutral-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6 sticky top-6">
              
              {/* Job Summary Block */}
              <div className="flex flex-col sm:flex-row justify-between items-start gap-4 pb-6 border-b border-neutral-100">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-1 bg-neutral-100 text-neutral-700 border border-neutral-200 rounded-md text-[10px] font-bold uppercase tracking-wider">
                      {activeJob.category}
                    </span>
                    <span className="px-2.5 py-1 bg-indigo-50 text-indigo-700 border border-indigo-100 rounded-md text-[10px] font-bold uppercase tracking-wider">
                      {activeJob.experienceLevel}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-neutral-900 tracking-tight">{activeJob.title}</h3>
                  <p className="text-sm font-medium text-neutral-500">{activeJob.company}</p>
                </div>

                <div className="sm:text-right space-y-1">
                  <span className="text-base font-bold text-indigo-600 block font-mono">{activeJob.salary}</span>
                  <span className="text-xs text-neutral-400 block font-medium flex items-center justify-start sm:justify-end gap-1">
                    <MapPin size={12} />
                    {activeJob.location}
                  </span>
                </div>
              </div>

              {/* Job Requirements */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-neutral-700 uppercase tracking-wider">Position Requirements</h4>
                <ul className="space-y-2 text-xs text-neutral-600">
                  {activeJob.requirements.map((req, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-indigo-600 mt-0.5">•</span>
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Job Description */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-neutral-700 uppercase tracking-wider">Overview Description</h4>
                <p className="text-xs text-neutral-600 leading-relaxed whitespace-pre-line">
                  {activeJob.description}
                </p>
              </div>

              {/* Skills required section */}
              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-bold text-neutral-700 uppercase tracking-wider">Skills & Tech Stack</h4>
                <div className="flex flex-wrap gap-1.5">
                  {activeJob.skills.map((skill, idx) => (
                    <span 
                      key={idx} 
                      className="px-3 py-1 bg-neutral-100 hover:bg-neutral-200/60 border border-neutral-200 text-neutral-700 rounded-lg text-xs font-semibold cursor-pointer transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Interactive Apply Form */}
              <div className="border-t border-neutral-100 pt-6 mt-6">
                {applyCompleted ? (
                  <div className="p-4 bg-emerald-50 text-emerald-700 text-sm font-semibold rounded-xl border border-emerald-100 flex items-center gap-2 justify-center">
                    <CheckCircle2 size={18} /> Application Tracked! View progress in Candidate Dashboard.
                  </div>
                ) : isApplying ? (
                  <form onSubmit={handleApplySubmit} className="space-y-4 bg-neutral-50 p-4 border border-neutral-100 rounded-2xl">
                    <div className="flex justify-between items-center pb-2 border-b border-neutral-200/50">
                      <h4 className="text-xs font-bold text-neutral-700 uppercase tracking-wider">Apply to {activeJob.company}</h4>
                      <button 
                        type="button" 
                        onClick={() => setIsApplying(false)} 
                        className="text-neutral-400 hover:text-neutral-600 cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <label className="block text-[10px] font-bold text-neutral-500 uppercase tracking-wider mb-1">
                          Cover Note (Optional)
                        </label>
                        <textarea
                          rows={3}
                          value={coverLetter}
                          onChange={(e) => setCoverLetter(e.target.value)}
                          placeholder="Introduce yourself, highlight matching skills, or state your start availability..."
                          className="w-full text-xs p-2.5 bg-white border border-neutral-200 rounded-xl focus:outline-none focus:border-indigo-500 resize-none"
                        />
                      </div>

                      {currentUser?.resumeName ? (
                        <div className="p-2.5 bg-white border border-neutral-200 rounded-xl flex items-center gap-2 text-[10px] text-neutral-600 font-semibold font-mono">
                          <FileText size={14} className="text-neutral-400 animate-pulse" />
                          <span>Linked Resume: {currentUser.resumeName}</span>
                        </div>
                      ) : (
                        <div className="p-2.5 bg-amber-50 border border-amber-100 rounded-xl text-[10px] text-amber-700 font-semibold flex items-center gap-1.5">
                          <AlertCircle size={14} />
                          <span>No resume uploaded yet. Your core profile details will be submitted. Upload a resume in the candidate portal to unlock parse matching!</span>
                        </div>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs rounded-xl transition-colors cursor-pointer"
                    >
                      Submit Application to Talent Pool
                    </button>
                  </form>
                ) : (
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      {hasAppliedToActiveJob ? (
                        <p className="text-xs text-emerald-600 font-semibold flex items-center gap-1.5 bg-emerald-50 border border-emerald-100 px-3 py-1.5 rounded-xl">
                          <CheckCircle2 size={14} /> You have already applied for this position!
                        </p>
                      ) : currentUser?.role === 'employer' ? (
                        <p className="text-xs text-amber-600 font-semibold flex items-center gap-1 bg-amber-50 border border-amber-100 px-3 py-1.5 rounded-xl">
                          <AlertCircle size={14} /> Logged in as Employer (Cannot apply)
                        </p>
                      ) : (
                        <p className="text-xs text-neutral-500 font-medium">
                          {currentUser ? 'Ready to apply with your active profile & resume.' : 'Log in as Candidate to apply.'}
                        </p>
                      )}
                    </div>

                    {!hasAppliedToActiveJob && currentUser?.role !== 'employer' && (
                      <button
                        onClick={handleApplyClick}
                        className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-semibold shadow-sm transition-all cursor-pointer flex items-center gap-2 self-end sm:self-auto"
                      >
                        Apply Now
                      </button>
                    )}
                  </div>
                )}
              </div>

            </div>
          ) : (
            <div className="bg-white border border-neutral-200 rounded-3xl p-12 text-center text-neutral-400">
              Select a job listing to view the detailed requirement specification sheet.
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
