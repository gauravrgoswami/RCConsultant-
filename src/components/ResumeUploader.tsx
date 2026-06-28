import React, { useState, useRef } from 'react';
import { Upload, FileText, CheckCircle, RefreshCw, X } from 'lucide-react';
import { motion } from 'motion/react';

interface ResumeUploaderProps {
  onUploadComplete: (data: {
    resumeName: string;
    resumeTextContent: string;
    skills: string[];
  }) => void;
  currentResumeName?: string;
}

const EXTRACTABLE_SKILLS_MAP: { [key: string]: string[] } = {
  web: ['React', 'TypeScript', 'Tailwind CSS', 'HTML', 'CSS', 'JavaScript'],
  frontend: ['React', 'TypeScript', 'Tailwind CSS', 'Redux', 'CSS', 'Figma'],
  backend: ['Node.js', 'Python', 'Express', 'SQL', 'PostgreSQL', 'AWS', 'Docker'],
  fullstack: ['React', 'Node.js', 'TypeScript', 'PostgreSQL', 'Docker', 'AWS'],
  data: ['Python', 'SQL', 'PyTorch', 'TensorFlow', 'Excel', 'Pandas'],
  design: ['Figma', 'UI/UX Design', 'Prototyping', 'User Research', 'Wireframing'],
  marketing: ['SEO', 'Content Writing', 'Copywriting', 'Social Media', 'Email Marketing'],
  finance: ['Financial Modeling', 'Excel', 'Corporate Finance', 'Valuations']
};

export default function ResumeUploader({ onUploadComplete, currentResumeName }: ResumeUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadState, setUploadState] = useState<'idle' | 'uploading' | 'parsing' | 'success'>('idle');
  const [fileName, setFileName] = useState(currentResumeName || '');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const simulateParsing = (selectedFileName: string, customText: string) => {
    setUploadState('uploading');
    setFileName(selectedFileName);

    // Phase 1: Simulate uploading
    setTimeout(() => {
      setUploadState('parsing');

      // Phase 2: Simulate parsing and scanning skills
      setTimeout(() => {
        // Scrape skills based on file name or custom text keywords
        const combinedText = (selectedFileName + ' ' + customText).toLowerCase();
        const detectedSkills = new Set<string>();

        // Check each map entry
        Object.entries(EXTRACTABLE_SKILLS_MAP).forEach(([keyword, skillsList]) => {
          if (combinedText.includes(keyword)) {
            skillsList.forEach(s => detectedSkills.add(s));
          }
        });

        // fallback scan for individual popular skills
        const popularSkills = [
          'react', 'typescript', 'tailwind css', 'python', 'pytorch', 'gemini api',
          'figma', 'ui/ux design', 'aws', 'kubernetes', 'docker', 'seo',
          'financial modeling', 'next.js', 'excel', 'node.js', 'sql'
        ];

        popularSkills.forEach(skill => {
          if (combinedText.includes(skill)) {
            // capitalise correctly
            const cleanSkill = skill === 'ui/ux design' ? 'UI/UX Design' : 
                               skill === 'seo' ? 'SEO' : 
                               skill === 'aws' ? 'AWS' :
                               skill === 'sql' ? 'SQL' :
                               skill.charAt(0).toUpperCase() + skill.slice(1);
            detectedSkills.add(cleanSkill);
          }
        });

        // Ensure at least 2 default skills if nothing was found
        if (detectedSkills.size === 0) {
          detectedSkills.add('Communication');
          detectedSkills.add('Problem Solving');
          detectedSkills.add('Project Management');
        }

        const skillsArray = Array.from(detectedSkills);

        setUploadState('success');
        onUploadComplete({
          resumeName: selectedFileName,
          resumeTextContent: customText || `Professional resume for candidate. Focus areas: ${skillsArray.join(', ')}.`,
          skills: skillsArray
        });
      }, 1500);
    }, 1000);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.name.endsWith('.pdf') || file.name.endsWith('.docx') || file.name.endsWith('.txt')) {
        simulateParsing(file.name, `Content parsed from simulated PDF/Word upload: ${file.name}`);
      } else {
        alert('Please upload a PDF, DOCX, or TXT file.');
      }
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      simulateParsing(file.name, `Simulated resume parsing of file: ${file.name}`);
    }
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  const resetUploader = () => {
    setUploadState('idle');
    setFileName('');
  };

  return (
    <div id="resume-uploader-container" className="bg-white border border-neutral-200 rounded-2xl p-6 shadow-sm">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h4 className="text-sm font-bold text-neutral-800">Resume Upload & Parsing</h4>
          <p className="text-xs text-neutral-500 mt-0.5">Upload a PDF/Word file to autofill profile skills and match jobs.</p>
        </div>
        {fileName && (
          <button
            onClick={resetUploader}
            className="text-xs text-neutral-500 hover:text-red-500 flex items-center gap-1 font-medium transition-colors cursor-pointer"
          >
            <X size={14} /> Clear
          </button>
        )}
      </div>

      {uploadState === 'idle' && (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={triggerFileSelect}
          className={`border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center text-center cursor-pointer transition-all ${
            isDragging
              ? 'border-indigo-500 bg-indigo-50/50'
              : 'border-neutral-200 hover:border-indigo-400 hover:bg-neutral-50/50'
          }`}
        >
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept=".pdf,.docx,.txt"
            className="hidden"
          />
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-full mb-3">
            <Upload size={24} />
          </div>
          <p className="text-sm font-semibold text-neutral-700">Drag & drop your resume here</p>
          <p className="text-xs text-neutral-400 mt-1">or click to browse from device (PDF, DOCX, TXT)</p>
          <div className="mt-4 px-3 py-1 bg-neutral-100 text-[10px] text-neutral-500 rounded-full font-mono">
            Pro Tip: name it 'React Web Developer' to parse specific tech skills!
          </div>
        </div>
      )}

      {(uploadState === 'uploading' || uploadState === 'parsing') && (
        <div className="border border-neutral-100 rounded-xl p-8 flex flex-col items-center justify-center text-center bg-neutral-50/50">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
            className="p-3 bg-indigo-50 text-indigo-600 rounded-full mb-3"
          >
            <RefreshCw size={24} />
          </motion.div>
          <p className="text-sm font-semibold text-neutral-700">
            {uploadState === 'uploading' ? 'Uploading resume file...' : 'AI Engine parsing resume content...'}
          </p>
          <p className="text-xs text-neutral-400 mt-1 font-mono">{fileName}</p>
          <div className="w-48 bg-neutral-200 h-1.5 rounded-full overflow-hidden mt-4">
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: uploadState === 'uploading' ? '40%' : '85%' }}
              transition={{ duration: 1 }}
              className="h-full bg-indigo-600"
            />
          </div>
        </div>
      )}

      {uploadState === 'success' && (
        <div className="border border-indigo-100 rounded-xl p-6 flex flex-col sm:flex-row items-center gap-4 bg-indigo-50/30">
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-full">
            <CheckCircle size={24} />
          </div>
          <div className="flex-1 text-center sm:text-left">
            <p className="text-sm font-semibold text-neutral-800">Resume Parsed Successfully!</p>
            <div className="flex items-center justify-center sm:justify-start gap-1.5 text-xs text-neutral-500 mt-1 font-mono">
              <FileText size={14} className="text-neutral-400" />
              {fileName}
            </div>
            <p className="text-xs text-indigo-600 mt-1 font-semibold">
              ✓ Skills and profile populated automatically.
            </p>
          </div>
          <button
            onClick={resetUploader}
            className="px-4 py-2 bg-white hover:bg-neutral-50 border border-neutral-200 text-neutral-700 text-xs font-semibold rounded-lg transition-all cursor-pointer"
          >
            Upload Another
          </button>
        </div>
      )}
    </div>
  );
}
