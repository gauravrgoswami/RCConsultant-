# TalentSphere - Enterprise Recruitment & Workforce Platform
### System Architecture, Database Schemas, API Contracts, and Technical Documentation

Welcome to the official technical documentation for **TalentSphere**, a high-performance, enterprise-grade recruitment and workforce management platform. This system is designed with a modular React architecture, full responsive Bento Grid design themes, client-side persistence, and automated AI resume parsing simulation pipelines.

---

## 1. System Architecture & Separation of Concerns

TalentSphere is organized into a highly modular, decoupled structural pattern:
*   `src/types.ts`: Serves as the single source of truth for database models, domain objects, application state, and type safety.
*   `src/data/mockJobs.ts`: Houses the seeded enterprise workforce data, category lists, popular taxonomy systems, and skill indexes.
*   `src/components/Navbar.tsx`: Coordinates global application layout routing, brand identity, account status switches, and session triggers.
*   `src/components/AuthModal.tsx`: Implements candidate and employer register/login systems with simulated credentials and session managers.
*   `src/components/JobSearch.tsx`: Provides high-speed filtering mechanisms (skills taxonomy, location, search indexes) and quick-apply workspaces.
*   `src/components/CandidateDashboard.tsx`: Controls the candidate experience, featuring drag-and-drop resume uploading, profile metadata management, and pipeline tracker gauges.
*   `src/components/EmployerDashboard.tsx`: Handles the recruiter workspace, including workforce KPI dashboards, interview progress pipelines, and job publishing tools.
*   `src/App.tsx`: The orchestrator matching states and coordinating CRUD requests reactively across sub-components.

---

## 2. Database Schema (NoSQL Firestore Representation)

The database models are represented below using relational TypeScript specifications. In production, these align directly with scalable Firebase Firestore document structure collections.

### `users` Collection
Each document stores candidate and employer profile specifications:
```typescript
interface User {
  id: string;               // Unique primary identifier
  email: string;            // User login and notification target
  name: string;             // Human legible display name
  role: 'candidate' | 'employer'; // RBAC Authorization level
  title?: string;           // Professional title (Candidates)
  bio?: string;             // Longform biography text
  skills?: string[];        // Array of matching skill tags
  location?: string;        // Geographic or Remote preference
  phone?: string;           // Optional contact number
  resumeName?: string;      // Linked file metadata info
  resumeUploadedAt?: string;// File capture date timestamp
  resumeTextContent?: string;// Parsed resume index text
  companyName?: string;     // Corporate branding name (Employers)
  companyWebsite?: string;  // Corporate website link
}
```

### `jobs` Collection
Stores details for active workforce listings published by employers:
```typescript
interface Job {
  id: string;               // Job primary key
  employerId: string;       // Foreign key pointing to users.id
  title: string;            // Opportunity title
  company: string;          // Corporate name copy
  companyLogo?: string;     // URL path to Unsplash brand placeholder
  description: string;      // Markdown overview description
  requirements: string[];   // Critical bullet requirements
  skills: string[];         // Tech stack keywords
  location: string;         // City or 'Remote'
  type: 'Full-time' | 'Part-time' | 'Contract' | 'Remote';
  salary: string;           // Range compensation string
  category: string;         // Job sector (e.g. 'Software Engineering')
  experienceLevel: 'Entry Level' | 'Mid Level' | 'Senior Level' | 'Executive';
  postedAt: string;         // ISO timestamp of creation
  isFeatured?: boolean;     // Highlight placement flag
}
```

### `applications` Collection
Maps the interactive workflow between candidates and corporate job postings:
```typescript
interface Application {
  id: string;               // Application identifier
  jobId: string;            // Foreign key referencing jobs.id
  jobTitle: string;         // Cached title for denormalized reading
  company: string;          // Cached company name
  candidateId: string;      // Foreign key referencing users.id
  candidateName: string;    // Denormalized candidate name
  candidateEmail: string;   // Denormalized contact email
  candidateTitle?: string;  // Candidate profession title
  candidateSkills?: string[];// Skills matching array
  resumeName?: string;      // Linked resume name
  resumeTextContent?: string;// Extracted resume copy index
  status: 'Applied' | 'Screening' | 'Interviewing' | 'Offered' | 'Rejected'; // Progression Tracking
  appliedAt: string;        // Submission ISO timestamp
  coverLetter?: string;     // Interactive cover message
  notes?: string;           // Private comments and scheduling notes
}
```

---

## 3. Core API Contracts (Mock endpoints representation)

### 🔑 Authentication
*   `POST /api/auth/register`: Creates candidate or employer entity credentials, seeds defaults, and persists values.
*   `POST /api/auth/login`: Matches login queries against cached databases and returns the session object.

### 💼 Jobs Directory
*   `GET /api/jobs`: Retrieves full listings database matching skill parameters, categories, or keywords.
*   `POST /api/jobs/create`: Authorized endpoint for employers to publish a new requirement sheet.
*   `DELETE /api/jobs/:id`: Revokes a posting and marks related applications as politely rejected.

### 📂 Applications Pipeline
*   `GET /api/applications`: Pulls submission trackers for Candidate dashboard or Employer management panels.
*   `POST /api/applications/apply`: Inserts a new candidate application into the active database pipeline.
*   `PATCH /api/applications/:id/status`: Transitions progress state metrics (e.g. from `Screening` to `Interviewing`), capturing feedback notes.

---

## 4. AI-Assisted Workflows & Resume Parsing Pipeline

TalentSphere includes a highly reactive simulated **AI parsing parser engine** (`src/components/ResumeUploader.tsx`) implementing keywords, file context scans, and heuristic models:
1.  **Ingestion**: Drag-and-drop or manual upload scans files (`.pdf`, `.docx`, `.txt`).
2.  **AI OCR Simulation**: Parses filename strings and text blocks. E.g. Filenames containing `"frontend"`, `"design"`, or `"marketing"` trigger specialized skill extraction maps.
3.  **Entity Linking**: Matches extracted terminology against popular tech sector taxonomies (`React`, `TypeScript`, `Figma`, etc.).
4.  **Autofill Hydration**: Merges newly detected technologies with existing profile matrices to calculate real-time matches instantly.

---

## 5. Deployment Guidelines & Environment Configuration

### Environmental variables (`.env.example`)
*   `GEMINI_API_KEY`: Secrets management token for advanced backend model workflows.
*   `APP_URL`: Automated deployment endpoint reference used to route callback redirects.

### Compilation Commands
```bash
# Install dependencies
npm install

# Run Vite dev server on local sandbox port 3000
npm run dev

# Compile and lint source files for production
npm run build
```
The architecture compiles successfully to static files under the `/dist` directory for lightning-fast container deployment via Cloud Run.
