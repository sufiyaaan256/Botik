import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Mail,
  Lock,
  User,
  Phone,
  MessageSquare,
  CheckCircle2,
  AlertCircle,
  Eye,
  EyeOff
} from 'lucide-react';

const LoginPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  // Mode state: 'login' or 'request' or 'success'
  const [mode, setMode] = useState('login');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Request access form state
  const [reqName, setReqName] = useState('');
  const [reqPhone, setReqPhone] = useState('');
  const [reqInstagram, setReqInstagram] = useState('');
  const [reqMessage, setReqMessage] = useState('');

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please enter both email and password.');
      return;
    }
    setError('');
    // Mock login redirect to the admin dashboard!
    navigate('/dashboard');
  };

  const handleRequestSubmit = async (e) => {
    e.preventDefault();
    if (!reqName || !reqPhone || !reqInstagram) {
      setError('Please fill in Name, Phone Number, and Instagram handle.');
      return;
    }
    setError('');
    setIsSubmitting(true);

    try {
      const response = await fetch('https://formsubmit.co/ajax/sufiyansalam2006@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          'Boutique Owner Name': reqName,
          'WhatsApp Phone Number': reqPhone,
          'Instagram Handle': reqInstagram,
          'Message / Store Notes': reqMessage || 'No message provided',
          '_subject': `🆕 Botik Access Request from ${reqName}`,
          '_honey': '', // Honey Pot field to block bots
        })
      });

      const data = await response.json();
      if (response.ok || data.success === 'true') {
        setMode('success');
      } else {
        setError('Submission failed. Please try again or email us directly.');
      }
    } catch (err) {
      setError('Connection error. Please check your internet and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#dcf6fa] via-[#f2fdfd] to-[#dcf6fa] flex items-center justify-center p-4 relative overflow-hidden font-sans">
      {/* Decorative Orbs */}
      <div className="fixed top-[-20%] left-[-10%] w-[60%] h-[60%] bg-[#0cb4ce]/10 blur-[130px] rounded-full pointer-events-none"></div>
      <div className="fixed bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-[#00e5ff]/10 blur-[130px] rounded-full pointer-events-none"></div>

      {/* Back to Home Link */}
      <Link
        to="/"
        className="absolute top-6 left-6 flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-slate-800 transition-all bg-white/40 hover:bg-white/80 border border-white/50 px-4 py-2.5 rounded-full shadow-sm z-20"
      >
        <ArrowLeft size={14} className="text-[#00b4d8]" />
        <span>Back to Home</span>
      </Link>

      {/* Card container */}
      <div className="w-full max-w-[400px] bg-white border-[0.5px] border-slate-200/60 rounded-3xl shadow-[0_16px_50px_rgba(0,180,216,0.15)] overflow-hidden relative z-10 flex flex-col p-6 md:p-8">

        <div className="flex flex-col items-center mb-6">
          <Link to="/" className="flex flex-col items-center group active:scale-95 transition-transform">
            <img
              src="/ChatGPT Image May 17, 2026, 12_49_54 PM.png"
              alt="botik icon"
              className="w-16 h-16 object-contain drop-shadow-sm mb-1 group-hover:scale-105 transition-transform"
            />
            <span className="text-3xl font-extrabold text-[#00b4d8] tracking-wide font-heading">Botik</span>
          </Link>
          <p className="text-xs text-slate-400 font-semibold mt-1">
            {mode === 'login' ? 'Seller Control Panel' : mode === 'request' ? 'Request Boutique Access' : 'Request Received!'}
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3.5 rounded-xl bg-red-50 text-red-600 text-xs font-bold flex items-center gap-2 border border-red-100">
            <AlertCircle size={14} />
            <span>{error}</span>
          </div>
        )}

        {/* --- LOGIN MODE --- */}
        {mode === 'login' && (
          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@myboutique.com"
                  className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-slate-50 hover:bg-slate-100/50 focus:bg-white border border-slate-100 focus:border-[#00b4d8]/40 focus:ring-1 focus:ring-[#00b4d8]/10 text-slate-800 text-sm font-semibold transition-all outline-none"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                Password
              </label>
              <div className="relative">
                <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-11 pr-12 py-3.5 rounded-2xl bg-slate-50 hover:bg-slate-100/50 focus:bg-white border border-slate-100 focus:border-[#00b4d8]/40 focus:ring-1 focus:ring-[#00b4d8]/10 text-slate-800 text-sm font-semibold transition-all outline-none"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 focus:outline-none bg-transparent border-none p-0 cursor-pointer flex items-center justify-center active:scale-90 transition-transform"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-[#00b4d8] text-white font-bold text-sm hover:bg-[#0096b0] shadow-[0_8px_30px_rgba(0,180,216,0.18)] hover:shadow-[0_8px_30px_rgba(0,180,216,0.28)] active:scale-[0.98] transition-all flex items-center justify-center gap-2 mt-6 border-none"
            >
              <span>Login to Dashboard</span>
              <ArrowRight size={16} />
            </button>

            <div className="border-t border-slate-100 mt-6 pt-6 text-center">
              <span className="text-[12px] text-slate-400 font-semibold">
                Don't have an account?{' '}
                <button
                  type="button"
                  onClick={() => {
                    setError('');
                    setMode('request');
                  }}
                  className="text-[#00b4d8] hover:text-[#0096b0] font-bold bg-transparent border-none outline-none cursor-pointer"
                >
                  Request Access
                </button>
              </span>
            </div>
          </form>
        )}

        {/* --- REQUEST ACCESS MODE --- */}
        {mode === 'request' && (
          <form onSubmit={handleRequestSubmit} className="space-y-4">
            <p className="text-xs text-slate-500 font-semibold text-center mb-2 leading-relaxed">
              Fill in your details, and we'll reach out to set up your boutique account instantly!
            </p>

            <div>
              <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                Boutique Owner Name
              </label>
              <div className="relative">
                <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={reqName}
                  onChange={(e) => setReqName(e.target.value)}
                  placeholder="e.g. Sufiyan Salam"
                  className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-50 hover:bg-slate-100/50 focus:bg-white border border-slate-100 focus:border-[#00b4d8]/40 text-slate-800 text-xs font-semibold transition-all outline-none"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                WhatsApp Phone Number
              </label>
              <div className="relative">
                <Phone size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="tel"
                  value={reqPhone}
                  onChange={(e) => setReqPhone(e.target.value)}
                  placeholder="e.g. +91 85472 61758"
                  className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-50 hover:bg-slate-100/50 focus:bg-white border border-slate-100 focus:border-[#00b4d8]/40 text-slate-800 text-xs font-semibold transition-all outline-none"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                Instagram Handle
              </label>
              <div className="relative">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                <input
                  type="text"
                  value={reqInstagram}
                  onChange={(e) => setReqInstagram(e.target.value)}
                  placeholder="e.g. @sufiyan_salaam"
                  className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-50 hover:bg-slate-100/50 focus:bg-white border border-slate-100 focus:border-[#00b4d8]/40 text-slate-800 text-xs font-semibold transition-all outline-none"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                Message / Store Notes
              </label>
              <div className="relative">
                <MessageSquare size={16} className="absolute left-4 top-3 text-slate-400" />
                <textarea
                  value={reqMessage}
                  onChange={(e) => setReqMessage(e.target.value)}
                  placeholder="Describe your boutique or ask any questions..."
                  className="w-full pl-11 pr-4 py-2.5 rounded-xl bg-slate-50 hover:bg-slate-100/50 focus:bg-white border border-slate-100 focus:border-[#00b4d8]/40 text-slate-800 text-xs font-semibold transition-all outline-none min-h-[70px] resize-y"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full py-3.5 rounded-xl bg-[#00b4d8] text-white font-bold text-xs hover:bg-[#0096b0] shadow-sm active:scale-[0.98] transition-all flex items-center justify-center gap-2 mt-4 border-none ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''
                }`}
            >
              <span>{isSubmitting ? 'Submitting Request...' : 'Submit Access Request'}</span>
              {!isSubmitting && <ArrowRight size={14} />}
            </button>

            <div className="text-center pt-2">
              <button
                type="button"
                onClick={() => {
                  setError('');
                  setMode('login');
                }}
                className="text-xs font-bold text-slate-400 hover:text-slate-600 bg-transparent border-none outline-none cursor-pointer"
              >
                Go Back to Login
              </button>
            </div>
          </form>
        )}

        {/* --- SUCCESS MODE --- */}
        {mode === 'success' && (
          <div className="text-center py-6 space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center mx-auto shadow-sm">
              <CheckCircle2 size={36} />
            </div>
            <h3 className="text-lg font-bold text-slate-800">
              Request Submitted!
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed font-semibold">
              Thank you! Sufiyan will review your boutique details and contact you directly on <span className="text-[#00b4d8]">WhatsApp</span> or <span className="text-pink-500">Instagram</span> within a few hours to activate your account. 💖
            </p>
            <button
              onClick={() => setMode('login')}
              className="px-6 py-2.5 rounded-full border border-slate-200 text-slate-600 hover:text-slate-800 bg-slate-50 hover:bg-slate-100/80 text-xs font-bold active:scale-95 transition-all outline-none mt-2"
            >
              Back to Login
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default LoginPage;
