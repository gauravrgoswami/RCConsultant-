import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, Mail, Lock, User as UserIcon, Briefcase, Building2, Globe } from 'lucide-react';
import { User, UserRole } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (user: User) => void;
  initialRole: UserRole;
}

export default function AuthModal({ isOpen, onClose, onLoginSuccess, initialRole }: AuthModalProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [role, setRole] = useState<UserRole>(initialRole);
  
  // Form fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  
  // Employer fields
  const [companyName, setCompanyName] = useState('');
  const [companyWebsite, setCompanyWebsite] = useState('');
  
  // Candidate fields
  const [title, setTitle] = useState('');
  const [skills, setSkills] = useState('');
  const [location, setLocation] = useState('');

  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please fill in all required fields');
      return;
    }

    if (!isLogin && !name) {
      setError('Name is required for sign up');
      return;
    }

    if (!isLogin && role === 'employer' && !companyName) {
      setError('Company name is required for employers');
      return;
    }

    const storedUsers: any[] = JSON.parse(localStorage.getItem('jcp_users') || '[]');

    if (isLogin) {
      // Handle Login
      const foundUser = storedUsers.find(
        (u: any) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
      );

      if (foundUser) {
        // Log in user (omit password in active user object)
        const { password: _, ...loggedUser } = foundUser as any;
        onLoginSuccess(loggedUser as User);
        onClose();
      } else {
        setError('Invalid email or password');
      }
    } else {
      // Handle Sign Up
      const emailExists = storedUsers.some((u) => u.email.toLowerCase() === email.toLowerCase());
      if (emailExists) {
        setError('An account with this email already exists');
        return;
      }

      const newUser: any = {
        id: `${role}-${Date.now()}`,
        email,
        password, // stored securely in simulated local storage
        name,
        role,
        ...(role === 'candidate' ? {
          title: title || 'Job Seeker',
          skills: skills ? skills.split(',').map(s => s.trim()).filter(Boolean) : [],
          location: location || 'Remote',
          bio: 'Welcome to my profile!',
          resumeUrl: '',
          resumeName: ''
        } : {
          companyName,
          companyWebsite: companyWebsite || ''
        })
      };

      storedUsers.push(newUser);
      localStorage.setItem('jcp_users', JSON.stringify(storedUsers));

      const { password: _, ...loggedUser } = newUser;
      onLoginSuccess(loggedUser as User);
      onClose();
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          id="auth-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-neutral-900/60 backdrop-blur-sm"
        />

        {/* Modal Content */}
        <motion.div
          id="auth-modal-card"
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-lg bg-white rounded-2xl shadow-xl overflow-hidden z-10 border border-neutral-100"
        >
          {/* Header Graphic Accent */}
          <div className="h-2 bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600" />

          {/* Close Button */}
          <button
            id="auth-close-btn"
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-neutral-400 hover:text-neutral-600 rounded-lg hover:bg-neutral-50 transition-colors"
          >
            <X size={18} />
          </button>

          <div className="p-8">
            <div className="text-center mb-6">
              <h2 id="auth-title" className="text-2xl font-bold text-neutral-900 tracking-tight">
                {isLogin ? 'Welcome Back' : 'Create an Account'}
              </h2>
              <p className="text-sm text-neutral-500 mt-1">
                {isLogin
                  ? 'Access your personalized job search or talent pipeline'
                  : 'Join our talent network and start matching with opportunities'}
              </p>
            </div>

            {/* Role Switcher (Sign Up only) */}
            {!isLogin && (
              <div id="auth-role-tabs" className="grid grid-cols-2 gap-2 bg-neutral-100 p-1.5 rounded-xl mb-6">
                <button
                  type="button"
                  id="role-tab-candidate"
                  onClick={() => setRole('candidate')}
                  className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-sm font-semibold transition-all ${
                    role === 'candidate'
                      ? 'bg-white text-indigo-600 shadow-sm'
                      : 'text-neutral-600 hover:text-neutral-900'
                  }`}
                >
                  <Briefcase size={16} />
                  Candidate
                </button>
                <button
                  type="button"
                  id="role-tab-employer"
                  onClick={() => setRole('employer')}
                  className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-sm font-semibold transition-all ${
                    role === 'employer'
                      ? 'bg-white text-indigo-600 shadow-sm'
                      : 'text-neutral-600 hover:text-neutral-900'
                  }`}
                >
                  <Building2 size={16} />
                  Employer
                </button>
              </div>
            )}

            {error && (
              <div id="auth-error-banner" className="mb-4 p-3 bg-red-50 text-red-600 text-xs rounded-lg font-medium border border-red-100">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Full Name (Sign Up only) */}
              {!isLogin && (
                <div>
                  <label className="block text-xs font-semibold text-neutral-600 uppercase tracking-wider mb-1">
                    Full Name
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-neutral-400">
                      <UserIcon size={16} />
                    </span>
                    <input
                      type="text"
                      required
                      placeholder="Jane Doe"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 bg-neutral-50 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-colors"
                    />
                  </div>
                </div>
              )}

              {/* Email Address */}
              <div>
                <label className="block text-xs font-semibold text-neutral-600 uppercase tracking-wider mb-1">
                  Email Address
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-neutral-400">
                    <Mail size={16} />
                  </span>
                  <input
                    type="email"
                    required
                    placeholder="email@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-neutral-50 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-colors"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-xs font-semibold text-neutral-600 uppercase tracking-wider mb-1">
                  Password
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-neutral-400">
                    <Lock size={16} />
                  </span>
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-neutral-50 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-colors"
                  />
                </div>
              </div>

              {/* Candidate-specific fields */}
              {!isLogin && role === 'candidate' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div>
                    <label className="block text-xs font-semibold text-neutral-600 uppercase tracking-wider mb-1">
                      Professional Title
                    </label>
                    <input
                      type="text"
                      placeholder="React Developer"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="w-full px-3 py-2 bg-neutral-50 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-neutral-600 uppercase tracking-wider mb-1">
                      Location
                    </label>
                    <input
                      type="text"
                      placeholder="Chicago, IL or Remote"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="w-full px-3 py-2 bg-neutral-50 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-colors"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-neutral-600 uppercase tracking-wider mb-1">
                      Skills (Comma separated)
                    </label>
                    <input
                      type="text"
                      placeholder="React, TypeScript, Figma"
                      value={skills}
                      onChange={(e) => setSkills(e.target.value)}
                      className="w-full px-3 py-2 bg-neutral-50 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-colors"
                    />
                  </div>
                </div>
              )}

              {/* Employer-specific fields */}
              {!isLogin && role === 'employer' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div>
                    <label className="block text-xs font-semibold text-neutral-600 uppercase tracking-wider mb-1">
                      Company Name
                    </label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-neutral-400">
                        <Building2 size={16} />
                      </span>
                      <input
                        type="text"
                        required
                        placeholder="Google DeepMind"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 bg-neutral-50 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-colors"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-neutral-600 uppercase tracking-wider mb-1">
                      Company Website
                    </label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-neutral-400">
                        <Globe size={16} />
                      </span>
                      <input
                        type="text"
                        placeholder="https://example.com"
                        value={companyWebsite}
                        onChange={(e) => setCompanyWebsite(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 bg-neutral-50 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-colors"
                      />
                    </div>
                  </div>
                </div>
              )}

              <button
                type="submit"
                id="auth-submit-btn"
                className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold text-sm transition-colors shadow-sm mt-2 cursor-pointer flex justify-center items-center gap-2"
              >
                {isLogin ? 'Log In' : 'Sign Up'}
              </button>
            </form>

            <div className="mt-6 text-center text-sm text-neutral-500">
              {isLogin ? "Don't have an account yet?" : 'Already have an account?'}
              <button
                type="button"
                id="auth-toggle-btn"
                onClick={() => setIsLogin(!isLogin)}
                className="text-indigo-600 hover:text-indigo-700 font-semibold ml-1 cursor-pointer"
              >
                {isLogin ? 'Sign Up' : 'Log In'}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
