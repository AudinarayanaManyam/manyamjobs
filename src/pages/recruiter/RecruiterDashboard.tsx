import { useState } from 'react';
import { Plus, Eye, ChevronRight, Check, X, Video, Briefcase, MapPin, DollarSign, Users, Clock, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { RECRUITERS, DEPARTMENTS, LOCATIONS_LIST, JOB_CATEGORIES } from '../../data/mockData';
import { StatCard, StatusBadge, Avatar, ScoreRing, EmptyState, Modal, Alert } from '../../components/ui';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import type { Job, JobType } from '../../types';
type JobPriority = 'low' | 'medium' | 'high' | 'urgent';

export function RecruiterDashboard() {
  const { applications, setPage, setSelectedId, currentUser, showToast, setJobs } = useApp();
  const recruiter = RECRUITERS[0];
  const [postJobOpen, setPostJobOpen] = useState(false);
  const [jobForm, setJobForm] = useState({
    title: '',
    department: 'Engineering',
    location: 'Bangalore',
    type: 'full_time',
    category: 'Technology',
    priority: 'medium',
    salaryMin: '',
    salaryMax: '',
    experienceMin: '',
    experienceMax: '',
    openings: '1',
    deadline: '',
    description: '',
    requirements: '',
    responsibilities: '',
    skills: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const myApps = applications.filter(a => a.recruiterId === 'r1');
  const pending = myApps.filter(a => a.status === 'applied').length;
  const shortlisted = myApps.filter(a => a.status === 'shortlisted').length;
  const interviews = myApps.filter(a => ['interview_scheduled','interviewed'].includes(a.status)).length;
  const hired = myApps.filter(a => a.status === 'selected').length;

  const upcomingInterviews = myApps.filter(a => a.interviews?.some(i => i.status === 'scheduled'));
  const weekData = [
    {day:'Mon',apps:12,shortlisted:4},{day:'Tue',apps:18,shortlisted:6},{day:'Wed',apps:9,shortlisted:3},
    {day:'Thu',apps:22,shortlisted:8},{day:'Fri',apps:15,shortlisted:5},{day:'Sat',apps:5,shortlisted:1},
  ];

  const handlePostJob = () => {
    const newErrors: Record<string, string> = {};
    
    if (!jobForm.title.trim()) newErrors.title = 'Job title is required';
    if (!jobForm.description.trim()) newErrors.description = 'Job description is required';
    
    if (jobForm.salaryMin && jobForm.salaryMax) {
      if (parseInt(jobForm.salaryMin) > parseInt(jobForm.salaryMax)) {
        newErrors.salaryMax = 'Max salary must be greater than min salary';
      }
    }
    
    if (jobForm.experienceMin && jobForm.experienceMax) {
      if (parseInt(jobForm.experienceMin) > parseInt(jobForm.experienceMax)) {
        newErrors.experienceMax = 'Max experience must be greater than min experience';
      }
    }
    
    if (!jobForm.skills.trim()) newErrors.skills = 'At least one skill is recommended';
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      showToast('Please fix the validation errors', 'warning');
      return;
    }
    
    setErrors({});
    const newJob: Job = {
      id: `j${Date.now()}`,
      title: jobForm.title,
      department: jobForm.department,
      location: jobForm.location,
      type: jobForm.type as JobType,
      category: jobForm.category,
      priority: jobForm.priority as JobPriority,
      salaryMin: parseInt(jobForm.salaryMin) || 0,
      salaryMax: parseInt(jobForm.salaryMax) || 0,
      experienceMin: parseInt(jobForm.experienceMin) || 0,
      experienceMax: parseInt(jobForm.experienceMax) || 0,
      openings: parseInt(jobForm.openings) || 1,
      deadline: jobForm.deadline,
      description: jobForm.description,
      responsibilities: jobForm.responsibilities.split('\n').filter(r => r.trim()),
      requirements: jobForm.requirements.split('\n').filter(r => r.trim()),
      niceToHave: [],
      skillsRequired: jobForm.skills.split(',').map(s => s.trim()).filter(s => s),
      companyId: 'c1',
      companyName: 'TechCorp India',
      recruiterId: 'r1',
      recruiterName: recruiter.name,
      status: 'active',
      isRemote: false,
      filledCount: 0,
      targetHires: parseInt(jobForm.openings) || 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      applicantsCount: 0,
      shortlistedCount: 0,
    };
    setJobs(prev => [newJob, ...prev]);
    setPostJobOpen(false);
    showToast('Job posted successfully! It is now live.', 'success');
    setJobForm({
      title: '', department: 'Engineering', location: 'Bangalore', type: 'full_time',
      category: 'Technology', priority: 'medium', salaryMin: '', salaryMax: '',
      experienceMin: '', experienceMax: '', openings: '1', deadline: '',
      description: '', requirements: '', responsibilities: '', skills: ''
    });
  };

  return (
    <div className="space-y-6">
      <div className="page-header">
        <div>
          <h1 className="page-title">Welcome, {currentUser?.name.split(' ')[0]}! 👋</h1>
          <p className="page-subtitle">Here's your recruiting activity</p>
        </div>
        <button onClick={() => setPostJobOpen(true)} className="btn-primary flex items-center gap-2"><Plus size={15}/>Post New Job</button>
      </div>

      <div className="card p-5 bg-gradient-to-r from-brand-600 to-brand-700 text-white border-0">
        <div className="flex items-start justify-between flex-wrap gap-4">
          <div>
            <p className="text-brand-200 text-sm font-medium mb-1">Performance Score</p>
            <p className="font-display font-bold text-5xl">{recruiter.performanceScore}%</p>
            <p className="text-brand-200 text-sm mt-1">Top performer this month 🏆</p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[{l:'Hired',v:recruiter.selectedCount},{l:'Target',v:recruiter.hiringTarget},{l:'Shortlisted',v:recruiter.shortlistedCount},{l:'Applications',v:recruiter.totalApplications}].map(s => (
              <div key={s.l} className="text-center bg-white/10 rounded-xl px-4 py-3">
                <p className="font-display font-bold text-2xl">{s.v}</p>
                <p className="text-brand-200 text-xs">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-4">
          <div className="flex justify-between text-xs text-brand-200 mb-1"><span>Hiring Target</span><span>{recruiter.hiringAchieved}/{recruiter.hiringTarget}</span></div>
          <div className="h-2 bg-white/20 rounded-full"><div className="h-full bg-white rounded-full" style={{width:`${(recruiter.hiringAchieved/recruiter.hiringTarget)*100}%`}}/></div>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Pending Review" value={pending} subtitle="new applications" icon="📋" color="yellow" onClick={() => setPage('recruiter-applications')}/>
        <StatCard title="Shortlisted" value={shortlisted} subtitle="under review" icon="⭐" color="brand" onClick={() => setPage('recruiter-pipeline')}/>
        <StatCard title="Interviews" value={interviews} subtitle="scheduled" icon="📅" color="purple" onClick={() => setPage('recruiter-interviews')}/>
        <StatCard title="Hired" value={hired} subtitle="this month" icon="🎯" color="green"/>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="card p-5">
          <h3 className="font-display font-bold text-gray-900 mb-4">This Week's Activity</h3>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={weekData}>
              <XAxis dataKey="day" tick={{fontSize:11}} axisLine={false} tickLine={false}/>
              <YAxis tick={{fontSize:11}} axisLine={false} tickLine={false}/>
              <Tooltip contentStyle={{borderRadius:'12px',border:'1px solid #e5e7eb',fontSize:'12px'}}/>
              <Bar dataKey="apps" fill="#e0e7ff" radius={[4,4,0,0]} name="Applications"/>
              <Bar dataKey="shortlisted" fill="#6366f1" radius={[4,4,0,0]} name="Shortlisted"/>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card p-5">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-display font-bold text-gray-900">Upcoming Interviews</h3>
            <button onClick={() => setPage('recruiter-interviews')} className="btn-ghost btn-sm flex items-center gap-1">View all <ChevronRight size={13}/></button>
          </div>
          {upcomingInterviews.length === 0 ? (
            <EmptyState icon="📅" title="No upcoming interviews" description="Schedule interviews from the applications page"/>
          ) : (
            <div className="space-y-3">
              {upcomingInterviews.slice(0,3).map(app => (
                <div key={app.id} className="flex items-center gap-3 p-3 bg-brand-50 rounded-xl border border-brand-100">
                  <Avatar name={app.candidateName} size="sm"/>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm text-gray-900">{app.candidateName}</p>
                    <p className="text-xs text-gray-500">{app.jobTitle}</p>
                    <p className="text-xs text-brand-600 font-medium">{app.interviews[0]?.scheduledAt ? new Date(app.interviews[0].scheduledAt).toLocaleDateString('en-IN',{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'}) : ''}</p>
                  </div>
                  <div className="flex gap-1">
                    <button onClick={() => showToast('Joining interview link copied')} className="btn-icon text-brand-600"><Video size={15}/></button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <h3 className="font-display font-bold text-gray-900">Recent Applications</h3>
          <button onClick={() => setPage('recruiter-applications')} className="btn-ghost btn-sm flex items-center gap-1">View all <ChevronRight size={13}/></button>
        </div>
        <table className="table">
          <thead className="table-head"><tr>
            <th className="table-th">Candidate</th>
            <th className="table-th">Job</th>
            <th className="table-th">Match Score</th>
            <th className="table-th">ATS Score</th>
            <th className="table-th">Status</th>
            <th className="table-th">Quick Actions</th>
          </tr></thead>
          <tbody>
            {applications.slice(0,5).map(app => (
              <tr key={app.id} className="table-row">
                <td className="table-td"><div className="flex items-center gap-2.5"><Avatar name={app.candidateName} size="sm"/><div><p className="font-semibold text-sm">{app.candidateName}</p><p className="text-xs text-gray-400">{app.experience}y exp · ₹{app.currentCTC}→{app.expectedCTC}L</p></div></div></td>
                <td className="table-td"><p className="text-sm font-medium text-gray-800">{app.jobTitle}</p></td>
                <td className="table-td"><ScoreRing score={app.matchScore} size={40} label="Match"/></td>
                <td className="table-td"><ScoreRing score={app.atsScore} size={40} label="ATS"/></td>
                <td className="table-td"><StatusBadge status={app.status}/></td>
                <td className="table-td">
                  <div className="flex gap-1">
                    {app.status === 'applied' && <>
                      <button onClick={() => { showToast(`${app.candidateName} shortlisted!`); }} className="btn-sm btn-success flex items-center gap-1"><Check size={11}/>Shortlist</button>
                      <button onClick={() => showToast(`${app.candidateName} rejected`,'warning')} className="btn-sm btn-danger flex items-center gap-1"><X size={11}/>Reject</button>
                    </>}
                    <button onClick={() => { setSelectedId(app.id); setPage('application-detail'); }} className="btn-icon"><Eye size={14}/></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Post New Job Modal */}
      <Modal open={postJobOpen} onClose={() => setPostJobOpen(false)} title="" size="xl">
        <div className="-m-6">
          <div className="bg-gradient-to-r from-brand-600 to-brand-700 p-6 text-white rounded-t-xl">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <Briefcase size={28}/>
              </div>
              <div>
                <h2 className="text-2xl font-bold">Post New Job</h2>
                <p className="text-brand-200 text-sm">Create a new job posting to attract candidates</p>
              </div>
            </div>
          </div>

          <div className="p-6 space-y-6 max-h-[calc(100vh-300px)] overflow-y-auto">
            {/* Basic Information */}
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-4">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center text-white text-xs font-bold">1</div>
                Basic Information
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="form-label">Job Title *</label>
                  <input 
                    className={`form-input ${errors.title ? 'border-red-500 focus:ring-red-500' : ''}`} 
                    placeholder="e.g. Senior React Developer"
                    value={jobForm.title}
                    onChange={e => { setJobForm(p => ({...p, title: e.target.value})); setErrors(p => ({...p, title: ''})); }}
                  />
                  {errors.title && <p className="text-xs text-red-500 mt-1">{errors.title}</p>}
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="form-label">Department</label>
                    <select className="form-select" value={jobForm.department} onChange={e => setJobForm(p => ({...p, department: e.target.value}))}>
                      {DEPARTMENTS.map(d => <option key={d}>{d}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="form-label">Category</label>
                    <select className="form-select" value={jobForm.category} onChange={e => setJobForm(p => ({...p, category: e.target.value}))}>
                      {JOB_CATEGORIES.map(c => <option key={c}>{c}</option>)}
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="form-label">Job Type</label>
                    <select className="form-select" value={jobForm.type} onChange={e => setJobForm(p => ({...p, type: e.target.value}))}>
                      <option value="full_time">Full Time</option>
                      <option value="part_time">Part Time</option>
                      <option value="contract">Contract</option>
                      <option value="internship">Internship</option>
                      <option value="freelance">Freelance</option>
                    </select>
                  </div>
                  <div>
                    <label className="form-label">Priority</label>
                    <select className="form-select" value={jobForm.priority} onChange={e => setJobForm(p => ({...p, priority: e.target.value}))}>
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                      <option value="urgent">Urgent</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Location & Compensation */}
            <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 rounded-xl p-4">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <div className="w-6 h-6 bg-emerald-600 rounded-full flex items-center justify-center text-white text-xs font-bold">2</div>
                Location & Compensation
              </h3>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="form-label">Location</label>
                    <select className="form-select" value={jobForm.location} onChange={e => setJobForm(p => ({...p, location: e.target.value}))}>
                      {LOCATIONS_LIST.map(l => <option key={l}>{l}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="form-label">Number of Openings</label>
                    <input type="number" className="form-input" value={jobForm.openings} onChange={e => setJobForm(p => ({...p, openings: e.target.value}))}/>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="form-label">Min Salary (LPA)</label>
                    <input type="number" className="form-input" placeholder="e.g. 15" value={jobForm.salaryMin} onChange={e => setJobForm(p => ({...p, salaryMin: e.target.value}))}/>
                  </div>
                  <div>
                    <label className="form-label">Max Salary (LPA)</label>
                    <input type="number" className={`form-input ${errors.salaryMax ? 'border-red-500' : ''}`} placeholder="e.g. 30" value={jobForm.salaryMax} onChange={e => { setJobForm(p => ({...p, salaryMax: e.target.value})); setErrors(prev => ({...prev, salaryMax: ''})); }}/>
                    {errors.salaryMax && <p className="text-xs text-red-500 mt-1">{errors.salaryMax}</p>}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="form-label">Min Experience (years)</label>
                    <input type="number" className="form-input" placeholder="e.g. 3" value={jobForm.experienceMin} onChange={e => setJobForm(p => ({...p, experienceMin: e.target.value}))}/>
                  </div>
                  <div>
                    <label className="form-label">Max Experience (years)</label>
                    <input type="number" className={`form-input ${errors.experienceMax ? 'border-red-500' : ''}`} placeholder="e.g. 8" value={jobForm.experienceMax} onChange={e => { setJobForm(p => ({...p, experienceMax: e.target.value})); setErrors(prev => ({...prev, experienceMax: ''})); }}/>
                    {errors.experienceMax && <p className="text-xs text-red-500 mt-1">{errors.experienceMax}</p>}
                  </div>
                </div>
              </div>
            </div>

            {/* Job Description */}
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-xl p-4">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <div className="w-6 h-6 bg-purple-600 rounded-full flex items-center justify-center text-white text-xs font-bold">3</div>
                Job Description
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="form-label">Job Description *</label>
                  <textarea 
                    className={`form-input resize-none ${errors.description ? 'border-red-500' : ''}`} 
                    rows={4}
                    placeholder="Describe the role, team, and opportunities..."
                    value={jobForm.description}
                    onChange={e => { setJobForm(p => ({...p, description: e.target.value})); setErrors(prev => ({...prev, description: ''})); }}
                  />
                  {errors.description && <p className="text-xs text-red-500 mt-1">{errors.description}</p>}
                </div>
                <div>
                  <label className="form-label">Key Responsibilities (one per line)</label>
                  <textarea 
                    className="form-input resize-none" 
                    rows={4}
                    placeholder="Lead frontend development&#10;Mentor junior developers&#10;Collaborate with design team"
                    value={jobForm.responsibilities}
                    onChange={e => setJobForm(p => ({...p, responsibilities: e.target.value}))}
                  />
                </div>
                <div>
                  <label className="form-label">Requirements (one per line)</label>
                  <textarea 
                    className="form-input resize-none" 
                    rows={4}
                    placeholder="5+ years of React experience&#10;Strong TypeScript skills&#10;Experience with state management"
                    value={jobForm.requirements}
                    onChange={e => setJobForm(p => ({...p, requirements: e.target.value}))}
                  />
                </div>
              </div>
            </div>

            {/* Skills & Deadline */}
            <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-xl p-4">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <div className="w-6 h-6 bg-amber-600 rounded-full flex items-center justify-center text-white text-xs font-bold">4</div>
                Skills & Deadline
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="form-label">Required Skills (comma separated) *</label>
                  <input 
                    className={`form-input ${errors.skills ? 'border-red-500' : ''}`} 
                    placeholder="e.g. React, TypeScript, Node.js, AWS"
                    value={jobForm.skills}
                    onChange={e => { setJobForm(p => ({...p, skills: e.target.value})); setErrors(prev => ({...prev, skills: ''})); }}
                  />
                  {errors.skills && <p className="text-xs text-red-500 mt-1">{errors.skills}</p>}
                </div>
                <div>
                  <label className="form-label">Application Deadline</label>
                  <input 
                    type="date" 
                    className="form-input"
                    value={jobForm.deadline}
                    onChange={e => setJobForm(p => ({...p, deadline: e.target.value}))}
                  />
                </div>
              </div>
            </div>

            {/* AI Suggestion */}
            <div className="bg-gradient-to-r from-cyan-50 to-blue-50 border border-cyan-200 rounded-xl p-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-cyan-100 rounded-xl flex items-center justify-center text-cyan-600 flex-shrink-0">
                  <Sparkles size={20}/>
                </div>
                <div>
                  <p className="font-bold text-gray-900">AI Job Description Assistant</p>
                  <p className="text-sm text-gray-600 mt-1">Our AI can help optimize your job description for better candidate matching. The system will automatically analyze skills and suggest improvements.</p>
                </div>
              </div>
            </div>

            <Alert type="info" message="Once posted, your job will be visible to candidates and they can apply directly. You can edit or close the job anytime from the Jobs page."/>
          </div>

          <div className="flex justify-end gap-3 p-6 border-t bg-gray-50 rounded-b-xl">
            <button onClick={() => { setPostJobOpen(false); setErrors({}); }} className="btn-secondary">Cancel</button>
            <button onClick={() => { showToast('Job saved as draft'); setPostJobOpen(false); setErrors({}); }} className="btn-secondary">Save as Draft</button>
            <button onClick={handlePostJob} className="btn-primary flex items-center gap-2">
              <Briefcase size={16}/>Post Job Now
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
