import { Job } from '../types';

export const INITIAL_JOBS: Job[] = [
  {
    id: 'job-1',
    employerId: 'emp-1',
    title: 'Senior Frontend Engineer (React)',
    company: 'TechNexus Solutions',
    companyLogo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=80',
    description: 'We are looking for a Senior Frontend Engineer who is passionate about crafting high-performance, beautiful user interfaces using React, TypeScript, and Tailwind CSS. You will lead the development of our flagship product and mentor junior developers.',
    requirements: [
      '5+ years of experience with modern Javascript frameworks (React, Vue, or Angular).',
      'Strong expertise in TypeScript, HTML5, CSS3, and utility-first CSS frameworks like Tailwind.',
      'Experience with state management libraries (Redux, Zustand, Recoil).',
      'Familiarity with performance optimization techniques and Web Vitals.'
    ],
    skills: ['React', 'TypeScript', 'Tailwind CSS', 'Zustand', 'Next.js'],
    location: 'Remote (US/Canada)',
    type: 'Remote',
    salary: '$130,000 - $160,000',
    category: 'Software Engineering',
    experienceLevel: 'Senior Level',
    postedAt: '2026-06-25T10:00:00Z',
    isFeatured: true
  },
  {
    id: 'job-2',
    employerId: 'emp-2',
    title: 'Product UI/UX Designer',
    company: 'CreativeFlow Studio',
    companyLogo: 'https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?w=150&auto=format&fit=crop&q=80',
    description: 'Join our creative team to shape the future of mobile and web experiences. As a UI/UX Designer, you will translate user needs, business requirements, and technical constraints into beautiful, intuitive, and engaging products.',
    requirements: [
      '3+ years of experience as a UI/UX Designer, Product Designer, or similar role.',
      'A strong portfolio showcasing end-to-end design solutions, wireframes, and high-fidelity prototypes.',
      'Proficiency in Figma, Adobe XD, or Sketch.',
      'Excellent understanding of user-centered design principles and typography.'
    ],
    skills: ['Figma', 'UI/UX Design', 'Prototyping', 'User Research', 'Wireframing'],
    location: 'New York, NY',
    type: 'Full-time',
    salary: '$95,000 - $120,000',
    category: 'Design & Creative',
    experienceLevel: 'Mid Level',
    postedAt: '2026-06-26T14:30:00Z',
    isFeatured: true
  },
  {
    id: 'job-3',
    employerId: 'emp-1',
    title: 'DevOps & Infrastructure Engineer',
    company: 'TechNexus Solutions',
    companyLogo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=80',
    description: 'We are seeking a DevOps Engineer to manage, automate, and scale our cloud infrastructure. You will work closely with developers to optimize deployment pipelines and ensure high availability of our services.',
    requirements: [
      '3+ years of DevOps/SRE experience.',
      'Strong knowledge of AWS, Google Cloud, or Azure.',
      'Experience with Infrastructure as Code (Terraform, CloudFormation).',
      'Proficiency with Docker, Kubernetes, and CI/CD tools (GitHub Actions, Jenkins).'
    ],
    skills: ['AWS', 'Kubernetes', 'Docker', 'Terraform', 'CI/CD'],
    location: 'San Francisco, CA',
    type: 'Full-time',
    salary: '$140,000 - $175,000',
    category: 'DevOps & SRE',
    experienceLevel: 'Senior Level',
    postedAt: '2026-06-27T09:15:00Z',
    isFeatured: false
  },
  {
    id: 'job-4',
    employerId: 'emp-3',
    title: 'AI/ML Solutions Engineer',
    company: 'MindAI Labs',
    companyLogo: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=150&auto=format&fit=crop&q=80',
    description: 'MindAI Labs is building next-generation intelligence tools. As an AI Solutions Engineer, you will build applications leveraging large language models, fine-tune models on proprietary datasets, and construct production-ready AI pipelines.',
    requirements: [
      'Solid programming background in Python, PyTorch, or TensorFlow.',
      'Hands-on experience with LLM APIs (Gemini, OpenAI) and orchestration tools (LangChain, LlamaIndex).',
      'Knowledge of vector databases (Chroma, Pinecone, pgvector).',
      'Understanding of machine learning concepts and deep learning model architectures.'
    ],
    skills: ['Python', 'PyTorch', 'Gemini API', 'LLMs', 'Vector Databases'],
    location: 'Boston, MA',
    type: 'Remote',
    salary: '$150,000 - $190,000',
    category: 'Data Science & AI',
    experienceLevel: 'Mid Level',
    postedAt: '2026-06-28T01:00:00Z',
    isFeatured: true
  },
  {
    id: 'job-5',
    employerId: 'emp-4',
    title: 'Senior Financial Analyst',
    company: 'PeakCapital Ventures',
    companyLogo: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=150&auto=format&fit=crop&q=80',
    description: 'PeakCapital is looking for an analytical mind to join our investments team. You will conduct financial modeling, analyze market trends, evaluate potential investments, and present findings to our senior executive team.',
    requirements: [
      '4+ years of experience in corporate finance, investment banking, or private equity.',
      'Advanced skills in Excel, financial modeling, and valuations.',
      'Strong communication skills with the ability to convey complex financial insights.',
      'Degree in Finance, Economics, or related fields (CFA is a plus).'
    ],
    skills: ['Financial Modeling', 'Excel', 'Corporate Finance', 'Valuations', 'Market Analysis'],
    location: 'Austin, TX',
    type: 'Full-time',
    salary: '$110,000 - $135,000',
    category: 'Finance & Accounting',
    experienceLevel: 'Senior Level',
    postedAt: '2026-06-24T08:00:00Z',
    isFeatured: false
  },
  {
    id: 'job-6',
    employerId: 'emp-5',
    title: 'Junior Content Marketer',
    company: 'GrowthSpurt Media',
    companyLogo: 'https://images.unsplash.com/photo-1618005198143-e5283b519a7f?w=150&auto=format&fit=crop&q=80',
    description: 'We are seeking a creative and ambitious Junior Content Marketer to grow our organic footprint. You will write blogs, manage social channels, craft newsletters, and monitor SEO performance under the guidance of our Marketing Director.',
    requirements: [
      '1+ years of experience in content writing, blogging, or social media marketing.',
      'Excellent written and verbal communication skills in English.',
      'Basic understanding of SEO concepts and keyword research tools.',
      'Passion for storytelling and community building.'
    ],
    skills: ['Content Writing', 'SEO', 'Social Media', 'Copywriting', 'Email Marketing'],
    location: 'Chicago, IL',
    type: 'Part-time',
    salary: '$25 - $35 / hour',
    category: 'Marketing',
    experienceLevel: 'Entry Level',
    postedAt: '2026-06-27T16:45:00Z',
    isFeatured: false
  }
];

export const POPULAR_SKILLS = [
  'React', 'TypeScript', 'Tailwind CSS', 'Python', 'PyTorch', 'Gemini API',
  'Figma', 'UI/UX Design', 'AWS', 'Kubernetes', 'Docker', 'SEO',
  'Financial Modeling', 'Next.js', 'Excel', 'CI/CD'
];

export const POPULAR_LOCATIONS = [
  'Remote', 'New York, NY', 'San Francisco, CA', 'Austin, TX', 'Boston, MA', 'Chicago, IL'
];
