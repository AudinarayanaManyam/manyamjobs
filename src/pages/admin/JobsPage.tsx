import { useState, useMemo, useCallback } from 'react';
import { Plus, MoreVertical, XCircle, Eye, Edit2, TrendingUp, MapPin, Clock, Calendar, Briefcase, DollarSign } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { DEPARTMENTS, JOB_CATEGORIES, LOCATIONS_LIST } from '../../data/mockData';
import { SearchInput, Select, StatusBadge, Avatar, ScoreRing, ProgressBar, Modal, Tabs, Dropdown, TagInput } from '../../components/ui';
import type { Job, JobStatus, JobType } from '../../types';

export function JobsPage() {
  const { jobs, setJobs, applications, showToast, setPage, setSelectedId } = useApp();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [catFilter, setCatFilter] = useState('');
  const [addOpen, setAddOpen] = useState(false);
  const [newJob, setNewJob] = useState<{ title: string; department: string; location: string; type: JobType; salaryMin: number; salaryMax: number; openings: number; experienceMin: number; experienceMax: number; priority: 'low' | 'medium' | 'high' | 'urgent'; deadline: string }>({ title:'', department:'Engineering', location:'Bangalore', type:'full_time' as JobType, salaryMin:10, salaryMax:20, openings:1, experienceMin:2, experienceMax:6, priority:'medium', deadline:'' });
  const [skills, setSkills] = useState<string[]>([]);

  const [viewJob, setViewJob] = useState<string|null>(null);
  const [editJob, setEditJob] = useState<string|null>(null);
  const [jobTab, setJobTab] = useState('applications');
  const [editForm, setEditForm] = useState<Partial<Job>>({});

  const filtered = useMemo(() => {
    const searchLower = search.toLowerCase();
    return jobs.filter(j => {
      if (searchLower && !j.title.toLowerCase().includes(searchLower) && !j.companyName.toLowerCase().includes(searchLower)) return false;
      if (statusFilter && j.status !== statusFilter) return false;
      if (catFilter && j.category !== catFilter) return false;
      return true;
    });
  }, [jobs, search, statusFilter, catFilter]);

  const selectedJob = useMemo(() => jobs.find(j => j.id === viewJob), [jobs, viewJob]);
  const jobApplications = useMemo(() => viewJob ? applications.filter(a => a.jobId === viewJob) : [], [applications, viewJob]);
  const editJobData = useMemo(() => jobs.find(j => j.id === editJob), [jobs, editJob]);

  const statusStats = useMemo(() => ({
    active: jobs.filter(j => j.status === 'active').length,
    paused: jobs.filter(j => j.status === 'paused').length,
    filled: jobs.filter(j => j.status === 'filled').length,
    closed: jobs.filter(j => j.status === 'closed').length,
    urgent: jobs.filter(j => j.priority === 'urgent').length,
  }), [jobs]);

  const handleSearch = useCallback((v: string) => setSearch(v), []);
  const handleFilter = useCallback((setter: (v: string) => void) => (v: string) => setter(v), []);
  const handleClear = useCallback(() => { setSearch(''); setStatusFilter(''); setCatFilter(''); }, []);

  const postJob = useCallback(() => {
    const job: Job = { 
      ...newJob, 
      id:`j${Date.now()}-${Math.random().toString(36).substr(2, 9)}`, 
      companyId:'c1', 
      companyName:'TechCorp India', 
      recruiterId:'r1', 
      recruiterName:'Priya Nair', 
      status:'active' as JobStatus, 
      isRemote:false, 
      description:'', 
      responsibilities:[], 
      requirements:[], 
      niceToHave:[], 
      skillsRequired:skills, 
      filledCount:0, 
      targetHires:newJob.openings, 
      createdAt:new Date().toISOString(), 
      updatedAt:new Date().toISOString(), 
      applicantsCount:0, 
      shortlistedCount:0, 
      category:newJob.department 
    };
    setJobs(prev => [job, ...prev]);
    setAddOpen(false);
    showToast('Job posted successfully!');
  }, [newJob, skills, setJobs, showToast]);

  const updateJobStatus = useCallback((jobId: string, newStatus: JobStatus) => {
    setJobs(prev => prev.map(j => j.id === jobId ? { ...j, status: newStatus } : j));
    showToast(`Job ${newStatus === 'paused' ? 'paused' : newStatus === 'closed' ? 'closed' : newStatus === 'active' ? 'resumed' : 'updated'}`);
  }, [setJobs, showToast]);

  const saveEditJob = useCallback(() => {
    setJobs(prev => prev.map(j => j.id === editJob ? { ...j, ...editForm, updatedAt: new Date().toISOString() } : j));
    setEditJob(null);
    showToast('Job updated successfully!');
  }, [editJob, editForm, setJobs, showToast]);

  const statusOpts = [{value:'active',label:'Active'},{value:'paused',label:'Paused'},{value:'closed',label:'Closed'},{value:'draft',label:'Draft'},{value:'filled',label:'Filled'}];
  const catOpts = JOB_CATEGORIES.map(c => ({value:c,label:c}));

  return (
    <div className="space-y-5">
      <div className="page-header">
        <div><h1 className="page-title">Job Postings</h1><p className="page-subtitle">{jobs.length.toLocaleString()} total · {statusStats.active} active</p></div>
        <button onClick={() => setAddOpen(true)} className="btn-primary flex items-center gap-2"><Plus size={15}/>Post New Job</button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          {label:'Active',v:statusStats.active,c:'badge-green'},
          {label:'Paused',v:statusStats.paused,c:'badge-yellow'},
          {label:'Filled',v:statusStats.filled,c:'badge-blue'},
          {label:'Closed',v:statusStats.closed,c:'badge-gray'},
          {label:'Urgent',v:statusStats.urgent,c:'badge-red'}
        ].map(s => (
          <div key={s.label} className="card p-3 text-center cursor-pointer hover:border-brand-200" onClick={() => setStatusFilter(s.label.toLowerCase()==='urgent'?'':s.label.toLowerCase())}>
            <p className="font-display font-bold text-2xl text-gray-900">{s.v}</p>
            <span className={s.c + ' mt-1'}>{s.label}</span>
          </div>
        ))}
      </div>

      <div className="card p-4 flex flex-wrap gap-3">
        <SearchInput value={search} onChange={handleSearch} placeholder="Search jobs, companies..." className="flex-1 min-w-48" debounceMs={300}/>
        <Select value={statusFilter} onChange={handleFilter(setStatusFilter)} options={statusOpts} placeholder="All Status" className="min-w-32"/>
        <Select value={catFilter} onChange={handleFilter(setCatFilter)} options={catOpts} placeholder="All Categories" className="min-w-36"/>
        {(search||statusFilter||catFilter)&&<button onClick={handleClear} className="btn-ghost btn-sm text-red-500">Clear</button>}
      </div>

      <div className="table-container">
        <table className="table">
          <thead className="table-head"><tr>
            <th className="table-th">Job Title</th>
            <th className="table-th">Company & Recruiter</th>
            <th className="table-th">Details</th>
            <th className="table-th">Progress</th>
            <th className="table-th">Applicants</th>
            <th className="table-th">Priority</th>
            <th className="table-th">Status</th>
            <th className="table-th">Actions</th>
          </tr></thead>
          <tbody>
            {filtered.map(job => (
              <tr key={job.id} className="table-row">
                <td className="table-td">
                  <p className="font-semibold text-gray-900">{job.title}</p>
                  <p className="text-xs text-gray-400">{job.department} · {job.location}</p>
                  <p className="text-xs text-gray-400">{job.type.replace('_',' ')} · ₹{job.salaryMin}–{job.salaryMax}L</p>
                </td>
                <td className="table-td">
                  <p className="text-sm font-medium text-gray-800">{job.companyName}</p>
                  <p className="text-xs text-gray-400">{job.recruiterName}</p>
                </td>
                <td className="table-td">
                  <p className="text-xs text-gray-600">{job.experienceMin}–{job.experienceMax} yrs exp</p>
                  <p className="text-xs text-gray-600">{job.openings} openings</p>
                  <p className="text-xs text-gray-400">Deadline: {job.deadline}</p>
                </td>
                <td className="table-td min-w-[120px]">
                  <div className="flex justify-between text-xs mb-1"><span>Filled</span><span className="font-bold">{job.filledCount}/{job.openings}</span></div>
                  <ProgressBar value={job.filledCount} max={job.openings} color="bg-emerald-500"/>
                </td>
                <td className="table-td">
                  <p className="font-bold text-gray-900">{job.applicantsCount}</p>
                  <p className="text-xs text-gray-400">{job.shortlistedCount} shortlisted</p>
                </td>
                <td className="table-td"><StatusBadge status={job.priority}/></td>
                <td className="table-td"><StatusBadge status={job.status}/></td>
                <td className="table-td">
                  <Dropdown align="right" trigger={<button className="btn-icon"><MoreVertical size={15}/></button>} items={[
                    {label:'View Applications',icon:<Eye size={13}/>,onClick:()=>setViewJob(job.id)},
                    {label:'Edit Job',icon:<Edit2 size={13}/>,onClick:()=>{ setEditForm(job); setEditJob(job.id); }},
                    {label:job.status==='paused'?'Resume Job':'Pause Job',icon:<XCircle size={13}/>,onClick:()=>updateJobStatus(job.id, job.status==='paused'?'active':'paused')},
                    {label:'Close Job',icon:<XCircle size={13}/>,onClick:()=>updateJobStatus(job.id,'closed'),danger:true},
                  ]}/>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Post New Job" size="lg"
        footer={<div className="flex justify-end gap-3"><button onClick={() => setAddOpen(false)} className="btn-secondary">Cancel</button><button onClick={postJob} className="btn-primary">Post Job</button></div>}>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2"><label className="form-label">Job Title *</label><input value={newJob.title} onChange={e=>setNewJob(p=>({...p,title:e.target.value}))} className="form-input" placeholder="e.g. Senior React Developer"/></div>
            <div><label className="form-label">Department</label><select value={newJob.department} onChange={e=>setNewJob(p=>({...p,department:e.target.value}))} className="form-select">{DEPARTMENTS.map(d=><option key={d}>{d}</option>)}</select></div>
            <div><label className="form-label">Location</label><select value={newJob.location} onChange={e=>setNewJob(p=>({...p,location:e.target.value}))} className="form-select">{LOCATIONS_LIST.map(l=><option key={l}>{l}</option>)}</select></div>
            <div><label className="form-label">Job Type</label><select value={newJob.type} onChange={e=>setNewJob(p=>({...p,type:e.target.value as JobType}))} className="form-select"><option value="full_time">Full Time</option><option value="part_time">Part Time</option><option value="contract">Contract</option><option value="internship">Internship</option></select></div>
            <div><label className="form-label">Priority</label><select value={newJob.priority} onChange={e=>setNewJob(p=>({...p,priority:e.target.value as 'low'|'medium'|'high'|'urgent'}))} className="form-select"><option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option><option value="urgent">Urgent</option></select></div>
            <div><label className="form-label">Min Salary (LPA)</label><input type="number" value={newJob.salaryMin} onChange={e=>setNewJob(p=>({...p,salaryMin:+e.target.value}))} className="form-input"/></div>
            <div><label className="form-label">Max Salary (LPA)</label><input type="number" value={newJob.salaryMax} onChange={e=>setNewJob(p=>({...p,salaryMax:+e.target.value}))} className="form-input"/></div>
            <div><label className="form-label">Min Experience (yrs)</label><input type="number" value={newJob.experienceMin} onChange={e=>setNewJob(p=>({...p,experienceMin:+e.target.value}))} className="form-input"/></div>
            <div><label className="form-label">Max Experience (yrs)</label><input type="number" value={newJob.experienceMax} onChange={e=>setNewJob(p=>({...p,experienceMax:+e.target.value}))} className="form-input"/></div>
            <div><label className="form-label">Openings</label><input type="number" value={newJob.openings} onChange={e=>setNewJob(p=>({...p,openings:+e.target.value}))} className="form-input"/></div>
            <div><label className="form-label">Application Deadline</label><input type="date" value={newJob.deadline} onChange={e=>setNewJob(p=>({...p,deadline:e.target.value}))} className="form-input"/></div>
            <div className="col-span-2"><label className="form-label">Required Skills</label><TagInput tags={skills} onChange={setSkills} placeholder="Add skill and press Enter..."/></div>
          </div>
        </div>
      </Modal>

      <Modal open={!!viewJob} onClose={() => { setViewJob(null); setJobTab('applications'); }} title="" size="xl">
        {selectedJob && (
          <div>
            <div className="bg-gradient-to-r from-brand-600 to-brand-700 -m-6 mb-6 p-6 text-white rounded-t-xl">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-2xl font-bold">{selectedJob.title}</h2>
                  <p className="text-brand-100 text-lg mt-1">{selectedJob.companyName}</p>
                  <div className="flex flex-wrap gap-4 mt-3 text-sm text-brand-100">
                    <span className="flex items-center gap-1"><MapPin size={14}/>{selectedJob.location}</span>
                    <span className="flex items-center gap-1"><Briefcase size={14}/>{selectedJob.experienceMin}-{selectedJob.experienceMax} years</span>
                    <span className="flex items-center gap-1"><DollarSign size={14}/>₹{selectedJob.salaryMin}-{selectedJob.salaryMax} LPA</span>
                    <span className="flex items-center gap-1"><Clock size={14}/>{selectedJob.type.replace('_',' ')}</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <StatusBadge status={selectedJob.priority}/>
                  <StatusBadge status={selectedJob.status}/>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-4 mb-6">
              <div className="bg-blue-50 rounded-xl p-4 text-center border border-blue-100">
                <p className="text-2xl font-bold text-blue-600">{selectedJob.applicantsCount}</p>
                <p className="text-xs text-blue-600 font-medium">Applicants</p>
              </div>
              <div className="bg-purple-50 rounded-xl p-4 text-center border border-purple-100">
                <p className="text-2xl font-bold text-purple-600">{selectedJob.shortlistedCount}</p>
                <p className="text-xs text-purple-600 font-medium">Shortlisted</p>
              </div>
              <div className="bg-emerald-50 rounded-xl p-4 text-center border border-emerald-100">
                <p className="text-2xl font-bold text-emerald-600">{selectedJob.filledCount}/{selectedJob.openings}</p>
                <p className="text-xs text-emerald-600 font-medium">Positions Filled</p>
              </div>
              <div className="bg-amber-50 rounded-xl p-4 text-center border border-amber-100">
                <p className="text-2xl font-bold text-amber-600">{selectedJob.skillsRequired.length}</p>
                <p className="text-xs text-amber-600 font-medium">Skills Required</p>
              </div>
            </div>

            <Tabs tabs={[
              {id:'applications',label:`Applications (${jobApplications.length})`},
              {id:'details',label:'Job Details'},
              {id:'analytics',label:'Analytics'}
            ]} activeTab={jobTab} onChange={setJobTab}/>

            <div className="mt-6 max-h-[400px] overflow-y-auto pr-2">
              {jobTab === 'applications' && (
                <div className="space-y-3">
                  {jobApplications.length === 0 ? (
                    <div className="text-center py-12">
                      <div className="text-5xl mb-4">📋</div>
                      <h3 className="font-bold text-gray-900 text-lg">No applications yet</h3>
                      <p className="text-gray-500 mt-2">Applications will appear here when candidates apply</p>
                    </div>
                  ) : jobApplications.map(app => (
                    <div key={app.id} className="p-4 border border-gray-200 rounded-xl hover:border-brand-200 transition-all">
                      <div className="flex items-center gap-4">
                        <Avatar name={app.candidateName} size="md"/>
                        <div className="flex-1">
                          <h4 className="font-bold text-gray-900">{app.candidateName}</h4>
                          <p className="text-sm text-gray-500">{app.experience}y experience · ₹{app.currentCTC}L → ₹{app.expectedCTC}L</p>
                          <div className="flex gap-2 mt-1">
                            {app.tags.slice(0,3).map(t => <span key={t} className="text-[10px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{t}</span>)}
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <ScoreRing score={app.matchScore} size={40} label="Match"/>
                          <ScoreRing score={app.atsScore} size={40} label="ATS"/>
                        </div>
                        <StatusBadge status={app.status}/>
                        <button onClick={() => { setViewJob(null); setSelectedId(app.id); setPage('application-detail'); }} className="btn-secondary btn-sm">View</button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {jobTab === 'details' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="font-bold text-gray-900 mb-3">Job Requirements</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-gray-50 rounded-xl p-4">
                        <p className="text-xs text-gray-500 mb-1">Department</p>
                        <p className="font-semibold text-gray-900">{selectedJob.department}</p>
                      </div>
                      <div className="bg-gray-50 rounded-xl p-4">
                        <p className="text-xs text-gray-500 mb-1">Work Type</p>
                        <p className="font-semibold text-gray-900">{selectedJob.isRemote ? 'Remote Allowed' : 'On-site'}</p>
                      </div>
                      <div className="bg-gray-50 rounded-xl p-4">
                        <p className="text-xs text-gray-500 mb-1">Openings</p>
                        <p className="font-semibold text-gray-900">{selectedJob.openings} positions</p>
                      </div>
                      <div className="bg-gray-50 rounded-xl p-4">
                        <p className="text-xs text-gray-500 mb-1">Deadline</p>
                        <p className="font-semibold text-gray-900">{selectedJob.deadline}</p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900 mb-3">Required Skills</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedJob.skillsRequired.map(s => (
                        <span key={s} className="px-3 py-1.5 bg-brand-50 text-brand-700 border border-brand-200 rounded-full text-sm font-medium">{s}</span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900 mb-3">Hiring Progress</h3>
                    <div className="bg-gray-50 rounded-xl p-4">
                      <div className="flex justify-between mb-2">
                        <span className="text-sm text-gray-600">Progress</span>
                        <span className="font-bold text-gray-900">{Math.round((selectedJob.filledCount/selectedJob.openings)*100)}%</span>
                      </div>
                      <ProgressBar value={selectedJob.filledCount} max={selectedJob.openings} color="bg-emerald-500"/>
                      <p className="text-xs text-gray-500 mt-2">{selectedJob.filledCount} of {selectedJob.openings} positions filled</p>
                    </div>
                  </div>
                </div>
              )}

              {jobTab === 'analytics' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4 border border-blue-200">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center text-white"><TrendingUp size={20}/></div>
                        <div>
                          <p className="text-xs text-blue-600">Conversion Rate</p>
                          <p className="text-2xl font-bold text-blue-700">{selectedJob.applicantsCount > 0 ? Math.round((selectedJob.shortlistedCount/selectedJob.applicantsCount)*100) : 0}%</p>
                        </div>
                      </div>
                      <p className="text-xs text-blue-600">Of applicants get shortlisted</p>
                    </div>
                    <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-4 border border-purple-200">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center text-white"><Calendar size={20}/></div>
                        <div>
                          <p className="text-xs text-purple-600">Days Active</p>
                          <p className="text-2xl font-bold text-purple-700">{Math.floor((new Date().getTime() - new Date(selectedJob.createdAt).getTime()) / (1000 * 60 * 60 * 24))}</p>
                        </div>
                      </div>
                      <p className="text-xs text-purple-600">Since posting</p>
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-xl p-4">
                    <h4 className="font-bold text-gray-900 mb-4">Application Funnel</h4>
                    <div className="space-y-3">
                      {[
                        {label:'Total Applications', value:selectedJob.applicantsCount, color:'bg-blue-500', pct:100},
                        {label:'Under Review', value:Math.max(0, selectedJob.applicantsCount - selectedJob.shortlistedCount), color:'bg-amber-500', pct:selectedJob.applicantsCount > 0 ? ((selectedJob.applicantsCount - selectedJob.shortlistedCount)/selectedJob.applicantsCount)*100 : 0},
                        {label:'Shortlisted', value:selectedJob.shortlistedCount, color:'bg-purple-500', pct:selectedJob.applicantsCount > 0 ? (selectedJob.shortlistedCount/selectedJob.applicantsCount)*100 : 0},
                        {label:'Hired', value:selectedJob.filledCount, color:'bg-emerald-500', pct:selectedJob.applicantsCount > 0 ? (selectedJob.filledCount/selectedJob.applicantsCount)*100 : 0},
                      ].map(item => (
                        <div key={item.label} className="flex items-center gap-3">
                          <div className="w-28 text-sm text-gray-600">{item.label}</div>
                          <div className="flex-1 bg-gray-200 rounded-full h-6 overflow-hidden">
                            <div className={`${item.color} h-full rounded-full flex items-center justify-end pr-2`} style={{width:`${item.pct}%`}}>
                              <span className="text-xs font-bold text-white">{item.value}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="flex justify-end gap-3 mt-6 pt-4 border-t">
              <button onClick={() => setViewJob(null)} className="btn-secondary">Close</button>
              <button onClick={() => { setViewJob(null); setEditForm(selectedJob); setEditJob(selectedJob.id); }} className="btn-primary flex items-center gap-2"><Edit2 size={15}/>Edit Job</button>
            </div>
          </div>
        )}
      </Modal>

      <Modal open={!!editJob} onClose={() => setEditJob(null)} title="Edit Job" size="lg"
        footer={<div className="flex justify-end gap-3"><button onClick={() => setEditJob(null)} className="btn-secondary">Cancel</button><button onClick={saveEditJob} className="btn-primary">Save Changes</button></div>}>
        {editJobData && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2"><label className="form-label">Job Title</label><input value={editForm.title || ''} onChange={e=>setEditForm(p=>({...p,title:e.target.value}))} className="form-input"/></div>
              <div><label className="form-label">Department</label><select value={editForm.department || ''} onChange={e=>setEditForm(p=>({...p,department:e.target.value}))} className="form-select">{DEPARTMENTS.map(d=><option key={d}>{d}</option>)}</select></div>
              <div><label className="form-label">Location</label><select value={editForm.location || ''} onChange={e=>setEditForm(p=>({...p,location:e.target.value}))} className="form-select">{LOCATIONS_LIST.map(l=><option key={l}>{l}</option>)}</select></div>
              <div><label className="form-label">Job Type</label><select value={editForm.type || ''} onChange={e=>setEditForm(p=>({...p,type:e.target.value as JobType}))} className="form-select"><option value="full_time">Full Time</option><option value="part_time">Part Time</option><option value="contract">Contract</option><option value="internship">Internship</option></select></div>
              <div><label className="form-label">Priority</label><select value={editForm.priority || ''} onChange={e=>setEditForm(p=>({...p,priority:e.target.value as 'low'|'medium'|'high'|'urgent'}))} className="form-select"><option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option><option value="urgent">Urgent</option></select></div>
              <div><label className="form-label">Status</label><select value={editForm.status || ''} onChange={e=>setEditForm(p=>({...p,status:e.target.value as JobStatus}))} className="form-select"><option value="active">Active</option><option value="paused">Paused</option><option value="closed">Closed</option><option value="draft">Draft</option></select></div>
              <div><label className="form-label">Openings</label><input type="number" value={editForm.openings || 0} onChange={e=>setEditForm(p=>({...p,openings:+e.target.value}))} className="form-input"/></div>
              <div><label className="form-label">Min Salary (LPA)</label><input type="number" value={editForm.salaryMin || 0} onChange={e=>setEditForm(p=>({...p,salaryMin:+e.target.value}))} className="form-input"/></div>
              <div><label className="form-label">Max Salary (LPA)</label><input type="number" value={editForm.salaryMax || 0} onChange={e=>setEditForm(p=>({...p,salaryMax:+e.target.value}))} className="form-input"/></div>
              <div><label className="form-label">Min Experience (yrs)</label><input type="number" value={editForm.experienceMin || 0} onChange={e=>setEditForm(p=>({...p,experienceMin:+e.target.value}))} className="form-input"/></div>
              <div><label className="form-label">Max Experience (yrs)</label><input type="number" value={editForm.experienceMax || 0} onChange={e=>setEditForm(p=>({...p,experienceMax:+e.target.value}))} className="form-input"/></div>
              <div><label className="form-label">Application Deadline</label><input type="date" value={editForm.deadline || ''} onChange={e=>setEditForm(p=>({...p,deadline:e.target.value}))} className="form-input"/></div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
