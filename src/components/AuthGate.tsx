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
    <div className="min-h-screen bg-[#f7f7f8] text-zinc-900 flex flex-col justify-center items-center p-4 font-sans selection:bg-zinc-900 selection:text-white">
      {/* Main Container */}
      <div className="w-full max-w-md bg-white border border-zinc-200 rounded-2xl p-6 sm:p-8 shadow-sm relative z-10 space-y-6">
        
        {/* Brand Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center space-x-2 bg-teal-50 border border-zinc-200 px-3.5 py-1 rounded-full text-xs font-semibold text-teal-800">
            <LockKeyhole className="w-3.5 h-3.5 text-teal-700" />
            <span>Campus Private Network</span>
          </div>

          <div className="flex items-center justify-center space-x-3">
            <div className="w-12 h-12 bg-zinc-900 rounded-2xl flex items-center justify-center shadow-lg ">
              <ShoppingBag className="w-6 h-6 text-white" />
            </div>
            <div className="text-left">
              <h1 className="text-2xl font-black tracking-tight text-zinc-900">
                CampusMart <span className="text-teal-700">AI</span>
              </h1>
              <p className="text-[11px] text-zinc-500 font-medium">Verified College Marketplace</p>
            </div>
          </div>

          <p className="text-xs text-zinc-600 leading-relaxed pt-1">
            Sign in or create your student account to access peer-to-peer buying, renting, notes, lost & found, and roommate finder.
          </p>
        </div>

        {/* Auth Mode Toggle Tabs */}
        <div className="flex bg-zinc-50 p-1.5 rounded-2xl border border-zinc-200">
          <button
            type="button"
            onClick={() => {
              setMode('signup');
              setStep('form');
            }}
            className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
              mode === 'signup'
                ? 'bg-zinc-900 text-white shadow-md '
                : 'text-zinc-500 hover:text-zinc-950'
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
                ? 'bg-zinc-900 text-white shadow-md '
                : 'text-zinc-500 hover:text-zinc-950'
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
              <label className="text-[11px] font-bold text-zinc-500 uppercase tracking-wider">Account Role</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setRole('student')}
                  className={`p-2.5 rounded-xl border font-semibold flex items-center justify-center space-x-2 transition ${
                    role === 'student'
                      ? 'bg-zinc-100 border-zinc-900 text-teal-800'
                      : 'bg-zinc-100 border-zinc-200 text-zinc-500 hover:bg-zinc-200/70'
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
                      ? 'bg-amber-50 border-amber-500 text-amber-800'
                      : 'bg-zinc-100 border-zinc-200 text-zinc-500 hover:bg-zinc-200/70'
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
                <label className="text-[11px] font-bold text-zinc-500 uppercase tracking-wider">Full Name</label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Aarav Sharma"
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-xl py-2.5 px-3.5 text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-zinc-900 transition"
                  />
                </div>
              </div>
            )}

            {/* Email Field */}
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-zinc-500 uppercase tracking-wider">
                {role === 'student' ? 'College Email Address' : 'Official Admin Email'}
              </label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={role === 'student' ? 'student.name@campus.edu' : 'admin@campus.edu'}
                  className="w-full bg-zinc-50 border border-zinc-200 rounded-xl py-2.5 px-3.5 text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-zinc-900 transition"
                />
              </div>
            </div>

            {/* Department & Semester (for Signup) */}
            {mode === 'signup' && role === 'student' && (
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-zinc-500 uppercase tracking-wider">Department</label>
                  <input
                    type="text"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    placeholder="e.g. CSE / ECE / Mech"
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-xl py-2.5 px-3 text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-zinc-900 transition"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-zinc-500 uppercase tracking-wider">Semester</label>
                  <input
                    type="text"
                    value={semester}
                    onChange={(e) => setSemester(e.target.value)}
                    placeholder="e.g. 6th Semester"
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-xl py-2.5 px-3 text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-zinc-900 transition"
                  />
                </div>
              </div>
            )}

            {/* Password */}
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-zinc-500 uppercase tracking-wider">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-zinc-50 border border-zinc-200 rounded-xl py-2.5 px-3.5 text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-zinc-900 transition"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-zinc-900 hover:bg-zinc-800 text-white font-bold py-3 rounded-xl transition shadow-lg  flex items-center justify-center space-x-2 mt-2"
            >
              <span>{mode === 'signup' ? 'Verify & Create Account' : 'Sign In to CampusMart'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        ) : (
          /* Step 2: Verification Code OTP */
          <form onSubmit={handleVerifyOtp} className="space-y-4 text-xs animate-in fade-in duration-200">
            <div className="bg-teal-50 border border-zinc-200 p-3.5 rounded-2xl space-y-1 text-center">
              <Sparkles className="w-5 h-5 text-teal-700 mx-auto" />
              <p className="font-bold text-zinc-900">Verification Code Sent!</p>
              <p className="text-[11px] text-zinc-600">
                We sent a 6-digit campus passcode to <span className="font-bold text-teal-800">{email}</span>.
              </p>
            </div>

            <div className="space-y-1 text-center">
              <label className="text-[11px] font-bold text-zinc-500 uppercase tracking-wider">Enter Passcode</label>
              <input
                type="text"
                required
                maxLength={6}
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="123456"
                className="w-full bg-zinc-50 border border-zinc-300 rounded-xl py-3 text-center text-lg font-mono tracking-widest text-teal-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <p className="text-[10px] text-zinc-400">Enter any 6 digits for demonstration</p>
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
              className="w-full text-center text-xs text-zinc-500 hover:text-zinc-950 pt-1"
            >
              ← Back to form
            </button>
          </form>
        )}

        {/* Quick Demo Login Shortcut */}
        <div className="pt-4 border-t border-zinc-200 space-y-2">
          <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 text-center">
            ⚡ Quick 1-Click Demo Login
          </p>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleQuickLogin('student')}
              className="px-3 py-2 bg-teal-50 hover:bg-teal-50 border border-zinc-200 rounded-xl text-[11px] font-semibold text-teal-800 flex items-center justify-center space-x-1.5 transition"
            >
              <GraduationCap className="w-3.5 h-3.5 text-teal-700" />
              <span>Demo Student</span>
            </button>
            <button
              type="button"
              onClick={() => handleQuickLogin('admin')}
              className="px-3 py-2 bg-amber-50 hover:bg-amber-50 border border-amber-200 rounded-xl text-[11px] font-semibold text-amber-800 flex items-center justify-center space-x-1.5 transition"
            >
              <ShieldAlert className="w-3.5 h-3.5 text-amber-700" />
              <span>Demo Admin</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
