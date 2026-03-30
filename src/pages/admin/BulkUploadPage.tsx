import { useState } from 'react';
import { Brain, X, CheckCircle, Eye, Search, Filter, Mail, Phone, MapPin, Briefcase, Download, Star, ArrowRight, ThumbsUp, ThumbsDown, Clock, Zap } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { FileUpload, ProgressBar, Alert, Modal, Avatar, ScoreRing } from '../../components/ui';
import { CANDIDATES } from '../../data/mockData';

export function BulkUploadPage() {
  const { showToast } = useApp();
  const [step, setStep] = useState(0);
  const [files, setFiles] = useState<string[]>([]);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<{total:number;success:number;failed:number;duplicates:number}|null>(null);
  const [showProfiles, setShowProfiles] = useState(false);
  const [profileSearch, setProfileSearch] = useState('');
  const [profileFilter, setProfileFilter] = useState<'all'|'high'|'medium'>('all');
  const [selectedProfile, setSelectedProfile] = useState<string|null>(null);
  const [selectedProfiles, setSelectedProfiles] = useState<string[]>([]);

  const newProfiles = CANDIDATES.slice(0, 8).map((c, i) => ({
    ...c,
    matchScore: 70 + Math.floor(Math.random() * 25),
    skills: c.skills.slice(0, 4),
    isNew: true,
  }));

  const filteredProfiles = newProfiles.filter(p => {
    const matchesSearch = !profileSearch || p.name.toLowerCase().includes(profileSearch.toLowerCase()) || p.skills.some(s => s.toLowerCase().includes(profileSearch.toLowerCase()));
    const matchesFilter = profileFilter === 'all' || (profileFilter === 'high' && p.matchScore >= 85) || (profileFilter === 'medium' && p.matchScore >= 75 && p.matchScore < 85);
    return matchesSearch && matchesFilter;
  });

  const handleFiles = (fl: FileList) => {
    const names = Array.from(fl).map(f => f.name);
    setFiles(names);
    setStep(1);
  };

  const process = async () => {
    setStep(2);
    for (let i = 0; i <= 100; i += 4) {
      await new Promise(r => setTimeout(r, 80));
      setProgress(i);
    }
    setResult({ total: files.length || 8, success: Math.floor((files.length || 8) * 0.85), failed: 1, duplicates: Math.floor((files.length || 8) * 0.1) });
    setStep(3);
    showToast('Bulk upload processing complete!', 'success');
  };

  const reset = () => { setStep(0); setFiles([]); setProgress(0); setResult(null); };

  return (
    <div className="space-y-5 max-w-3xl mx-auto">
      <div className="page-header">
        <div><h1 className="page-title">Bulk Resume Upload</h1><p className="page-subtitle">Upload and parse multiple resumes at once using AI</p></div>
      </div>

      <div className="card p-5">
        <div className="flex items-center">
          {['Upload Files','Configure','Processing','Results'].map((s, i) => (
            <div key={s} className="flex items-center flex-1">
              <div className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0 ${i < step?'bg-emerald-500 text-white':i===step?'bg-brand-600 text-white':'bg-gray-200 text-gray-400'}`}>
                {i < step ? '✓' : i+1}
              </div>
              <span className={`ml-2 text-sm font-semibold hidden sm:block ${i<=step?'text-gray-900':'text-gray-400'}`}>{s}</span>
              {i < 3 && <div className={`flex-1 h-0.5 mx-3 ${i<step?'bg-emerald-400':'bg-gray-200'}`}/>}
            </div>
          ))}
        </div>
      </div>

      {step === 0 && (
        <div className="card p-6 space-y-4">
          <Alert type="info" title="AI-Powered Resume Parsing" message="Our AI engine automatically extracts candidate details, skills, experience, and education from uploaded resumes. Supports PDF, DOC, DOCX formats."/>
          <FileUpload accept=".pdf,.doc,.docx" multiple onFiles={handleFiles} label="Drag & drop resumes here or click to select" hint="Supports PDF, DOC, DOCX up to 5MB each. ZIP files also accepted."/>
          <div className="grid grid-cols-3 gap-4 text-center">
            {[{icon:'📄',label:'PDF Files',sub:'Best quality'},{icon:'📝',label:'Word Files',sub:'DOC, DOCX'},{icon:'📦',label:'ZIP Archive',sub:'Bulk upload'}].map(t => (
              <div key={t.label} className="bg-gray-50 rounded-xl p-4">
                <div className="text-2xl mb-1">{t.icon}</div>
                <p className="text-sm font-semibold text-gray-700">{t.label}</p>
                <p className="text-xs text-gray-400">{t.sub}</p>
              </div>
            ))}
          </div>
          <button onClick={() => { setFiles(['resume_arjun.pdf','priya_cv.pdf','rahul_resume.docx','kavya_portfolio.pdf','vikash_dev.pdf','sneha_pm.pdf','candidate_7.pdf','candidate_8.pdf']); setStep(1); }} className="btn-secondary w-full">Use Demo Files (8 resumes)</button>
        </div>
      )}

      {step === 1 && (
        <div className="card p-6 space-y-4">
          <h3 className="font-bold text-gray-900">{files.length} files selected</h3>
          <div className="max-h-48 overflow-y-auto space-y-2">
            {files.map((f, i) => (
              <div key={i} className="flex items-center gap-3 bg-gray-50 rounded-lg px-3 py-2">
                <span className="text-lg">📄</span>
                <span className="text-sm text-gray-700 flex-1 truncate">{f}</span>
                <button onClick={() => setFiles(p => p.filter((_,j)=>j!==i))} className="text-gray-400 hover:text-red-500"><X size={14}/></button>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="form-label">Assign to Job</label><select className="form-select"><option>Auto-match with AI</option><option>Senior React Developer</option><option>Data Scientist</option></select></div>
            <div><label className="form-label">Duplicate Action</label><select className="form-select"><option>Skip duplicates</option><option>Update existing</option><option>Create new version</option></select></div>
            <div><label className="form-label">Scoring Method</label><select className="form-select"><option>AI-powered (recommended)</option><option>Keyword matching</option><option>Manual review</option></select></div>
            <div><label className="form-label">Notify Recruiters</label><select className="form-select"><option>Yes - send email alerts</option><option>No notification</option></select></div>
          </div>
          <div className="flex gap-3">
            <button onClick={reset} className="btn-secondary flex-1">← Back</button>
            <button onClick={process} className="btn-primary flex-1 flex items-center justify-center gap-2"><Brain size={15}/>Start AI Processing</button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="card p-8 text-center space-y-5">
          <div className="w-20 h-20 bg-brand-100 rounded-full flex items-center justify-center mx-auto">
            <Brain size={36} className="text-brand-600" style={{animation:'pulse 1.5s infinite'}}/>
          </div>
          <div>
            <h3 className="font-display font-bold text-xl text-gray-900 mb-1">AI Processing Resumes...</h3>
            <p className="text-sm text-gray-500">Extracting skills, experience, education and generating match scores</p>
          </div>
          <div className="max-w-md mx-auto">
            <div className="flex justify-between text-sm mb-2"><span className="text-gray-500">Progress</span><span className="font-bold text-brand-600">{progress}%</span></div>
            <ProgressBar value={progress} color="bg-brand-500"/>
          </div>
          <div className="grid grid-cols-3 gap-4 text-center">
            {[{l:'Extracting Text',done:progress>20},{l:'Parsing Skills',done:progress>50},{l:'Scoring & Matching',done:progress>80}].map(s => (
              <div key={s.l} className={`p-3 rounded-xl border ${s.done?'bg-emerald-50 border-emerald-200':'bg-gray-50 border-gray-200'}`}>
                <span className="text-xl">{s.done?'✅':'⏳'}</span>
                <p className="text-xs font-medium mt-1 text-gray-700">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {step === 3 && result && (
        <div className="card p-6 space-y-5">
          <div className="text-center">
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-3"><CheckCircle size={32} className="text-emerald-500"/></div>
            <h3 className="font-display font-bold text-xl text-gray-900">Processing Complete!</h3>
            <p className="text-gray-500 text-sm mt-1">AI has processed and scored all resumes</p>
          </div>
          <div className="grid grid-cols-4 gap-3">
            {[{l:'Total',v:result.total,c:'bg-gray-50',tc:'text-gray-900'},{l:'✅ Imported',v:result.success,c:'bg-emerald-50',tc:'text-emerald-700'},{l:'⚠️ Duplicates',v:result.duplicates,c:'bg-amber-50',tc:'text-amber-700'},{l:'❌ Failed',v:result.failed,c:'bg-red-50',tc:'text-red-700'}].map(s => (
              <div key={s.l} className={`${s.c} rounded-xl p-4 text-center`}>
                <p className={`font-display font-bold text-2xl ${s.tc}`}>{s.v}</p>
                <p className="text-xs text-gray-500 mt-0.5">{s.l}</p>
              </div>
            ))}
          </div>
          <Alert type="success" title="AI Insights" message={`Top skills detected: React, Python, Node.js, AWS. Average match score: 76%. ${result.success} profiles are ready for review.`}/>
          <div className="flex gap-3">
            <button onClick={reset} className="btn-secondary flex-1">Upload More</button>
            <button onClick={() => setShowProfiles(true)} className="btn-primary flex-1 flex items-center justify-center gap-2"><Eye size={14}/>View New Profiles</button>
          </div>
        </div>
      )}

      <Modal open={showProfiles} onClose={() => setShowProfiles(false)} title="Newly Imported Profiles" size="xl">
        <div className="space-y-4">
          <div className="flex items-center gap-3 p-4 bg-emerald-50 rounded-xl border border-emerald-200">
            <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
              <Zap className="w-5 h-5 text-emerald-600" />
            </div>
            <div className="flex-1">
              <p className="font-semibold text-gray-900">{newProfiles.length} profiles imported from bulk upload</p>
              <p className="text-sm text-gray-500">Review and take action on AI-scored candidates</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-500">Avg Match:</span>
              <span className="font-bold text-emerald-600">76%</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 items-center">
            <div className="flex-1 min-w-64 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name or skill..."
                value={profileSearch}
                onChange={e => setProfileSearch(e.target.value)}
                className="form-input pl-9 w-full"
              />
            </div>
            <div className="flex gap-2">
              {(['all', 'high', 'medium'] as const).map(f => (
                <button
                  key={f}
                  onClick={() => setProfileFilter(f)}
                  className={`px-3 py-1.5 text-sm rounded-lg font-medium transition-colors ${profileFilter === f ? 'bg-brand-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                >
                  {f === 'all' ? 'All' : f === 'high' ? 'High Match' : 'Medium Match'}
                </button>
              ))}
            </div>
            {selectedProfiles.length > 0 && (
              <div className="flex gap-2">
                <button onClick={() => showToast(`${selectedProfiles.length} profiles shortlisted`, 'success')} className="btn-sm btn-primary flex items-center gap-1.5">
                  <ThumbsUp size={14} /> Shortlist ({selectedProfiles.length})
                </button>
                <button onClick={() => { setSelectedProfiles([]); showToast('Profiles dismissed'); }} className="btn-sm btn-secondary flex items-center gap-1.5">
                  <ThumbsDown size={14} /> Dismiss
                </button>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[500px] overflow-y-auto pr-2">
            {filteredProfiles.map(profile => (
              <div
                key={profile.id}
                className={`p-4 rounded-xl border transition-all cursor-pointer ${selectedProfiles.includes(profile.id) ? 'border-brand-400 bg-brand-50' : 'border-gray-200 hover:border-brand-200 hover:shadow-sm'}`}
                onClick={() => setSelectedProfile(profile.id)}
              >
                <div className="flex items-start gap-3">
                  <div className="relative">
                    <Avatar name={profile.name} size="md" />
                    {selectedProfiles.includes(profile.id) && (
                      <div className="absolute -top-1 -right-1 w-5 h-5 bg-brand-600 rounded-full flex items-center justify-center">
                        <CheckCircle className="w-3 h-3 text-white" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-semibold text-gray-900 truncate">{profile.name}</p>
                        <p className="text-xs text-brand-600 truncate">{profile.headline}</p>
                      </div>
                      <ScoreRing score={profile.matchScore} size={44} />
                    </div>
                    <div className="flex items-center gap-3 text-xs text-gray-500 mt-2">
                      <span className="flex items-center gap-1"><MapPin size={12} />{profile.location}</span>
                      <span className="flex items-center gap-1"><Briefcase size={12} />{profile.experience} yrs</span>
                    </div>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {profile.skills.map(skill => (
                        <span key={skill} className="text-[10px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{skill}</span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
                  <div className="flex items-center gap-1 text-xs text-gray-400">
                    <Clock size={12} />
                    <span>Imported just now</span>
                  </div>
                  <div className="flex gap-1">
                    <button
                      onClick={e => { e.stopPropagation(); setSelectedProfiles(p => p.includes(profile.id) ? p.filter(x => x !== profile.id) : [...p, profile.id]); }}
                      className={`p-1.5 rounded-lg transition-colors ${selectedProfiles.includes(profile.id) ? 'bg-emerald-100 text-emerald-600' : 'bg-gray-100 text-gray-400 hover:bg-emerald-50 hover:text-emerald-600'}`}
                    >
                      <ThumbsUp size={14} />
                    </button>
                    <button
                      onClick={e => { e.stopPropagation(); showToast(`${profile.name} added to talent pool`, 'info'); }}
                      className="p-1.5 rounded-lg bg-gray-100 text-gray-400 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                    >
                      <Star size={14} />
                    </button>
                    <button
                      onClick={e => { e.stopPropagation(); showToast(`Downloading ${profile.resumeName}`); }}
                      className="p-1.5 rounded-lg bg-gray-100 text-gray-400 hover:bg-purple-50 hover:text-purple-600 transition-colors"
                    >
                      <Download size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredProfiles.length === 0 && (
            <div className="text-center py-12">
              <div className="text-4xl mb-3">🔍</div>
              <p className="text-gray-500">No profiles match your filter criteria</p>
            </div>
          )}

          <div className="flex items-center justify-between pt-4 border-t">
            <p className="text-sm text-gray-500">{filteredProfiles.length} of {newProfiles.length} profiles shown</p>
            <div className="flex gap-3">
              <button onClick={() => setShowProfiles(false)} className="btn-secondary">Close</button>
              <button onClick={() => { showToast(`${selectedProfiles.length || newProfiles.length} profiles added to pipeline`, 'success'); setShowProfiles(false); }} className="btn-primary flex items-center gap-2">
                {selectedProfiles.length > 0 ? `Add ${selectedProfiles.length} to Pipeline` : 'Add All to Pipeline'} <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </Modal>

      <Modal open={!!selectedProfile} onClose={() => setSelectedProfile(null)} title="Profile Details" size="lg">
        {selectedProfile && (() => {
          const profile = newProfiles.find(p => p.id === selectedProfile);
          if (!profile) return null;
          return (
            <div className="space-y-5">
              <div className="bg-gradient-to-r from-brand-600 to-brand-700 -m-6 mb-6 p-6 text-white rounded-t-xl">
                <div className="flex items-start gap-4">
                  <Avatar name={profile.name} size="xl" />
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <h2 className="text-2xl font-bold">{profile.name}</h2>
                        <p className="text-brand-100 text-lg mt-1">{profile.headline}</p>
                        <div className="flex flex-wrap gap-4 mt-3 text-sm text-brand-100">
                          <span className="flex items-center gap-1"><MapPin size={14}/>{profile.location}</span>
                          <span className="flex items-center gap-1"><Briefcase size={14}/>{profile.experience} years</span>
                          <span className="flex items-center gap-1"><Clock size={14}/>{profile.noticePeriod}</span>
                        </div>
                      </div>
                      <ScoreRing score={profile.matchScore} size={70} label="Match Score" />
                    </div>
                    <div className="flex gap-2 mt-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${profile.isAvailable ? 'bg-emerald-500/20 text-emerald-100' : 'bg-amber-500/20 text-amber-100'}`}>
                        {profile.isAvailable ? '● Available' : '○ Not Available'}
                      </span>
                      <span className="px-3 py-1 rounded-full text-sm font-medium bg-white/20">₹{profile.currentCTC}L → ₹{profile.expectedCTC}L</span>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-bold text-gray-900 mb-2">Contact Information</h3>
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                    <div className="w-10 h-10 bg-brand-100 rounded-lg flex items-center justify-center text-brand-600"><Mail size={18}/></div>
                    <div><p className="text-xs text-gray-500">Email</p><p className="text-sm font-medium text-gray-900">{profile.email}</p></div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                    <div className="w-10 h-10 bg-brand-100 rounded-lg flex items-center justify-center text-brand-600"><Phone size={18}/></div>
                    <div><p className="text-xs text-gray-500">Phone</p><p className="text-sm font-medium text-gray-900">{profile.phone}</p></div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-bold text-gray-900 mb-3">Professional Summary</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{profile.summary}</p>
              </div>

              <div>
                <h3 className="font-bold text-gray-900 mb-3">Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {profile.skills.map(s => (
                    <span key={s} className="px-3 py-1.5 bg-brand-50 text-brand-700 border border-brand-200 rounded-full text-sm font-medium">{s}</span>
                  ))}
                </div>
              </div>

              <div className="flex justify-end gap-3 mt-6 pt-4 border-t">
                <button onClick={() => setSelectedProfile(null)} className="btn-secondary">Close</button>
                <button onClick={() => { showToast(`${profile.resumeName} downloaded`); }} className="btn-secondary flex items-center gap-2"><Download size={15}/>Download Resume</button>
                <button onClick={() => { showToast(`${profile.name} shortlisted!`, 'success'); setSelectedProfile(null); }} className="btn-primary flex items-center gap-2"><ThumbsUp size={15}/>Shortlist</button>
              </div>
            </div>
          );
        })()}
      </Modal>
    </div>
  );
}
