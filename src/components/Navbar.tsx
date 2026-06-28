import React from 'react';
import { User, UserRole } from '../types';
import { Briefcase, LogIn, LogOut, User as UserIcon, Building2, Search, Settings } from 'lucide-react';

interface NavbarProps {
  currentUser: User | null;
  onLoginClick: (role: UserRole) => void;
  onLogoutClick: () => void;
  activeView: 'search' | 'candidate' | 'employer';
  onViewChange: (view: 'search' | 'candidate' | 'employer') => void;
}

export default function Navbar({
  currentUser,
  onLoginClick,
  onLogoutClick,
  activeView,
  onViewChange
}: NavbarProps) {
  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-neutral-200 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo Brand Accent */}
          <div 
            onClick={() => onViewChange('search')} 
            className="flex items-center gap-2 cursor-pointer select-none group"
          >
            <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-md shadow-indigo-200 group-hover:scale-105 transition-transform">
              <Briefcase size={20} className="stroke-[2.5]" />
            </div>
            <div>
              <h1 className="text-base font-black text-neutral-900 tracking-tight leading-none">
                TalentSphere
              </h1>
              <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider">
                Job Consultancy
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-1">
            <button
              onClick={() => onViewChange('search')}
              className={`px-4 py-2 rounded-xl text-xs font-bold tracking-wide uppercase transition-all cursor-pointer ${
                activeView === 'search'
                  ? 'bg-indigo-50 text-indigo-700 font-bold'
                  : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-50'
              }`}
            >
              Search Jobs
            </button>

            {currentUser?.role === 'candidate' && (
              <button
                onClick={() => onViewChange('candidate')}
                className={`px-4 py-2 rounded-xl text-xs font-bold tracking-wide uppercase transition-all cursor-pointer ${
                  activeView === 'candidate'
                    ? 'bg-indigo-50 text-indigo-700 font-bold'
                    : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-50'
                }`}
              >
                Candidate Portal
              </button>
            )}

            {currentUser?.role === 'employer' && (
              <button
                onClick={() => onViewChange('employer')}
                className={`px-4 py-2 rounded-xl text-xs font-bold tracking-wide uppercase transition-all cursor-pointer ${
                  activeView === 'employer'
                    ? 'bg-indigo-50 text-indigo-700 font-bold'
                    : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-50'
                }`}
              >
                Employer Studio
              </button>
            )}
          </nav>

          {/* Action Area / Profile */}
          <div className="flex items-center gap-3">
            {currentUser ? (
              <div className="flex items-center gap-4">
                {/* Small Mobile Nav Trigger Indicator */}
                <div className="flex md:hidden gap-1">
                  <button 
                    onClick={() => onViewChange('search')} 
                    className={`p-2 rounded-lg text-neutral-600 hover:bg-neutral-50 ${activeView === 'search' ? 'text-indigo-600 bg-neutral-50' : ''}`}
                  >
                    <Search size={18} />
                  </button>
                  {currentUser.role === 'candidate' && (
                    <button 
                      onClick={() => onViewChange('candidate')} 
                      className={`p-2 rounded-lg text-neutral-600 hover:bg-neutral-50 ${activeView === 'candidate' ? 'text-indigo-600 bg-neutral-50' : ''}`}
                    >
                      <UserIcon size={18} />
                    </button>
                  )}
                  {currentUser.role === 'employer' && (
                    <button 
                      onClick={() => onViewChange('employer')} 
                      className={`p-2 rounded-lg text-neutral-600 hover:bg-neutral-50 ${activeView === 'employer' ? 'text-indigo-600 bg-neutral-50' : ''}`}
                    >
                      <Building2 size={18} />
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-3 border-l border-neutral-200 pl-4">
                  <div className="hidden sm:block text-right">
                    <p className="text-xs font-bold text-neutral-800">{currentUser.name}</p>
                    <p className="text-[9px] font-bold text-indigo-600 uppercase tracking-wider">
                      {currentUser.role === 'candidate' ? 'Candidate' : currentUser.companyName || 'Employer'}
                    </p>
                  </div>
                  <div className="w-9 h-9 rounded-xl bg-neutral-100 flex items-center justify-center font-bold text-sm text-indigo-600 border border-neutral-200">
                    {currentUser.name.charAt(0)}
                  </div>
                  <button
                    onClick={onLogoutClick}
                    className="p-2 text-neutral-400 hover:text-red-500 hover:bg-neutral-50 rounded-xl transition-all cursor-pointer"
                    title="Sign Out"
                  >
                    <LogOut size={16} />
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => onLoginClick('candidate')}
                  className="px-3.5 py-1.5 text-xs font-semibold text-neutral-700 hover:text-indigo-600 hover:bg-neutral-50 rounded-xl transition-all cursor-pointer flex items-center gap-1.5"
                >
                  Candidate Login
                </button>
                <button
                  onClick={() => onLoginClick('employer')}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl transition-all shadow-sm hover:shadow cursor-pointer flex items-center gap-1.5"
                >
                  <Building2 size={13} />
                  Employer Login
                </button>
              </div>
            )}
          </div>

        </div>
      </div>
    </header>
  );
}
