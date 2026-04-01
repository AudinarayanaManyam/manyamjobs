import { useState } from 'react';
import { Eye, EyeOff, Mail, Lock, ArrowRight, CheckCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const DEMO = [
  { role: 'Admin', email: 'admin@ats.com', color: 'bg-brand-600', desc: 'Full system access, analytics, billing' },
  { role: 'Recruiter', email: 'recruiter@ats.com', color: 'bg-emerald-600', desc: 'Jobs, pipeline, candidate management' },
  { role: 'Candidate', email: 'candidate@ats.com', color: 'bg-blue-600', desc: 'Browse jobs, apply, track progress' },
];

export default function LoginPage() {
  const { login, showToast, setPage } = useApp();
  const [email, setEmail] = useState('admin@ats.com');
  const [password, setPassword] = useState('password');
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); setError('');
    await new Promise(r => setTimeout(r, 700));
    const result = login(email, password);
    setLoading(false);
    if (!result.success) setError('Invalid credentials. Use a demo account below.');
    else showToast(`Signed in successfully!`, 'success');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-brand-950 to-slate-900 flex">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-between p-14 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-72 h-72 bg-brand-400 rounded-full blur-3xl"/>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500 rounded-full blur-3xl"/>
        </div>
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-14">
            <div className="w-12 h-12 bg-brand-500 rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-white font-display font-bold text-xl">M</span>
            </div>
            <div>
              <p className="font-display font-bold text-2xl text-white">Manyam<span className="text-brand-400"> ATS</span></p>
              <p className="text-xs text-slate-400">AI-Powered Recruitment Platform</p>
            </div>
          </div>
          <h1 className="font-display font-bold text-[38px] text-white leading-tight mb-5">
            Smarter Hiring.<br/><span className="text-brand-400">Faster Results.</span>
          </h1>
          <p className="text-slate-400 text-base mb-10 leading-relaxed max-w-md">
            End-to-end ATS with AI matching, bulk resume processing, real-time pipeline, advanced analytics, and integrated billing.
          </p>
          <div className="space-y-3">
            {['AI-Powered Candidate Matching & Auto-Scoring','Bulk Resume Upload with Smart Parsing','Visual ATS Pipeline with Drag-and-Drop','Recruiter Performance Tracking & Insights','Integrated Quotation & Invoice Management','Real-time Analytics & Market Intelligence'].map(f => (
              <div key={f} className="flex items-center gap-3">
                <div className="w-5 h-5 bg-brand-500/20 border border-brand-500/40 rounded-full flex items-center justify-center flex-shrink-0">
                  <CheckCircle size={11} className="text-brand-400"/>
                </div>
                <span className="text-slate-300 text-sm">{f}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="relative z-10 grid grid-cols-4 gap-4">
          {[{v:'70K+',l:'Resumes Parsed'},{v:'2.8K+',l:'Jobs Posted'},{v:'94%',l:'Time-to-Hire ↓'},{v:'99.9%',l:'Uptime'}].map(s => (
            <div key={s.l} className="text-center bg-white/5 rounded-xl p-3">
              <p className="font-display font-bold text-xl text-white">{s.v}</p>
              <p className="text-slate-400 text-xs mt-0.5">{s.l}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-[420px]">
          {/* Mobile logo */}
          <div className="flex items-center gap-2 mb-8 lg:hidden">
            <div className="w-9 h-9 bg-brand-500 rounded-xl flex items-center justify-center">
              <span className="text-white font-display font-bold">H</span>
            </div>
            <span className="font-display font-bold text-xl text-white">HireFlow ATS</span>
          </div>

          <div className="bg-white rounded-2xl shadow-2xl p-8">
            <div className="mb-7">
              <h2 className="font-display font-bold text-2xl text-gray-900 mb-1">Welcome back</h2>
              <p className="text-sm text-gray-500">Sign in to your HireFlow account</p>
            </div>

            <form onSubmit={submit} className="space-y-4">
              <div>
                <label className="form-label">Email Address</label>
                <div className="relative">
                  <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"/>
                  <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@company.com" className="form-input pl-10" required/>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-1.5">
                  <label className="form-label mb-0">Password</label>
                  <button type="button" className="text-xs text-brand-600 hover:underline">Forgot password?</button>
                </div>
                <div className="relative">
                  <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"/>
                  <input type={show ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} placeholder="Min. 8 characters" className="form-input pl-10 pr-10" required/>
                  <button type="button" onClick={() => setShow(!show)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">{show ? <EyeOff size={15}/> : <Eye size={15}/>}</button>
                </div>
              </div>
              {error && <div className="bg-red-50 border border-red-200 rounded-xl p-3 text-sm text-red-700 flex items-center gap-2">⚠️ {error}</div>}
              <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-3 text-sm">
                {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full spin"/> : <><span>Sign In to Dashboard</span><ArrowRight size={16}/></>}
              </button>
            </form>

            {/* Demo accounts */}
            <div className="mt-6 pt-6 border-t border-gray-100">
              <button onClick={() => setPage('register')} className="w-full py-3 rounded-xl border-2 border-brand-200 hover:border-brand-400 hover:bg-brand-50/50 text-brand-600 font-bold text-sm transition-all mb-4">
                Create New Account
              </button>
              <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-3">Quick Access — Demo Accounts</p>
              <div className="space-y-2">
                {DEMO.map(acc => (
                  <button key={acc.role} onClick={() => { setEmail(acc.email); setPassword('password'); }}
                    className="flex items-center gap-3 w-full p-3 rounded-xl border border-gray-200 hover:border-brand-300 hover:bg-brand-50/30 transition-all text-left group">
                    <div className={`w-9 h-9 ${acc.color} rounded-lg flex items-center justify-center flex-shrink-0 shadow-sm`}>
                      <span className="text-white font-bold text-xs">{acc.role.charAt(0)}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-gray-800">{acc.role}</p>
                      <p className="text-xs text-gray-400">{acc.desc}</p>
                    </div>
                    <ArrowRight size={13} className="text-gray-300 group-hover:text-brand-500 flex-shrink-0 transition-colors"/>
                  </button>
                ))}
              </div>
              <p className="text-xs text-gray-400 text-center mt-3">Password: <span className="font-mono bg-gray-100 px-1.5 py-0.5 rounded">password</span> (any password works)</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
