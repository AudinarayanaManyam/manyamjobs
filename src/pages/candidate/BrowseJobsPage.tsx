import { useState, useMemo } from 'react';
import { MapPin, Briefcase, BookmarkCheck, ArrowRight, Clock, CheckCircle, Share2, Copy, Mail, Linkedin, Twitter, Link2, Trash2, Calendar, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { LOCATIONS_LIST, JOB_CATEGORIES, CANDIDATES } from '../../data/mockData';
import { StatusBadge, Modal, SearchInput, Select, Alert } from '../../components/ui';

export function BrowseJobsPage() {
  const { jobs, applications, showToast, currentUser, createApplication } = useApp();
  const candidate = CANDIDATES.find(c => c.userId === currentUser?.id) || CANDIDATES[0];
  const [search, setSearch] = useState('');
  const [location, setLocation] = useState('');
  const [cat, setCat] = useState('');
  const [expMax, setExpMax] = useState('');
  const [salMin, setSalMin] = useState('');
  const [applyOpen, setApplyOpen] = useState<string | null>(null);
  const [coverLetter, setCoverLetter] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [appliedJobTitle, setAppliedJobTitle] = useState('');

  const [savedJobs, setSavedJobs] = useState<string[]>(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('savedJobs');
      return stored ? JSON.parse(stored) : [];
    }
    return [];
  });
  const [saveModal, setSaveModal] = useState(false);
  const [shareModal, setShareModal] = useState<string|null>(null);
  const [shareNote, setShareNote] = useState('');

  const saveSavedJobsToStorage = (jobs: string[]) => {
    localStorage.setItem('savedJobs', JSON.stringify(jobs));
  };

  const filtered = useMemo(() => jobs.filter(j => {
    const ms = !search || j.title.toLowerCase().includes(search.toLowerCase()) || j.companyName.toLowerCase().includes(search.toLowerCase()) || j.skillsRequired.some(s=>s.toLowerCase().includes(search.toLowerCase()));
    const ml = !location || j.location.toLowerCase().includes(location.toLowerCase()) || j.isRemote;
    const mc = !cat || j.category === cat;
    const me = !expMax || j.experienceMin <= parseInt(expMax);
    const msal = !salMin || j.salaryMax >= parseInt(salMin);
    return ms && ml && mc && me && msal && j.status === 'active';
  }), [jobs, search, location, cat, expMax, salMin]);

  const appliedIds = new Set(applications.map(a => a.jobId));
  const selectedJob = jobs.find(j => j.id === applyOpen);
  const shareJob = jobs.find(j => j.id === shareModal);
  const savedJobDetails = jobs.filter(j => savedJobs.includes(j.id));

  const applyJob = () => {
    if (!selectedJob) return;
    
    createApplication({
      jobId: selectedJob.id,
      candidateId: candidate.id,
      candidateName: candidate.name,
      candidateEmail: candidate.email,
      candidatePhone: candidate.phone,
      jobTitle: selectedJob.title,
      companyId: selectedJob.companyId,
      companyName: selectedJob.companyName,
      recruiterId: selectedJob.recruiterId,
      recruiterName: selectedJob.recruiterName,
      experience: candidate.experience,
      currentCTC: candidate.currentCTC,
      expectedCTC: candidate.expectedCTC,
      noticePeriod: candidate.noticePeriod,
      coverLetter: coverLetter,
      resumeUrl: candidate.resumeUrl,
    });
    
    setAppliedJobTitle(selectedJob.title);
    setApplyOpen(null);
    setShowSuccess(true);
    setCoverLetter('');
  };

  const toggleSaveJob = (jobId: string) => {
    if (savedJobs.includes(jobId)) {
      const updated = savedJobs.filter(id => id !== jobId);
      setSavedJobs(updated);
      saveSavedJobsToStorage(updated);
      showToast('Job removed from saved list');
    } else {
      const updated = [...savedJobs, jobId];
      setSavedJobs(updated);
      saveSavedJobsToStorage(updated);
      showToast('Job saved to your list!', 'success');
    }
  };

  const removeSavedJob = (jobId: string) => {
    const updated = savedJobs.filter(id => id !== jobId);
    setSavedJobs(updated);
    saveSavedJobsToStorage(updated);
    showToast('Job removed from saved list');
  };

  const handleCopyLink = () => {
    showToast('Job link copied to clipboard!', 'success');
  };

  const handleShareEmail = () => {
    showToast('Link shared via email!');
    setShareModal(null);
  };

  const shareUrl = shareJob ? `https://hireflow.com/jobs/${shareJob.id}` : '';

  return (
    <div className="space-y-5">
      <div className="page-header">
        <div><h1 className="page-title">Browse Jobs</h1><p className="page-subtitle">{filtered.length} active openings</p></div>
        <button onClick={() => setSaveModal(true)} className="btn-secondary flex items-center gap-2">
          <BookmarkCheck size={15}/>Saved ({savedJobs.length})
        </button>
      </div>

      <div className="card p-4 space-y-3">
        <div className="flex flex-wrap gap-3">
          <SearchInput value={search} onChange={setSearch} placeholder="Job title, skills, company..." className="flex-1 min-w-48"/>
          <Select value={location} onChange={setLocation} options={LOCATIONS_LIST.map(l=>({value:l,label:l}))} placeholder="All Locations" className="min-w-36"/>
          <Select value={cat} onChange={setCat} options={JOB_CATEGORIES.map(c=>({value:c,label:c}))} placeholder="All Categories" className="min-w-36"/>
          <Select value={expMax} onChange={setExpMax} options={[{value:'1',label:'0-1 yrs'},{value:'3',label:'0-3 yrs'},{value:'5',label:'0-5 yrs'},{value:'8',label:'0-8 yrs'},{value:'10',label:'Any'}]} placeholder="Experience" className="min-w-32"/>
          <Select value={salMin} onChange={setSalMin} options={[{value:'5',label:'₹5L+'},{value:'10',label:'₹10L+'},{value:'15',label:'₹15L+'},{value:'20',label:'₹20L+'},{value:'30',label:'₹30L+'}]} placeholder="Min Salary" className="min-w-28"/>
          {(search||location||cat||expMax||salMin)&&<button onClick={()=>{setSearch('');setLocation('');setCat('');setExpMax('');setSalMin('');}} className="btn-ghost btn-sm text-red-500">Clear all</button>}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="card p-10 text-center">
          <div className="text-4xl mb-3">🔍</div>
          <h3 className="font-bold text-gray-900">No jobs found</h3>
          <p className="text-sm text-gray-500 mt-1">Try different keywords or clear filters</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map(job => {
            const matchSkills = job.skillsRequired.filter(s => candidate.skills.includes(s));
            const matchScore = job.skillsRequired.length > 0 ? Math.round((matchSkills.length/job.skillsRequired.length)*100) : 0;
            const isApplied = appliedIds.has(job.id);
            const isSaved = savedJobs.includes(job.id);
            return (
              <div key={job.id} className="card p-5 hover:shadow-md hover:border-brand-200 transition-all">
                <div className="flex items-start gap-4 flex-wrap">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 flex-wrap mb-2">
                      <div>
                        <h3 className="font-display font-bold text-gray-900">{job.title}</h3>
                        <p className="text-brand-600 font-semibold text-sm">{job.companyName}</p>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        {matchScore > 0 && (
                          <div className="text-center">
                            <span className={`font-display font-bold text-lg ${matchScore>=70?'text-emerald-600':matchScore>=40?'text-amber-600':'text-red-500'}`}>{matchScore}%</span>
                            <p className="text-xs text-gray-400">AI match</p>
                          </div>
                        )}
                        <StatusBadge status={job.priority}/>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-3 text-xs text-gray-500 mb-3">
                      <span className="flex items-center gap-1"><MapPin size={11}/>{job.location}{job.isRemote&&' · Remote OK'}</span>
                      <span className="flex items-center gap-1"><Briefcase size={11}/>{job.experienceMin}–{job.experienceMax} yrs</span>
                      <span className="flex items-center gap-1">💰 ₹{job.salaryMin}–{job.salaryMax} LPA</span>
                      <span className="flex items-center gap-1"><Clock size={11}/>{job.type.replace('_',' ')}</span>
                      <span>{job.applicantsCount} applicants · {job.openings} openings</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {job.skillsRequired.map(s => (
                        <span key={s} className={`text-xs px-2.5 py-1 rounded-full border font-medium ${candidate.skills.includes(s)?'bg-emerald-50 text-emerald-700 border-emerald-200':'bg-gray-50 text-gray-600 border-gray-200'}`}>
                          {candidate.skills.includes(s)?'✓ ':''}{s}
                        </span>
                      ))}
                    </div>
                    <div className="flex gap-2 flex-wrap">
                      {isApplied ? (
                        <span className="badge badge-green text-sm px-3 py-1.5">✓ Applied</span>
                      ) : (
                        <button onClick={() => setApplyOpen(job.id)} className="btn-primary btn-sm flex items-center gap-1.5"><ArrowRight size={13}/>Apply Now</button>
                      )}
                      <button 
                        onClick={() => toggleSaveJob(job.id)} 
                        className={`btn-sm flex items-center gap-1.5 ${isSaved ? 'btn-primary' : 'btn-secondary'}`}>
                        <BookmarkCheck size={13}/>{isSaved ? 'Saved' : 'Save'}
                      </button>
                      <button onClick={() => setShareModal(job.id)} className="btn-ghost btn-sm flex items-center gap-1.5"><Share2 size={13}/>Share</button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Apply Modal */}
      <Modal open={!!applyOpen} onClose={() => setApplyOpen(null)} title={`Apply — ${selectedJob?.title}`} size="md"
        footer={<div className="flex justify-end gap-3"><button onClick={() => setApplyOpen(null)} className="btn-secondary">Cancel</button><button onClick={applyJob} className="btn-primary flex items-center gap-2"><CheckCircle size={14}/>Submit Application</button></div>}>
        {selectedJob && (
          <div className="space-y-4">
            <div className="bg-brand-50 rounded-xl p-4">
              <p className="font-bold text-gray-900">{selectedJob.title}</p>
              <p className="text-sm text-brand-600">{selectedJob.companyName} · {selectedJob.location}</p>
              <p className="text-xs text-gray-500 mt-1">₹{selectedJob.salaryMin}–{selectedJob.salaryMax} LPA · {selectedJob.type.replace('_', ' ')}</p>
            </div>
            <div className="border border-gray-200 rounded-xl p-4 flex items-center gap-3">
              <div className="w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center text-red-500 flex-shrink-0">📄</div>
              <div className="flex-1"><p className="font-bold text-sm text-gray-800">{candidate.resumeName}</p><p className="text-xs text-gray-400">Last updated · 2.4 MB</p></div>
              <button className="text-brand-600 text-xs font-semibold hover:underline">Change</button>
            </div>
            <div>
              <label className="form-label">Cover Letter (Optional)</label>
              <textarea value={coverLetter} onChange={e=>setCoverLetter(e.target.value)} className="form-input resize-none" rows={4} placeholder={`Why are you excited about ${selectedJob.title} at ${selectedJob.companyName}?`}/>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div><label className="form-label">Expected CTC (LPA)</label><input type="number" defaultValue={candidate.expectedCTC} className="form-input"/></div>
              <div><label className="form-label">Notice Period</label><select className="form-select" defaultValue={candidate.noticePeriod}><option>Immediate</option><option>15 days</option><option>30 days</option><option>60 days</option><option>90 days</option></select></div>
            </div>
          </div>
        )}
      </Modal>

      {/* Success Modal */}
      <Modal open={showSuccess} onClose={() => setShowSuccess(false)} title="" size="md">
        <div className="text-center py-6">
          <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-5 animate-bounce-once">
            <CheckCircle className="w-10 h-10 text-emerald-600"/>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Application Submitted!</h2>
          <p className="text-gray-500 mb-6">Your application for <span className="font-semibold text-gray-700">{appliedJobTitle}</span> has been sent successfully.</p>
          
          <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-100 rounded-xl p-4 mb-6 text-left">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-5 h-5 text-emerald-600"/>
              <p className="font-semibold text-gray-900">What happens next?</p>
            </div>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-emerald-500 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">1</div>
                <div>
                  <p className="text-sm font-medium text-gray-800">Application Review</p>
                  <p className="text-xs text-gray-500">The recruiter will review your application within 2-3 business days</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-emerald-500 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">2</div>
                <div>
                  <p className="text-sm font-medium text-gray-800">Stay Updated</p>
                  <p className="text-xs text-gray-500">You'll receive notifications for any status changes</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-emerald-500 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">3</div>
                <div>
                  <p className="text-sm font-medium text-gray-800">Interview Process</p>
                  <p className="text-xs text-gray-500">If shortlisted, you'll be contacted for interview scheduling</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-2 text-sm text-gray-500 mb-6">
            <Calendar className="w-4 h-4"/>
            <span>Track your applications in the Applications tab</span>
          </div>

          <button onClick={() => setShowSuccess(false)} className="btn-primary w-full">Continue Browsing</button>
        </div>
      </Modal>

      {/* Saved Jobs Modal */}
      <Modal open={saveModal} onClose={() => setSaveModal(false)} title="" size="lg">
        <div>
          <div className="bg-gradient-to-r from-brand-600 to-brand-700 -m-6 mb-6 p-6 text-white rounded-t-xl">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <BookmarkCheck size={28}/>
              </div>
              <div>
                <h2 className="text-2xl font-bold">Saved Jobs</h2>
                <p className="text-brand-200 text-sm">{savedJobs.length} jobs saved for later</p>
              </div>
            </div>
          </div>

          {savedJobDetails.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookmarkCheck size={40} className="text-gray-400"/>
              </div>
              <h3 className="font-bold text-gray-900 text-lg">No saved jobs yet</h3>
              <p className="text-gray-500 mt-2 mb-4">Save jobs you're interested in to apply later</p>
              <button onClick={() => setSaveModal(false)} className="btn-primary">Browse Jobs</button>
            </div>
          ) : (
            <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
              {savedJobDetails.map(job => (
                <div key={job.id} className="p-4 border border-gray-200 rounded-xl hover:border-brand-200 transition-colors">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-900">{job.title}</h4>
                      <p className="text-sm text-brand-600">{job.companyName}</p>
                      <div className="flex items-center gap-3 mt-2 text-xs text-gray-500">
                        <span className="flex items-center gap-1"><MapPin size={11}/>{job.location}</span>
                        <span>💰 ₹{job.salaryMin}–{job.salaryMax}L</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      {appliedIds.has(job.id) ? (
                        <span className="badge badge-green">✓ Applied</span>
                      ) : (
                        <button onClick={() => { setSaveModal(false); setApplyOpen(job.id); }} className="btn-primary btn-sm">Apply</button>
                      )}
                      <button onClick={() => removeSavedJob(job.id)} className="btn-icon text-red-400 hover:text-red-600">
                        <Trash2 size={16}/>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="flex justify-end gap-3 mt-6 pt-4 border-t">
            <button onClick={() => setSaveModal(false)} className="btn-secondary">Close</button>
          </div>
        </div>
      </Modal>

      {/* Share Job Modal */}
      <Modal open={!!shareModal} onClose={() => setShareModal(null)} title="Share Job" size="md"
        footer={<div className="flex justify-end gap-3">
          <button onClick={() => setShareModal(null)} className="btn-secondary">Close</button>
          <button onClick={handleShareEmail} className="btn-primary flex items-center gap-2"><Mail size={14}/>Send</button>
        </div>}>
        {shareJob && (
          <div className="space-y-5">
            {/* Job Preview */}
            <div className="bg-gradient-to-r from-gray-50 to-slate-50 border border-gray-200 rounded-xl p-4">
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 bg-brand-100 rounded-xl flex items-center justify-center text-xl">💼</div>
                <div>
                  <h4 className="font-bold text-gray-900">{shareJob.title}</h4>
                  <p className="text-sm text-brand-600">{shareJob.companyName}</p>
                  <div className="flex items-center gap-3 mt-1 text-xs text-gray-500">
                    <span>{shareJob.location}</span>
                    <span>·</span>
                    <span>₹{shareJob.salaryMin}–{shareJob.salaryMax}L</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Share Options */}
            <div>
              <h4 className="font-bold text-gray-900 mb-3">Share via</h4>
              <div className="grid grid-cols-4 gap-3">
                <button onClick={handleShareEmail} className="flex flex-col items-center gap-2 p-4 border border-gray-200 rounded-xl hover:border-red-300 hover:bg-red-50 transition-colors">
                  <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center text-red-600">
                    <Mail size={24}/>
                  </div>
                  <span className="text-xs font-medium text-gray-700">Email</span>
                </button>
                <button onClick={handleCopyLink} className="flex flex-col items-center gap-2 p-4 border border-gray-200 rounded-xl hover:border-brand-300 hover:bg-brand-50 transition-colors">
                  <div className="w-12 h-12 bg-brand-100 rounded-full flex items-center justify-center text-brand-600">
                    <Copy size={24}/>
                  </div>
                  <span className="text-xs font-medium text-gray-700">Copy Link</span>
                </button>
                <button onClick={() => showToast('Opening LinkedIn...')} className="flex flex-col items-center gap-2 p-4 border border-gray-200 rounded-xl hover:border-blue-300 hover:bg-blue-50 transition-colors">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                    <Linkedin size={24}/>
                  </div>
                  <span className="text-xs font-medium text-gray-700">LinkedIn</span>
                </button>
                <button onClick={() => showToast('Opening Twitter...')} className="flex flex-col items-center gap-2 p-4 border border-gray-200 rounded-xl hover:border-sky-300 hover:bg-sky-50 transition-colors">
                  <div className="w-12 h-12 bg-sky-100 rounded-full flex items-center justify-center text-sky-600">
                    <Twitter size={24}/>
                  </div>
                  <span className="text-xs font-medium text-gray-700">Twitter</span>
                </button>
              </div>
            </div>

            {/* Copy Link Section */}
            <div>
              <h4 className="font-bold text-gray-900 mb-3">Or copy link</h4>
              <div className="flex gap-2">
                <div className="flex-1 bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 flex items-center gap-2">
                  <Link2 size={16} className="text-gray-400 flex-shrink-0"/>
                  <span className="text-sm text-gray-600 truncate">{shareUrl}</span>
                </div>
                <button onClick={handleCopyLink} className="btn-secondary flex items-center gap-2">
                  <Copy size={16}/>Copy
                </button>
              </div>
            </div>

            {/* Add Note */}
            <div>
              <h4 className="font-bold text-gray-900 mb-3">Add a note (optional)</h4>
              <textarea 
                className="form-input resize-none" 
                rows={3}
                placeholder="Add a personal message to share with your network..."
                value={shareNote}
                onChange={e => setShareNote(e.target.value)}
              />
            </div>

            <Alert type="info" message="Your network will see this job opportunity along with your recommendation."/>
          </div>
        )}
      </Modal>
    </div>
  );
}
