import React, { useState } from 'react';
import {
  GraduationCap,
  ShieldCheck,
  Mail,
  Lock,
  UserCheck,
  Building,
  Sparkles,
  ArrowRight,
  ShoppingBag,
  CheckCircle2,
  LockKeyhole,
  Users,
  ShieldAlert,
} from 'lucide-react';
import { User, UserRole } from '../types';

interface AuthGateProps {
  onLoginSuccess: (user: User) => void;
}

export const AuthGate: React.FC<AuthGateProps> = ({ onLoginSuccess }) => {
  const [mode, setMode] = useState<'login' | 'signup'>('signup');
  const [role, setRole] = useState<UserRole>('student');
  
  // Form fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [collegeName, setCollegeName] = useState('National Institute of Technology Campus');
  const [department, setDepartment] = useState('Computer Science & Engineering');
  const [semester, setSemester] = useState('6th Semester');
  const [password, setPassword] = useState('');
  const [step, setStep] = useState<'form' | 'otp'>('form');
  const [otp, setOtp] = useState('');

  // Handle Form Submit
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      alert('Please enter a valid college or student email address (e.g., student@campus.edu or .ac.in)');
      return;
    }

    if (mode === 'signup' && !name.trim()) {
      alert('Please enter your full name');
      return;
    }

    // Move to OTP step for realistic college email verification
    setStep('otp');
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();

    // Bug Fix #6: Validate OTP before allowing login
    if (otp.trim().length < 6) {
      alert('Please enter the complete 6-digit verification code.');
      return;
    }

    const loggedUser: User = {
      id: `usr_${Date.now()}`,
      name: name.trim() || (email.split('@')[0].replace('.', ' ').toUpperCase()),
      email: email.trim(),
      college: collegeName || 'National Institute of Technology Campus',
      avatarUrl:
        role === 'admin'
          ? 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80'
          : 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      role,
      department: department || 'Computer Science & Engineering',
      semester: semester || '6th Semester',
      phone: '+91 98765 43210',
      isVerified: true,
      isCollegeEmailVerified: true,
      collegeName: collegeName || 'National Institute of Technology Campus',
      rating: 4.9,
      totalTransactions: 1,
      joinDate: 'Aug 2026',
      verifiedAt: new Date().toISOString(),
      listedCount: 1,
      wishlistIds: [],
    };

    onLoginSuccess(loggedUser);
  };

  // Quick Demo Logins for fast testing
  const handleQuickLogin = (demoRole: UserRole) => {
    const demoUser: User = demoRole === 'admin' ? {
      id: 'usr_admin_demo',
      name: 'Dr. Vikram Singh',
      email: 'admin.security@campus.edu',
      college: 'National Institute of Technology Campus',
      avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80',
      role: 'admin',
      department: 'Campus Security & Administration',
      semester: 'Faculty / Staff',
      phone: '+91 98000 11223',
      isVerified: true,
      isCollegeEmailVerified: true,
      collegeName: 'National Institute of Technology Campus',
      rating: 5.0,
      totalTransactions: 42,
      joinDate: 'Jan 2024',
      verifiedAt: new Date().toISOString(),
      listedCount: 5,
      wishlistIds: [],
    } : {
      id: 'usr_student_demo',
      name: 'Aarav Sharma',
      email: 'aarav.sharma@campus.edu',
      college: 'National Institute of Technology Campus',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      role: 'student',
      department: 'Computer Science & Engineering',
      semester: '6th Semester',
      phone: '+91 98765 43210',
      isVerified: true,
      isCollegeEmailVerified: true,
      collegeName: 'National Institute of Technology Campus',
      rating: 4.9,
      totalTransactions: 12,
      joinDate: 'Aug 2024',
      verifiedAt: new Date().toISOString(),
      listedCount: 3,
      wishlistIds: ['prod_01'],
    };

    onLoginSuccess(demoUser);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-center items-center p-4 relative overflow-hidden font-sans selection:bg-indigo-500 selection:text-white">
      {/* Dynamic Background Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/15 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute top-10 left-10 w-80 h-80 bg-cyan-600/10 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Main Container */}
      <div className="w-full max-w-md bg-slate-900/90 backdrop-blur-xl border border-indigo-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl relative z-10 space-y-6">
        
        {/* Brand Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center space-x-2 bg-indigo-500/10 border border-indigo-500/30 px-3.5 py-1 rounded-full text-xs font-semibold text-indigo-300">
            <LockKeyhole className="w-3.5 h-3.5 text-cyan-400" />
            <span>Campus Private Network</span>
          </div>

          <div className="flex items-center justify-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-tr from-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/30">
              <ShoppingBag className="w-6 h-6 text-white" />
            </div>
            <div className="text-left">
              <h1 className="text-2xl font-black tracking-tight text-white">
                CampusMart <span className="text-indigo-400">AI</span>
              </h1>
              <p className="text-[11px] text-slate-400 font-medium">Verified College Marketplace</p>
            </div>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed pt-1">
            Sign in or create your student account to access peer-to-peer buying, renting, notes, lost & found, and roommate finder.
          </p>
        </div>

        {/* Auth Mode Toggle Tabs */}
        <div className="flex bg-slate-950 p-1.5 rounded-2xl border border-slate-800">
          <button
            type="button"
            onClick={() => {
              setMode('signup');
              setStep('form');
            }}
            className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
              mode === 'signup'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Create Account
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setStep('form');
            }}
            className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
              mode === 'login'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Sign In
          </button>
        </div>

        {/* Step 1: Form Inputs */}
        {step === 'form' ? (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            {/* Account Role Selector */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Account Role</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setRole('student')}
                  className={`p-2.5 rounded-xl border font-semibold flex items-center justify-center space-x-2 transition ${
                    role === 'student'
                      ? 'bg-indigo-600/20 border-indigo-500 text-indigo-300'
                      : 'bg-slate-800/60 border-slate-700 text-slate-400 hover:bg-slate-800'
                  }`}
                >
                  <GraduationCap className="w-4 h-4" />
                  <span>Student</span>
                </button>
                <button
                  type="button"
                  onClick={() => setRole('admin')}
                  className={`p-2.5 rounded-xl border font-semibold flex items-center justify-center space-x-2 transition ${
                    role === 'admin'
                      ? 'bg-amber-500/20 border-amber-500 text-amber-300'
                      : 'bg-slate-800/60 border-slate-700 text-slate-400 hover:bg-slate-800'
                  }`}
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Campus Admin</span>
                </button>
              </div>
            </div>

            {/* Name Field (for Signup) */}
            {mode === 'signup' && (
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Full Name</label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Aarav Sharma"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-3.5 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition"
                  />
                </div>
              </div>
            )}

            {/* Email Field */}
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                {role === 'student' ? 'College Email Address' : 'Official Admin Email'}
              </label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={role === 'student' ? 'student.name@campus.edu' : 'admin@campus.edu'}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-3.5 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition"
                />
              </div>
            </div>

            {/* Department & Semester (for Signup) */}
            {mode === 'signup' && role === 'student' && (
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Department</label>
                  <input
                    type="text"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    placeholder="e.g. CSE / ECE / Mech"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-3 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Semester</label>
                  <input
                    type="text"
                    value={semester}
                    onChange={(e) => setSemester(e.target.value)}
                    placeholder="e.g. 6th Semester"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-3 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition"
                  />
                </div>
              </div>
            )}

            {/* Password */}
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-3.5 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold py-3 rounded-xl transition shadow-lg shadow-indigo-600/30 flex items-center justify-center space-x-2 mt-2"
            >
              <span>{mode === 'signup' ? 'Verify & Create Account' : 'Sign In to CampusMart'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        ) : (
          /* Step 2: Verification Code OTP */
          <form onSubmit={handleVerifyOtp} className="space-y-4 text-xs animate-in fade-in duration-200">
            <div className="bg-indigo-950/40 border border-indigo-500/30 p-3.5 rounded-2xl space-y-1 text-center">
              <Sparkles className="w-5 h-5 text-cyan-400 mx-auto" />
              <p className="font-bold text-white">Verification Code Sent!</p>
              <p className="text-[11px] text-slate-300">
                We sent a 6-digit campus passcode to <span className="font-bold text-indigo-300">{email}</span>.
              </p>
            </div>

            <div className="space-y-1 text-center">
              <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Enter Passcode</label>
              <input
                type="text"
                required
                maxLength={6}
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="123456"
                className="w-full bg-slate-950 border border-indigo-500/50 rounded-xl py-3 text-center text-lg font-mono tracking-widest text-cyan-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <p className="text-[10px] text-slate-500">Enter any 6 digits for demonstration</p>
            </div>

            <button
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 rounded-xl transition shadow-lg shadow-emerald-600/30 flex items-center justify-center space-x-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Confirm & Launch CampusMart</span>
            </button>

            <button
              type="button"
              onClick={() => setStep('form')}
              className="w-full text-center text-xs text-slate-400 hover:text-white pt-1"
            >
              ← Back to form
            </button>
          </form>
        )}

        {/* Quick Demo Login Shortcut */}
        <div className="pt-4 border-t border-slate-800/80 space-y-2">
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 text-center">
            ⚡ Quick 1-Click Demo Login
          </p>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleQuickLogin('student')}
              className="px-3 py-2 bg-indigo-950/60 hover:bg-indigo-900/60 border border-indigo-500/30 rounded-xl text-[11px] font-semibold text-indigo-300 flex items-center justify-center space-x-1.5 transition"
            >
              <GraduationCap className="w-3.5 h-3.5 text-indigo-400" />
              <span>Demo Student</span>
            </button>
            <button
              type="button"
              onClick={() => handleQuickLogin('admin')}
              className="px-3 py-2 bg-amber-950/60 hover:bg-amber-900/60 border border-amber-500/30 rounded-xl text-[11px] font-semibold text-amber-300 flex items-center justify-center space-x-1.5 transition"
            >
              <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />
              <span>Demo Admin</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
