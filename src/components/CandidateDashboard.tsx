import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  User, Job, Application, ApplicationStatus 
} from '../types';
import { 
  Briefcase, MapPin, Tag, Compass, Layers, CheckCircle2, 
  Hourglass, Calendar, Search, Building, UserCheck, ChevronRight, XCircle, FileSpreadsheet, Edit3, Save, MessageSquare
} from 'lucide-react';
import ResumeUploader from './ResumeUploader';

interface CandidateDashboardProps {
  user: User;
  onUpdateUser: (updatedUser: User) => void;
  allJobs: Job[];
  allApplications: Application[];
  onApplyForJob: (jobId: string, coverLetter?: string) => void;
  onSelectJob: (job: Job) => void;
}

export default function CandidateDashboard({
  user,
  onUpdateUser,
  allJobs,
  allApplications,
  onApplyForJob,
  onSelectJob
}: CandidateDashboardProps) {
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [profileName, setProfileName] = useState(user.name);
  const [profileTitle, setProfileTitle] = useState(user.title || '');
  const [profileLocation, setProfileLocation] = useState(user.location || '');
  const [profileBio, setProfileBio] = useState(user.bio || '');
  const [skillsString, setSkillsString] = useState((user.skills || []).join(', '));

  // Filter application statuses
  const candidateApps = allApplications.filter(app => app.candidateId === user.id);

  // Suggested jobs based on overlapping skills
  const suggestedJobs = allJobs.filter(job => {
    // Exclude already applied
    const alreadyApplied = candidateApps.some(app => app.jobId === job.id);
    if (alreadyApplied) return false;

    // Overlapping skills
    const userSkills = user.skills || [];
    const overlap = job.skills.some(skill => 
      userSkills.some(us => us.toLowerCase() === skill.toLowerCase())
    );
    return overlap || userSkills.length === 0; // if no skills, show all
  });

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedSkills = skillsString
      .split(',')
      .map(s => s.trim())
      .filter(Boolean);

    onUpdateUser({
      ...user,
      name: profileName,
      title: profileTitle,
      location: profileLocation,
      bio: profileBio,
      skills: parsedSkills
    });
    setIsEditingProfile(false);
  };

  const handleResumeUpload = (data: { resumeName: string; resumeTextContent: string; skills: string[] }) => {
    // Merge existing skills with parsed skills to create a rich profile
    const existingSkills = user.skills || [];
    const uniqueSkills = Array.from(new Set([...existingSkills, ...data.skills]));

    onUpdateUser({
      ...user,
      resumeName: data.resumeName,
      resumeTextContent: data.resumeTextContent,
      resumeUploadedAt: new Date().toLocaleDateString(),
      skills: uniqueSkills,
      // Autofill professional title if parsing detected certain role themes
      title: user.title || (data.resumeName.toLowerCase().includes('frontend') ? 'Frontend Engineer' : 
                          data.resumeName.toLowerCase().includes('design') ? 'Product Designer' : 
                          data.resumeName.toLowerCase().includes('data') ? 'Data Scientist' : user.title)
    });

    // Update form field string too if we are looking at editing
    setSkillsString(uniqueSkills.join(', '));
    if (!user.title) {
      setProfileTitle(data.resumeName.toLowerCase().includes('frontend') ? 'Frontend Engineer' : 
                      data.resumeName.toLowerCase().includes('design') ? 'Product Designer' : 
                      data.resumeName.toLowerCase().includes('data') ? 'Data Scientist' : '');
    }
  };

  // Status styling configurations
  const getStatusConfig = (status: ApplicationStatus) => {
    switch (status) {
      case 'Applied':
        return {
          icon: <Hourglass size={14} className="text-blue-500 animate-pulse" />,
          bgColor: 'bg-blue-50 text-blue-700 border-blue-100',
          progress: 20
        };
      case 'Screening':
        return {
          icon: <Layers size={14} className="text-amber-500" />,
          bgColor: 'bg-amber-50 text-amber-700 border-amber-100',
          progress: 40
        };
      case 'Interviewing':
        return {
          icon: <MessageSquare size={14} className="text-violet-500 animate-bounce" />,
          bgColor: 'bg-violet-50 text-violet-700 border-violet-100',
          progress: 70
        };
      case 'Offered':
        return {
          icon: <UserCheck size={14} className="text-emerald-500" />,
          bgColor: 'bg-emerald-50 text-emerald-700 border-emerald-100',
          progress: 100
        };
      case 'Rejected':
        return {
          icon: <XCircle size={14} className="text-red-500" />,
          bgColor: 'bg-red-50 text-red-700 border-red-100',
          progress: 100
        };
    }
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Welcome Banner */}
      <div className="bg-neutral-900 rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden shadow-sm">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 mix-blend-multiply pointer-events-none" />
        <div className="relative z-10 max-w-2xl space-y-2">
          <span className="px-3 py-1 bg-indigo-500/30 text-indigo-300 rounded-full text-xs font-semibold uppercase tracking-wider">
            Candidate Workspace
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Hello, {user.name}!
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
            {user.title ? `${user.title} • ` : ''} {user.location ? `${user.location}` : 'Ready for matching'}
          </p>
          <p className="text-neutral-300 text-xs sm:text-sm italic pt-1 max-w-xl">
            "{user.bio || 'Add a bio to introduce yourself to employers looking at our candidate database!'}"
          </p>
        </div>
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Profile Card & Resume Uploader */}
        <div className="lg:col-span-1 space-y-6">
          
          {/* Profile Editor Card */}
          <div className="bg-white border border-neutral-200 rounded-2xl p-6 shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-sm font-bold text-neutral-800 uppercase tracking-wider">My Profile Profile</h3>
              <button
                onClick={() => setIsEditingProfile(!isEditingProfile)}
                className="p-1.5 text-neutral-500 hover:text-indigo-600 hover:bg-neutral-50 rounded-lg transition-colors cursor-pointer"
              >
                <Edit3 size={16} />
              </button>
            </div>

            {isEditingProfile ? (
              <form onSubmit={handleProfileSave} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-neutral-500 mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={profileName}
                    onChange={(e) => setProfileName(e.target.value)}
                    className="w-full px-3 py-2 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-500 mb-1">Professional Title</label>
                  <input
                    type="text"
                    value={profileTitle}
                    onChange={(e) => setProfileTitle(e.target.value)}
                    className="w-full px-3 py-2 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500"
                    placeholder="Senior React Developer"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-500 mb-1">Location</label>
                  <input
                    type="text"
                    value={profileLocation}
                    onChange={(e) => setProfileLocation(e.target.value)}
                    className="w-full px-3 py-2 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500"
                    placeholder="Remote"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-500 mb-1">Short Bio</label>
                  <textarea
                    value={profileBio}
                    onChange={(e) => setProfileBio(e.target.value)}
                    rows={3}
                    className="w-full px-3 py-2 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500 resize-none"
                    placeholder="Brief intro..."
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-500 mb-1">Skills (Comma-separated)</label>
                  <input
                    type="text"
                    value={skillsString}
                    onChange={(e) => setSkillsString(e.target.value)}
                    className="w-full px-3 py-2 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500"
                    placeholder="React, AWS, TypeScript"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Save size={14} /> Save Profile Changes
                </button>
              </form>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-neutral-100 rounded-full flex items-center justify-center text-indigo-600 font-bold text-lg">
                    {user.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-neutral-800">{user.name}</h4>
                    <p className="text-xs text-neutral-500">{user.email}</p>
                  </div>
                </div>

                <div className="space-y-2 text-xs text-neutral-600 border-t border-neutral-100 pt-3">
                  <div className="flex items-center gap-2">
                    <Briefcase size={14} className="text-neutral-400" />
                    <span>{user.title || 'Add professional title'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin size={14} className="text-neutral-400" />
                    <span>{user.location || 'Add location'}</span>
                  </div>
                </div>

                <div className="border-t border-neutral-100 pt-3">
                  <h4 className="text-xs font-bold text-neutral-700 mb-2">My Skills</h4>
                  {user.skills && user.skills.length > 0 ? (
                    <div className="flex flex-wrap gap-1.5">
                      {user.skills.map((skill, i) => (
                        <span key={i} className="px-2 py-0.5 bg-neutral-100 text-neutral-700 rounded-md text-[10px] font-medium border border-neutral-200/50">
                          {skill}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-neutral-400 italic">No skills added yet. Upload a resume to populate.</p>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Resume Upload Box */}
          <ResumeUploader 
            onUploadComplete={handleResumeUpload} 
            currentResumeName={user.resumeName}
          />
        </div>

        {/* Right Column: Applications Tracker Pipeline & Suggested Jobs */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Tracking Pipeline Section */}
          <div className="bg-white border border-neutral-200 rounded-2xl p-6 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-base font-bold text-neutral-800">Application Pipeline</h3>
                <p className="text-xs text-neutral-500 mt-0.5">Track and manage your submitted applications</p>
              </div>
              <span className="px-2.5 py-1 bg-neutral-100 border border-neutral-200 rounded-full text-xs font-semibold text-neutral-700">
                {candidateApps.length} active applications
              </span>
            </div>

            {candidateApps.length === 0 ? (
              <div className="text-center py-12 border-2 border-dashed border-neutral-100 rounded-xl">
                <Compass className="mx-auto text-neutral-300 mb-3" size={32} />
                <h4 className="text-sm font-bold text-neutral-700">No applications tracked yet</h4>
                <p className="text-xs text-neutral-400 max-w-sm mx-auto mt-1">
                  Start searching our listings and apply for jobs! Your pipeline tracking tools will show progress instantly here.
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                {candidateApps.map((app) => {
                  const config = getStatusConfig(app.status);
                  return (
                    <div 
                      key={app.id} 
                      className="border border-neutral-200 rounded-xl p-4 hover:border-neutral-300 transition-all shadow-sm"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-neutral-100">
                        <div>
                          <h4 className="text-sm font-bold text-neutral-800 hover:text-indigo-600 transition-colors cursor-pointer flex items-center gap-1.5"
                              onClick={() => {
                                const matchedJob = allJobs.find(j => j.id === app.jobId);
                                if (matchedJob) onSelectJob(matchedJob);
                              }}>
                            {app.jobTitle}
                            <ChevronRight size={14} className="text-neutral-400" />
                          </h4>
                          <p className="text-xs text-neutral-500 flex items-center gap-1 mt-0.5">
                            <Building size={12} />
                            {app.company}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={`px-2.5 py-1 text-xs font-semibold border rounded-full flex items-center gap-1.5 ${config.bgColor}`}>
                            {config.icon}
                            {app.status}
                          </span>
                        </div>
                      </div>

                      {/* Visual progression timeline */}
                      <div className="pt-3">
                        <div className="flex justify-between items-center text-[10px] text-neutral-400 mb-1.5 font-semibold">
                          <span>Progress Tracker:</span>
                          <span className="font-mono text-indigo-600">{config.progress}%</span>
                        </div>
                        <div className="w-full bg-neutral-100 h-2 rounded-full overflow-hidden relative">
                          <div 
                            className={`h-full rounded-full transition-all duration-500 ${
                              app.status === 'Rejected' ? 'bg-red-500' : 'bg-gradient-to-r from-indigo-500 to-indigo-600'
                            }`}
                            style={{ width: `${config.progress}%` }}
                          />
                        </div>
                        
                        <div className="grid grid-cols-5 text-center text-[10px] text-neutral-400 font-semibold mt-1.5">
                          <span className={app.status !== 'Rejected' ? 'text-indigo-600' : ''}>Applied</span>
                          <span className={['Screening', 'Interviewing', 'Offered'].includes(app.status) ? 'text-indigo-600' : ''}>Screening</span>
                          <span className={['Interviewing', 'Offered'].includes(app.status) ? 'text-indigo-600' : ''}>Interview</span>
                          <span className={app.status === 'Offered' ? 'text-indigo-600' : ''}>Offer</span>
                          <span className={app.status === 'Rejected' ? 'text-red-500' : ''}>Closed</span>
                        </div>
                      </div>

                      {/* Notes / Feedback */}
                      {app.notes && (
                        <div className="mt-3 p-2.5 bg-neutral-50 border border-neutral-100 rounded-lg text-xs text-neutral-600 italic">
                          <span className="font-bold text-neutral-700 not-italic block mb-0.5">Employer Update:</span>
                          "{app.notes}"
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Smart Match Job recommendations */}
          <div className="bg-white border border-neutral-200 rounded-2xl p-6 shadow-sm">
            <h3 className="text-base font-bold text-neutral-800 mb-1">Smart Jobs Match</h3>
            <p className="text-xs text-neutral-500 mb-4">Recommended roles aligned with your specified skill set</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {suggestedJobs.slice(0, 4).map((job) => (
                <div 
                  key={job.id} 
                  className="p-4 border border-neutral-100 hover:border-neutral-200 rounded-xl transition-all hover:shadow-sm bg-neutral-50/30 flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded-full">
                      {job.experienceLevel}
                    </span>
                    <h4 
                      onClick={() => onSelectJob(job)}
                      className="text-sm font-bold text-neutral-800 hover:text-indigo-600 transition-colors mt-2 cursor-pointer line-clamp-1"
                    >
                      {job.title}
                    </h4>
                    <p className="text-xs text-neutral-500 font-medium">{job.company}</p>
                    
                    <div className="flex flex-wrap gap-1 mt-3">
                      {job.skills.slice(0, 3).map((s, i) => (
                        <span key={i} className="text-[9px] bg-white text-neutral-600 px-1.5 py-0.5 rounded border border-neutral-200">
                          {s}
                        </span>
                      ))}
                      {job.skills.length > 3 && (
                        <span className="text-[9px] text-neutral-400 font-semibold pl-1">
                          +{job.skills.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-neutral-100 pt-3 mt-4 text-[10px] text-neutral-500 font-medium">
                    <span className="flex items-center gap-1">
                      <MapPin size={10} />
                      {job.location}
                    </span>
                    <span className="text-indigo-600 font-bold">{job.salary}</span>
                  </div>
                </div>
              ))}

              {suggestedJobs.length === 0 && (
                <div className="col-span-full text-center py-6">
                  <p className="text-xs text-neutral-400 italic">No direct suggestions. Update your skills or browse the full listings directory!</p>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
