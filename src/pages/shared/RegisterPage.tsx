import { useState } from 'react';
import { Eye, EyeOff, Mail, Lock, User, Phone, MapPin, Briefcase, ArrowRight, ArrowLeft, CheckCircle, Building } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function RegisterPage() {
  const { register, showToast, setPage } = useApp();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    name: '', email: '', phone: '', password: '', confirmPassword: '',
    location: '', headline: '', experience: 'fresher', currentCTC: '', expectedCTC: '', noticePeriod: '15'
  });
  const [show, setShow] = useState(false);

  const update = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));

  const validate = () => {
    if (!form.name.trim()) return 'Full name is required';
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) return 'Valid email is required';
    if (!form.phone.match(/^\d{10}$/)) return '10-digit phone number required';
    if (form.password.length < 8) return 'Password must be at least 8 characters';
    if (form.password !== form.confirmPassword) return 'Passwords do not match';
    return '';
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const err = validate();
    if (err) { setError(err); return; }
    setLoading(true); setError('');
    await new Promise(r => setTimeout(r, 800));
    const result = register(form.name, form.email, form.password, {
      phone: form.phone,
      location: form.location,
      headline: form.headline,
      experience: form.experience,
      currentCTC: form.currentCTC,
      expectedCTC: form.expectedCTC,
      noticePeriod: form.noticePeriod,
    });
    setLoading(false);
    if (!result.success) setError(result.error || 'Registration failed');
    else showToast('Registration successful! Welcome to HireFlow', 'success');
  };

  const steps = [
    { n: 1, label: 'Basic Info' },
    { n: 2, label: 'Professional' },
    { n: 3, label: 'Complete' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-brand-950 to-slate-900 flex">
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
            Start Your Career<br/><span className="text-brand-400">Journey Today.</span>
          </h1>
          <p className="text-slate-400 text-base mb-10 leading-relaxed max-w-md">
            Join thousands of professionals who have found their dream jobs through HireFlow ATS.
          </p>
          <div className="space-y-3">
            {['AI-Powered Job Matching','Resume Builder & ATS Optimization','Real-time Application Tracking','Direct Connect with Top Employers'].map(f => (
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
          {[{v:'50K+',l:'Active Jobs'},{v:'10K+',l:'Companies'},{v:'1M+',l:'Applications'},{v:'95%',l:'Success Rate'}].map(s => (
            <div key={s.l} className="text-center bg-white/5 rounded-xl p-3">
              <p className="font-display font-bold text-xl text-white">{s.v}</p>
              <p className="text-slate-400 text-xs mt-0.5">{s.l}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-[480px]">
          <div className="flex items-center gap-2 mb-8 lg:hidden">
            <div className="w-9 h-9 bg-brand-500 rounded-xl flex items-center justify-center">
              <span className="text-white font-display font-bold">H</span>
            </div>
            <span className="font-display font-bold text-xl text-white">HireFlow ATS</span>
          </div>

          <div className="bg-white rounded-2xl shadow-2xl p-8">
            <div className="mb-6">
              <h2 className="font-display font-bold text-2xl text-gray-900 mb-1">Create Your Profile</h2>
              <p className="text-sm text-gray-500">Join HireFlow and find your dream job</p>
            </div>

            <div className="flex items-center gap-2 mb-6">
              {steps.map((s, i) => (
                <div key={s.n} className="flex items-center flex-1">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                    step >= s.n ? 'bg-brand-500 text-white' : 'bg-gray-200 text-gray-500'
                  }`}>
                    {step > s.n ? <CheckCircle size={14}/> : s.n}
                  </div>
                  {i < steps.length - 1 && (
                    <div className={`flex-1 h-0.5 mx-2 ${step > s.n ? 'bg-brand-500' : 'bg-gray-200'}`}/>
                  )}
                </div>
              ))}
            </div>
            <div className="flex gap-1 mb-6 text-xs text-gray-500 justify-between px-1">
              <span className={step >= 1 ? 'text-brand-600 font-semibold' : ''}>Basic Info</span>
              <span className={step >= 2 ? 'text-brand-600 font-semibold' : ''}>Professional</span>
              <span className={step >= 3 ? 'text-brand-600 font-semibold' : ''}>Complete</span>
            </div>

            <form onSubmit={submit} className="space-y-4">
              {step === 1 && (
                <>
                  <div>
                    <label className="form-label">Full Name *</label>
                    <div className="relative">
                      <User size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"/>
                      <input type="text" value={form.name} onChange={e => update('name', e.target.value)} placeholder="Priya Sharma" className="form-input pl-10" required/>
                    </div>
                  </div>
                  <div>
                    <label className="form-label">Email Address *</label>
                    <div className="relative">
                      <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"/>
                      <input type="email" value={form.email} onChange={e => update('email', e.target.value)} placeholder="priya@example.com" className="form-input pl-10" required/>
                    </div>
                  </div>
                  <div>
                    <label className="form-label">Phone Number *</label>
                    <div className="relative">
                      <Phone size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"/>
                      <input type="tel" value={form.phone} onChange={e => update('phone', e.target.value.replace(/\D/g, '').slice(0, 10))} placeholder="9876543210" className="form-input pl-10" required/>
                    </div>
                  </div>
                  <div>
                    <label className="form-label">Location</label>
                    <div className="relative">
                      <MapPin size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"/>
                      <input type="text" value={form.location} onChange={e => update('location', e.target.value)} placeholder="Mumbai, Maharashtra" className="form-input pl-10"/>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="form-label">Password *</label>
                      <div className="relative">
                        <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"/>
                        <input type={show ? 'text' : 'password'} value={form.password} onChange={e => update('password', e.target.value)} placeholder="Min. 8 characters" className="form-input pl-10 pr-10" required/>
                        <button type="button" onClick={() => setShow(!show)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">{show ? <EyeOff size={15}/> : <Eye size={15}/>}</button>
                      </div>
                    </div>
                    <div>
                      <label className="form-label">Confirm *</label>
                      <div className="relative">
                        <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"/>
                        <input type={show ? 'text' : 'password'} value={form.confirmPassword} onChange={e => update('confirmPassword', e.target.value)} placeholder="Re-enter password" className="form-input pl-10" required/>
                      </div>
                    </div>
                  </div>
                  <button type="button" onClick={() => { const err = validate(); if (err) setError(err); else { setError(''); setStep(2); } }} className="btn-primary w-full justify-center py-3 text-sm mt-2">
                    Continue <ArrowRight size={16} className="ml-2"/>
                  </button>
                </>
              )}

              {step === 2 && (
                <>
                  <div>
                    <label className="form-label">Professional Headline</label>
                    <div className="relative">
                      <Briefcase size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"/>
                      <input type="text" value={form.headline} onChange={e => update('headline', e.target.value)} placeholder="Full Stack Developer | React | Node.js | 3+ Years" className="form-input pl-10"/>
                    </div>
                  </div>
                  <div>
                    <label className="form-label">Experience Level</label>
                    <select value={form.experience} onChange={e => update('experience', e.target.value)} className="form-input">
                      <option value="fresher">Fresher (0 Years)</option>
                      <option value="0-1">0-1 Years</option>
                      <option value="1-2">1-2 Years</option>
                      <option value="2-5">2-5 Years</option>
                      <option value="5-10">5-10 Years</option>
                      <option value="10+">10+ Years</option>
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="form-label">Current CTC (LPA)</label>
                      <input type="number" value={form.currentCTC} onChange={e => update('currentCTC', e.target.value)} placeholder="4.5" className="form-input"/>
                    </div>
                    <div>
                      <label className="form-label">Expected CTC (LPA)</label>
                      <input type="number" value={form.expectedCTC} onChange={e => update('expectedCTC', e.target.value)} placeholder="8" className="form-input"/>
                    </div>
                  </div>
                  <div>
                    <label className="form-label">Notice Period</label>
                    <select value={form.noticePeriod} onChange={e => update('noticePeriod', e.target.value)} className="form-input">
                      <option value="immediate">Immediate</option>
                      <option value="15">15 Days</option>
                      <option value="30">30 Days</option>
                      <option value="45">45 Days</option>
                      <option value="60">60 Days</option>
                      <option value="90">90 Days</option>
                    </select>
                  </div>
                  <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
                    <p className="text-xs text-blue-700">
                      <span className="font-semibold">Pro tip:</span> Complete your profile to get AI-powered job recommendations matching your skills and experience.
                    </p>
                  </div>
                  <div className="flex gap-3 mt-2">
                    <button type="button" onClick={() => setStep(1)} className="btn-secondary flex-1 justify-center py-3 text-sm">
                      <ArrowLeft size={16} className="mr-2"/> Back
                    </button>
                    <button type="submit" disabled={loading} className="btn-primary flex-1 justify-center py-3 text-sm">
                      {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full spin"/> : <><span>Create Profile</span><ArrowRight size={16} className="ml-2"/></>}
                    </button>
                  </div>
                </>
              )}

              {step === 3 && (
                <>
                  <div className="text-center py-6">
                    <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle size={40} className="text-emerald-600"/>
                    </div>
                    <h3 className="font-display font-bold text-xl text-gray-900 mb-2">Profile Created!</h3>
                    <p className="text-sm text-gray-500 mb-6">Your profile has been successfully created. Welcome to HireFlow!</p>
                    
                    <div className="bg-gray-50 rounded-xl p-4 mb-6 text-left">
                      <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">Next Steps</p>
                      <div className="space-y-2">
                        {[
                          { icon: User, text: 'Complete your profile with skills' },
                          { icon: Building, text: 'Upload your resume' },
                          { icon: Briefcase, text: 'Browse matching jobs' },
                          { icon: CheckCircle, text: 'Start applying!' },
                        ].map((item, i) => (
                          <div key={i} className="flex items-center gap-3 text-sm text-gray-700">
                            <div className="w-6 h-6 bg-brand-100 rounded-full flex items-center justify-center">
                              <item.icon size={12} className="text-brand-600"/>
                            </div>
                            {item.text}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  <button type="button" onClick={() => setPage('candidate-dashboard')} className="btn-primary w-full justify-center py-3 text-sm">
                    Go to Dashboard <ArrowRight size={16} className="ml-2"/>
                  </button>
                </>
              )}

              {error && <div className="bg-red-50 border border-red-200 rounded-xl p-3 text-sm text-red-700 flex items-center gap-2">⚠️ {error}</div>}
            </form>

            <div className="mt-6 pt-6 border-t border-gray-100 text-center">
              <p className="text-sm text-gray-500">
                Already have an account? <button onClick={() => setPage('login')} className="text-brand-600 font-semibold hover:underline">Sign In</button>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
