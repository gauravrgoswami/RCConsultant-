export type UserRole = 'candidate' | 'employer';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  // Candidate profile fields
  title?: string;
  bio?: string;
  skills?: string[];
  location?: string;
  phone?: string;
  resumeUrl?: string;
  resumeName?: string;
  resumeUploadedAt?: string;
  resumeTextContent?: string;
  // Employer profile fields
  companyName?: string;
  companyLogo?: string;
  companyWebsite?: string;
}

export interface Job {
  id: string;
  employerId: string;
  title: string;
  company: string;
  companyLogo?: string;
  description: string;
  requirements: string[];
  skills: string[];
  location: string;
  type: 'Full-time' | 'Part-time' | 'Contract' | 'Remote';
  salary: string;
  category: string;
  experienceLevel: 'Entry Level' | 'Mid Level' | 'Senior Level' | 'Executive';
  postedAt: string;
  isFeatured?: boolean;
}

export type ApplicationStatus = 'Applied' | 'Screening' | 'Interviewing' | 'Offered' | 'Rejected';

export interface Application {
  id: string;
  jobId: string;
  jobTitle: string;
  company: string;
  candidateId: string;
  candidateName: string;
  candidateEmail: string;
  candidateTitle?: string;
  candidateSkills?: string[];
  resumeName?: string;
  resumeTextContent?: string;
  status: ApplicationStatus;
  appliedAt: string;
  coverLetter?: string;
  notes?: string; // Private notes for employer
}
