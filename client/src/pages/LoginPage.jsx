import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import { useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft, ArrowRight, Mail, Lock, User, Phone,
  MessageSquare, CheckCircle2, AlertCircle, Eye, EyeOff, Loader2
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [mode, setMode] = useState('login');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [reqName, setReqName] = useState('');
  const [reqPhone, setReqPhone] = useState('');
  const [reqEmail, setReqEmail] = useState('');
  const [reqInstagram, setReqInstagram] = useState('');
  const [reqMessage, setReqMessage] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});

  const isValidIndianPhone = (val) => {
    const digits = val.replace(/[\s\-().+]/g, '');
    if (/^(91|\+91)/.test(digits)) return /^(91|\+?91)[6-9]\d{9}$/.test(val.replace(/[\s\-()]/g, ''));
    return /^[6-9]\d{9}$/.test(digits);
  };
  const isValidEmail = (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    try {
      await login(email, password);
      navigate('/dashboard');
    } catch {
      setError('Invalid email or password');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRequestSubmit = async (e) => {
    e.preventDefault();
    const errs = {};
    if (!reqName.trim()) errs.name = 'Name is required.';
    if (!reqPhone.trim()) errs.phone = 'Phone number is required.';
    else if (!isValidIndianPhone(reqPhone)) errs.phone = 'Enter a valid Indian number.';
    if (!reqEmail.trim()) errs.email = 'Email is required.';
    else if (!isValidEmail(reqEmail)) errs.email = 'Enter a valid email address.';
    if (!reqInstagram.trim()) errs.instagram = 'Instagram handle is required.';
    if (Object.keys(errs).length > 0) { setFieldErrors(errs); return; }
    setFieldErrors({});
    setIsSubmitting(true);
    try {
      await emailjs.send('service_0lkjf4c', 'template_n8289bl',
        { name: reqName, message: `WhatsApp: ${reqPhone}\nEmail: ${reqEmail}\nInstagram: ${reqInstagram}\n\nMessage: ${reqMessage || 'No message'}` },
        'o0SZqcR0kVbEHE0AT'
      );
      setMode('success');
    } catch {
      setError('Failed to send. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#dcf6fa] via-[#f2fdfd] to-[#dcf6fa] flex items-center justify-center p-4 relative overflow-hidden font-sans">
      <div className="fixed top-[-20%] left-[-10%] w-[60%] h-[60%] bg-[#0cb4ce]/10 blur-[130px] rounded-full pointer-events-none" />
      <div className="fixed bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-[#00e5ff]/10 blur-[130px] rounded-full pointer-events-none" />

      <Link to="/" className="absolute top-6 left-6 flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-slate-800 transition-all bg-white/40 hover:bg-white/80 border border-white/50 px-4 py-2.5 rounded-full shadow-sm z-20">
        <ArrowLeft size={14} className="text-[#00b4d8]" /><span>Back to Home</span>
      </Link>

      <div className="w-full max-w-[400px] bg-white border-[0.5px] border-slate-200/60 rounded-3xl shadow-[0_16px_50px_rgba(0,180,216,0.15)] relative z-10 flex flex-col p-6 md:p-8">
        <div className="flex flex-col items-center mb-6">
          <Link to="/" className="flex flex-col items-center group active:scale-95 transition-transform">
            <img src="/ChatGPT Image May 17, 2026, 12_49_54 PM.png" alt="botik icon" className="w-16 h-16 object-contain drop-shadow-sm mb-1 group-hover:scale-105 transition-transform" />
            <span className="text-3xl font-extrabold text-[#00b4d8] tracking-wide">Botik</span>
          </Link>
          <p className="text-xs text-slate-400 font-semibold mt-1">
            {mode === 'login' ? 'Seller Control Panel' : mode === 'request' ? 'Request Boutique Access' : 'Request Received!'}
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3.5 rounded-xl bg-red-50 text-red-600 text-xs font-bold flex items-center gap-2 border border-red-100">
            <AlertCircle size={14} /><span>{error}</span>
          </div>
        )}

        {mode === 'login' && (
          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">Email Address</label>
              <div className="relative">
                <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="name@myboutique.com" required
                  className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-slate-50 hover:bg-slate-100/50 focus:bg-white border border-slate-100 focus:border-[#00b4d8]/40 text-slate-800 text-sm font-semibold transition-all outline-none" />
              </div>
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">Password</label>
              <div className="relative">
                <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input type={showPassword ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" required
                  className="w-full pl-11 pr-12 py-3.5 rounded-2xl bg-slate-50 hover:bg-slate-100/50 focus:bg-white border border-slate-100 focus:border-[#00b4d8]/40 text-slate-800 text-sm font-semibold transition-all outline-none" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
            <button type="submit" disabled={isLoading}
              className={`w-full py-4 rounded-2xl bg-[#00b4d8] text-white font-bold text-sm shadow-[0_8px_30px_rgba(0,180,216,0.18)] active:scale-[0.98] transition-all flex items-center justify-center gap-2 mt-6 border-none ${isLoading ? 'opacity-70 cursor-not-allowed' : 'hover:bg-[#0096b0]'}`}>
              {isLoading ? <Loader2 size={18} className="animate-spin" /> : <><span>Login to Dashboard</span><ArrowRight size={16} /></>}
            </button>
            <div className="border-t border-slate-100 mt-6 pt-6 text-center">
              <span className="text-[12px] text-slate-400 font-semibold">Don't have an account?{' '}
                <button type="button" onClick={() => { setError(''); setMode('request'); }} className="text-[#00b4d8] font-bold bg-transparent border-none cursor-pointer">Request Access</button>
              </span>
            </div>
          </form>
        )}

        {mode === 'request' && (
          <form onSubmit={handleRequestSubmit} className="space-y-4" noValidate>
            <p className="text-xs text-slate-500 font-semibold text-center mb-2">Fill in your details, and we'll reach out to set up your boutique account!</p>
            {[
              { label: 'Boutique Owner Name', icon: <User size={16} />, value: reqName, set: v => { setReqName(v); setFieldErrors(p=>({...p,name:''})); }, ph: 'e.g. Sufiyan Salam', err: fieldErrors.name, type: 'text' },
              { label: 'WhatsApp Number', icon: <Phone size={16} />, value: reqPhone, set: v => { setReqPhone(v); setFieldErrors(p=>({...p,phone:''})); }, ph: 'e.g. 9876543210', err: fieldErrors.phone, type: 'tel' },
              { label: 'Email Address', icon: <Mail size={16} />, value: reqEmail, set: v => { setReqEmail(v); setFieldErrors(p=>({...p,email:''})); }, ph: 'e.g. shop@gmail.com', err: fieldErrors.email, type: 'email' },
              { label: 'Instagram Handle', icon: <MessageSquare size={16} />, value: reqInstagram, set: v => { setReqInstagram(v); setFieldErrors(p=>({...p,instagram:''})); }, ph: 'e.g. @myboutique', err: fieldErrors.instagram, type: 'text' },
            ].map(f => (
              <div key={f.label}>
                <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">{f.label}</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">{f.icon}</span>
                  <input type={f.type} value={f.value} onChange={e => f.set(e.target.value)} placeholder={f.ph}
                    className={`w-full pl-11 pr-4 py-3 rounded-xl bg-slate-50 focus:bg-white border text-slate-800 text-xs font-semibold transition-all outline-none ${f.err ? 'border-red-300' : 'border-slate-100 focus:border-[#00b4d8]/40'}`} />
                </div>
                {f.err && <p className="mt-1 text-[10px] text-red-500 font-semibold">{f.err}</p>}
              </div>
            ))}
            <button type="submit" disabled={isSubmitting}
              className={`w-full py-3.5 rounded-xl bg-[#00b4d8] text-white font-bold text-xs active:scale-[0.98] transition-all flex items-center justify-center gap-2 mt-4 border-none ${isSubmitting ? 'opacity-70 cursor-not-allowed' : 'hover:bg-[#0096b0]'}`}>
              {isSubmitting ? <Loader2 size={14} className="animate-spin" /> : <><span>Submit Access Request</span><ArrowRight size={14} /></>}
            </button>
            <div className="text-center pt-2">
              <button type="button" onClick={() => { setError(''); setMode('login'); }} className="text-xs font-bold text-slate-400 hover:text-slate-600 bg-transparent border-none cursor-pointer">Go Back to Login</button>
            </div>
          </form>
        )}

        {mode === 'success' && (
          <div className="text-center py-6 space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center mx-auto"><CheckCircle2 size={36} /></div>
            <h3 className="text-lg font-bold text-slate-800">Request Submitted!</h3>
            <p className="text-xs text-slate-500 leading-relaxed font-semibold">Sufiyan will contact you on <span className="text-[#00b4d8]">WhatsApp</span> or <span className="text-pink-500">Instagram</span> within a few hours. 💖</p>
            <button onClick={() => setMode('login')} className="px-6 py-2.5 rounded-full border border-slate-200 text-slate-600 bg-slate-50 hover:bg-slate-100/80 text-xs font-bold active:scale-95 transition-all">Back to Login</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default LoginPage;
