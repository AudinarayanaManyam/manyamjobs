import { useState } from 'react';
import { Plus, MoreVertical, XCircle, Eye, Edit2, Star, TrendingUp, Target, Mail, Calendar, Video, Phone, Briefcase as BriefcaseIcon, Building2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { RECRUITERS, COMPANIES, DEPARTMENTS } from '../../data/mockData';
import { SearchInput, StatusBadge, Avatar, ScoreRing, StatCard, ProgressBar, Modal, Tabs, Dropdown, Alert } from '../../components/ui';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import type { Recruiter } from '../../types';

export function RecruitersPage() {
  const { showToast } = useApp();
  const [search, setSearch] = useState('');
  const [addOpen, setAddOpen] = useState(false);
  const [coachOpen, setCoachOpen] = useState<string|null>(null);
  const [viewRecruiter, setViewRecruiter] = useState<string|null>(null);
  const [editRecruiter, setEditRecruiter] = useState<string|null>(null);
  const [setTarget, setSetTarget] = useState<string|null>(null);
  const [recruiterTab, setRecruiterTab] = useState('profile');
  const [recruiterForm, setRecruiterForm] = useState<Partial<Recruiter>>({});
  const [targetForm, setTargetForm] = useState({ monthly: 10, quarterly: 30, yearly: 100 });

  const filtered = RECRUITERS.filter(r => !search || r.name.toLowerCase().includes(search.toLowerCase()) || r.companyName.toLowerCase().includes(search.toLowerCase()));
  const selectedRecruiter = RECRUITERS.find(r => r.id === viewRecruiter);
  const editRecruiterData = RECRUITERS.find(r => r.id === editRecruiter);
  const targetRecruiter = RECRUITERS.find(r => r.id === setTarget);

  const avgScore = Math.round(RECRUITERS.reduce((s,r) => s+r.performanceScore,0)/RECRUITERS.length);
  const perfData = RECRUITERS.map(r => ({name:r.name.split(' ')[0],score:r.performanceScore,hired:r.selectedCount,target:r.hiringTarget}));

  const monthlyTrend = [
    {month:'Week 1',performance:65},{month:'Week 2',performance:72},{month:'Week 3',performance:68},
    {month:'Week 4',performance:78},{month:'Week 5',performance:82},{month:'Week 6',performance:87},
  ];

  const handleDeactivate = () => {
    showToast('Recruiter deactivated', 'warning');
  };

  const handleSetTarget = () => {
    setSetTarget(null);
    showToast('Hiring targets updated!');
  };

  const handleSaveEdit = () => {
    setEditRecruiter(null);
    showToast('Recruiter details updated!');
  };

  return (
    <div className="space-y-5">
      <div className="page-header">
        <div><h1 className="page-title">Recruiters</h1><p className="page-subtitle">{RECRUITERS.length} recruiters across {COMPANIES.length} companies</p></div>
        <button onClick={() => setAddOpen(true)} className="btn-primary flex items-center gap-2"><Plus size={15}/>Add Recruiter</button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Recruiters" value={RECRUITERS.length} icon="👤" color="brand"/>
        <StatCard title="Avg Performance" value={`${avgScore}%`} icon="📊" color="green" trend={{value:5,label:'vs last month'}}/>
        <StatCard title="Total Hired" value={RECRUITERS.reduce((s,r)=>s+r.selectedCount,0)} icon="🎯" color="purple"/>
        <StatCard title="Active Recruiters" value={RECRUITERS.filter(r=>r.isActive).length} icon="✅" color="green"/>
      </div>

      <div className="card p-5">
        <h3 className="font-display font-bold text-gray-900 mb-4">Recruiter Performance Overview</h3>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={perfData} barGap={4}>
            <XAxis dataKey="name" tick={{fontSize:12}} axisLine={false} tickLine={false}/>
            <YAxis tick={{fontSize:12}} axisLine={false} tickLine={false}/>
            <Tooltip contentStyle={{borderRadius:'12px',border:'1px solid #e5e7eb',fontSize:'12px'}}/>
            <Bar dataKey="score" fill="#6378f1" radius={[6,6,0,0]} name="Performance %"/>
            <Bar dataKey="hired" fill="#10b981" radius={[6,6,0,0]} name="Hired"/>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="card p-4"><SearchInput value={search} onChange={setSearch} placeholder="Search recruiters..."/></div>

      <div className="table-container">
        <table className="table">
          <thead className="table-head"><tr>
            <th className="table-th">Recruiter</th>
            <th className="table-th">Company & Role</th>
            <th className="table-th">Jobs Posted</th>
            <th className="table-th">Hiring Progress</th>
            <th className="table-th">Performance</th>
            <th className="table-th">Status</th>
            <th className="table-th">Actions</th>
          </tr></thead>
          <tbody>
            {filtered.map(r => (
              <tr key={r.id} className="table-row">
                <td className="table-td">
                  <div className="flex items-center gap-2.5">
                    <Avatar name={r.name} size="sm"/>
                    <div><p className="font-semibold text-sm text-gray-900">{r.name}</p><p className="text-xs text-gray-400">{r.email}</p></div>
                  </div>
                </td>
                <td className="table-td">
                  <p className="text-sm font-medium text-gray-800">{r.companyName}</p>
                  <p className="text-xs text-gray-400">{r.designation} · {r.department}</p>
                </td>
                <td className="table-td">
                  <p className="font-bold text-gray-900">{r.jobsPosted}</p>
                  <p className="text-xs text-gray-400">{r.totalApplications} applications</p>
                </td>
                <td className="table-td min-w-[140px]">
                  <div className="flex justify-between text-xs mb-1"><span className="text-gray-500">Hires</span><span className="font-bold">{r.hiringAchieved}/{r.hiringTarget}</span></div>
                  <ProgressBar value={r.hiringAchieved} max={r.hiringTarget} color={r.hiringAchieved>=r.hiringTarget?'bg-emerald-500':'bg-brand-500'}/>
                </td>
                <td className="table-td">
                  <div className="flex items-center gap-2">
                    <ScoreRing score={r.performanceScore} size={40}/>
                    <div className="text-xs text-gray-500">
                      <p>✅ {r.selectedCount} hired</p>
                      <p>❌ {r.rejectedCount} rejected</p>
                    </div>
                  </div>
                </td>
                <td className="table-td"><StatusBadge status={r.isActive?'active':'closed'}/></td>
                <td className="table-td">
                  <div className="flex gap-1">
                    <button onClick={() => setCoachOpen(r.id)} className="btn-icon" title="Schedule coaching"><Star size={15}/></button>
                    <button onClick={() => showToast(`Email sent to ${r.name}`,'success')} className="btn-icon"><Mail size={15}/></button>
                    <Dropdown align="right" trigger={<button className="btn-icon"><MoreVertical size={15}/></button>} items={[
                      {label:'View Profile',icon:<Eye size={13}/>,onClick:()=>{ setViewRecruiter(r.id); }},
                      {label:'Edit Details',icon:<Edit2 size={13}/>,onClick:()=>{ setRecruiterForm(r); setEditRecruiter(r.id); }},
                      {label:'Set Target',icon:<Target size={13}/>,onClick:()=>{ setTargetForm({ monthly: r.hiringTarget, quarterly: r.hiringTarget * 3, yearly: r.hiringTarget * 12 }); setSetTarget(r.id); }},
                      {label:'Deactivate',icon:<XCircle size={13}/>,onClick:()=>handleDeactivate(),danger:true},
                    ]}/>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add New Recruiter Modal */}
      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Add New Recruiter" size="md"
        footer={<div className="flex justify-end gap-3"><button onClick={() => setAddOpen(false)} className="btn-secondary">Cancel</button><button onClick={() => { setAddOpen(false); showToast('Recruiter added successfully!'); }} className="btn-primary">Add Recruiter</button></div>}>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div><label className="form-label">Full Name</label><input className="form-input" placeholder="John Doe"/></div>
            <div><label className="form-label">Email</label><input type="email" className="form-input" placeholder="john@company.com"/></div>
            <div><label className="form-label">Phone</label><input className="form-input" placeholder="+91 98765 43210"/></div>
            <div><label className="form-label">Company</label><select className="form-select">{COMPANIES.map(c => <option key={c.id}>{c.name}</option>)}</select></div>
            <div><label className="form-label">Department</label><select className="form-select">{DEPARTMENTS.map(d => <option key={d}>{d}</option>)}</select></div>
            <div><label className="form-label">Designation</label><input className="form-input" placeholder="Senior HR Manager"/></div>
            <div><label className="form-label">Hiring Target (Monthly)</label><input type="number" className="form-input" defaultValue={10}/></div>
          </div>
        </div>
      </Modal>

      {/* Schedule Coaching Modal */}
      <Modal open={!!coachOpen} onClose={() => setCoachOpen(null)} title="Schedule Coaching Session" size="md"
        footer={<div className="flex justify-end gap-3"><button onClick={() => setCoachOpen(null)} className="btn-secondary">Cancel</button><button onClick={() => { setCoachOpen(null); showToast('Coaching session scheduled!'); }} className="btn-primary flex items-center gap-2"><Calendar size={14}/>Schedule Session</button></div>}>
        <div className="space-y-4">
          <Alert type="info" message="Based on AI analysis, this recruiter needs support with candidate shortlisting efficiency and interview-to-hire conversion rates."/>
          <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-xl p-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center text-2xl">⭐</div>
              <div>
                <p className="font-bold text-gray-900">AI Coaching Recommendation</p>
                <p className="text-sm text-gray-600 mt-1">Focus on improving candidate screening accuracy by 15%</p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="form-label">Session Date & Time</label><input type="datetime-local" className="form-input"/></div>
            <div><label className="form-label">Duration</label><select className="form-select"><option>30 minutes</option><option>45 minutes</option><option>60 minutes</option></select></div>
          </div>
          <div><label className="form-label">Focus Areas</label><select className="form-select"><option>Candidate Assessment</option><option>Shortlisting Strategy</option><option>Interview Techniques</option><option>Performance Improvement</option><option>Sourcing Best Practices</option></select></div>
          <div><label className="form-label">Session Type</label>
            <div className="flex gap-3 mt-2">
              <label className="flex items-center gap-2 cursor-pointer"><input type="radio" name="sessionType" defaultChecked className="accent-brand-600"/><Video size={16}/> Video Call</label>
              <label className="flex items-center gap-2 cursor-pointer"><input type="radio" name="sessionType" className="accent-brand-600"/><Phone size={16}/> Phone Call</label>
            </div>
          </div>
          <div><label className="form-label">Notes for Coach</label><textarea className="form-input resize-none" rows={3} placeholder="Specific areas to focus on..."/></div>
        </div>
      </Modal>

      {/* View Recruiter Profile Modal */}
      <Modal open={!!viewRecruiter} onClose={() => { setViewRecruiter(null); setRecruiterTab('profile'); }} title="" size="xl">
        {selectedRecruiter && (
          <div>
            <div className="bg-gradient-to-r from-brand-600 to-brand-800 -m-6 mb-6 p-6 text-white rounded-t-xl">
              <div className="flex items-start gap-5">
                <Avatar name={selectedRecruiter.name} size="xl"/>
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <h2 className="text-2xl font-bold">{selectedRecruiter.name}</h2>
                      <p className="text-brand-100 text-lg mt-1">{selectedRecruiter.designation}</p>
                      <div className="flex flex-wrap gap-4 mt-3 text-sm text-brand-100">
                        <span className="flex items-center gap-1"><Building2 size={14}/>{selectedRecruiter.companyName}</span>
                        <span className="flex items-center gap-1"><BriefcaseIcon size={14}/>{selectedRecruiter.department}</span>
                        <span className="flex items-center gap-1"><Mail size={14}/>{selectedRecruiter.email}</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${selectedRecruiter.isActive ? 'bg-emerald-500/20 text-emerald-300' : 'bg-red-500/20 text-red-300'}`}>
                        {selectedRecruiter.isActive ? '● Active' : '○ Inactive'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-4 mb-6">
              <div className="bg-blue-50 rounded-xl p-4 text-center border border-blue-100">
                <p className="text-2xl font-bold text-blue-600">{selectedRecruiter.jobsPosted}</p>
                <p className="text-xs text-blue-600 font-medium">Jobs Posted</p>
              </div>
              <div className="bg-purple-50 rounded-xl p-4 text-center border border-purple-100">
                <p className="text-2xl font-bold text-purple-600">{selectedRecruiter.totalApplications}</p>
                <p className="text-xs text-purple-600 font-medium">Applications</p>
              </div>
              <div className="bg-emerald-50 rounded-xl p-4 text-center border border-emerald-100">
                <p className="text-2xl font-bold text-emerald-600">{selectedRecruiter.selectedCount}</p>
                <p className="text-xs text-emerald-600 font-medium">Hired</p>
              </div>
              <div className="bg-amber-50 rounded-xl p-4 text-center border border-amber-100">
                <p className="text-2xl font-bold text-amber-600">{selectedRecruiter.performanceScore}%</p>
                <p className="text-xs text-amber-600 font-medium">Performance</p>
              </div>
            </div>

            <Tabs tabs={[
              {id:'profile',label:'Profile'},
              {id:'performance',label:'Performance'},
              {id:'history',label:'Activity History'}
            ]} activeTab={recruiterTab} onChange={setRecruiterTab}/>

            <div className="mt-6 max-h-[350px] overflow-y-auto pr-2">
              {recruiterTab === 'profile' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                      <div className="w-12 h-12 bg-brand-100 rounded-xl flex items-center justify-center text-brand-600 flex-shrink-0"><Mail size={22}/></div>
                      <div><p className="text-xs text-gray-500">Email</p><p className="text-sm font-medium text-gray-900">{selectedRecruiter.email}</p></div>
                    </div>
                    <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                      <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-green-600 flex-shrink-0"><Phone size={22}/></div>
                      <div><p className="text-xs text-gray-500">Phone</p><p className="text-sm font-medium text-gray-900">{selectedRecruiter.phone}</p></div>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900 mb-3">Hiring Progress</h3>
                    <div className="bg-gray-50 rounded-xl p-4">
                      <div className="flex justify-between mb-2">
                        <span className="text-sm text-gray-600">Target Achievement</span>
                        <span className="font-bold text-gray-900">{selectedRecruiter.hiringAchieved}/{selectedRecruiter.hiringTarget}</span>
                      </div>
                      <ProgressBar value={selectedRecruiter.hiringAchieved} max={selectedRecruiter.hiringTarget} color="bg-emerald-500"/>
                      <div className="grid grid-cols-3 gap-4 mt-4">
                        <div className="text-center"><p className="font-bold text-emerald-600">{selectedRecruiter.selectedCount}</p><p className="text-xs text-gray-500">Selected</p></div>
                        <div className="text-center"><p className="font-bold text-red-500">{selectedRecruiter.rejectedCount}</p><p className="text-xs text-gray-500">Rejected</p></div>
                        <div className="text-center"><p className="font-bold text-amber-500">{selectedRecruiter.totalApplications - selectedRecruiter.selectedCount - selectedRecruiter.rejectedCount}</p><p className="text-xs text-gray-500">Pending</p></div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {recruiterTab === 'performance' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4 border border-blue-200">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center text-white"><TrendingUp size={20}/></div>
                        <div>
                          <p className="text-xs text-blue-600">Avg Time to Hire</p>
                          <p className="text-2xl font-bold text-blue-700">18 days</p>
                        </div>
                      </div>
                      <p className="text-xs text-blue-600">5 days faster than platform average</p>
                    </div>
                    <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-4 border border-purple-200">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center text-white"><Target size={20}/></div>
                        <div>
                          <p className="text-xs text-purple-600">Target Accuracy</p>
                          <p className="text-2xl font-bold text-purple-700">92%</p>
                        </div>
                      </div>
                      <p className="text-xs text-purple-600">Based on last 30 days</p>
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-xl p-4">
                    <h4 className="font-bold text-gray-900 mb-4">Performance Trend (Last 6 Weeks)</h4>
                    <ResponsiveContainer width="100%" height={150}>
                      <LineChart data={monthlyTrend}>
                        <XAxis dataKey="month" tick={{fontSize:10}} axisLine={false} tickLine={false}/>
                        <YAxis tick={{fontSize:10}} axisLine={false} tickLine={false}/>
                        <Tooltip contentStyle={{borderRadius:'8px',border:'1px solid #e5e7eb',fontSize:'11px'}}/>
                        <Line type="monotone" dataKey="performance" stroke="#6366f1" strokeWidth={2.5} dot={{r:4}} name="Performance %"/>
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              )}

              {recruiterTab === 'history' && (
                <div className="space-y-3">
                  {[
                    {action:'Completed coaching session on Candidate Screening', time:'2 hours ago', icon:'⭐'},
                    {action:'Hired 2 candidates for TechCorp India - React Developer', time:'1 day ago', icon:'✅'},
                    {action:'Posted new job: Senior Python Developer', time:'3 days ago', icon:'💼'},
                    {action:'Shortlisted 5 candidates for Data Scientist role', time:'5 days ago', icon:'📋'},
                    {action:'Completed interview panel for 3 candidates', time:'1 week ago', icon:'📅'},
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                      <span className="text-xl">{item.icon}</span>
                      <div className="flex-1">
                        <p className="text-sm text-gray-900">{item.action}</p>
                        <p className="text-xs text-gray-400">{item.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex justify-end gap-3 mt-6 pt-4 border-t">
              <button onClick={() => showToast(`Email sent to ${selectedRecruiter.name}`)} className="btn-secondary flex items-center gap-2"><Mail size={15}/>Send Email</button>
              <button onClick={() => { setViewRecruiter(null); setRecruiterForm(selectedRecruiter); setEditRecruiter(selectedRecruiter.id); }} className="btn-primary flex items-center gap-2"><Edit2 size={15}/>Edit Details</button>
            </div>
          </div>
        )}
      </Modal>

      {/* Edit Recruiter Modal */}
      <Modal open={!!editRecruiter} onClose={() => setEditRecruiter(null)} title="Edit Recruiter Details" size="lg"
        footer={<div className="flex justify-end gap-3"><button onClick={() => setEditRecruiter(null)} className="btn-secondary">Cancel</button><button onClick={handleSaveEdit} className="btn-primary">Save Changes</button></div>}>
        {editRecruiterData && (
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-blue-50 to-brand-50 border border-blue-200 rounded-xl p-4 mb-4">
              <div className="flex items-center gap-3">
                <Avatar name={editRecruiterData.name} size="md"/>
                <div>
                  <p className="font-bold text-gray-900">{editRecruiterData.name}</p>
                  <p className="text-sm text-gray-500">{editRecruiterData.email}</p>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div><label className="form-label">Full Name</label><input value={recruiterForm.name || ''} onChange={e=>setRecruiterForm(p=>({...p,name:e.target.value}))} className="form-input"/></div>
              <div><label className="form-label">Email</label><input value={recruiterForm.email || ''} onChange={e=>setRecruiterForm(p=>({...p,email:e.target.value}))} className="form-input"/></div>
              <div><label className="form-label">Phone</label><input value={recruiterForm.phone || ''} onChange={e=>setRecruiterForm(p=>({...p,phone:e.target.value}))} className="form-input"/></div>
              <div><label className="form-label">Company</label><select value={recruiterForm.companyName || ''} onChange={e=>setRecruiterForm(p=>({...p,companyName:e.target.value}))} className="form-select">{COMPANIES.map(c => <option key={c.id}>{c.name}</option>)}</select></div>
              <div><label className="form-label">Department</label><select value={recruiterForm.department || ''} onChange={e=>setRecruiterForm(p=>({...p,department:e.target.value}))} className="form-select">{DEPARTMENTS.map(d => <option key={d}>{d}</option>)}</select></div>
              <div><label className="form-label">Designation</label><input value={recruiterForm.designation || ''} onChange={e=>setRecruiterForm(p=>({...p,designation:e.target.value}))} className="form-input"/></div>
              <div><label className="form-label">Hiring Target (Monthly)</label><input type="number" value={recruiterForm.hiringTarget || 0} onChange={e=>setRecruiterForm(p=>({...p,hiringTarget:+e.target.value}))} className="form-input"/></div>
              <div><label className="form-label">Status</label><select value={recruiterForm.isActive ? 'active' : 'inactive'} onChange={e=>setRecruiterForm(p=>({...p,isActive:e.target.value === 'active'}))} className="form-select"><option value="active">Active</option><option value="inactive">Inactive</option></select></div>
            </div>
          </div>
        )}
      </Modal>

      {/* Set Target Modal */}
      <Modal open={!!setTarget} onClose={() => setSetTarget(null)} title="Set Hiring Targets" size="md"
        footer={<div className="flex justify-end gap-3"><button onClick={() => setSetTarget(null)} className="btn-secondary">Cancel</button><button onClick={handleSetTarget} className="btn-primary flex items-center gap-2"><Target size={14}/>Update Targets</button></div>}>
        {targetRecruiter && (
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-xl p-4">
              <div className="flex items-center gap-3">
                <Avatar name={targetRecruiter.name} size="md"/>
                <div>
                  <p className="font-bold text-gray-900">{targetRecruiter.name}</p>
                  <p className="text-sm text-gray-500">Current Target: {targetRecruiter.hiringTarget}/month</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-4">
              <h4 className="font-bold text-gray-900 mb-4">Current vs New Targets</h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-200">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center text-amber-600">📅</div>
                    <div><p className="font-semibold text-gray-900">Monthly Target</p><p className="text-xs text-gray-500">Current: {targetRecruiter.hiringTarget}</p></div>
                  </div>
                  <div className="flex items-center gap-2">
                    <input type="number" value={targetForm.monthly} onChange={e=>setTargetForm(p=>({...p,monthly:+e.target.value}))} className="form-input w-20 text-center"/>
                  </div>
                </div>
                <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-200">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600">📆</div>
                    <div><p className="font-semibold text-gray-900">Quarterly Target</p><p className="text-xs text-gray-500">Recommended: {targetRecruiter.hiringTarget * 3}</p></div>
                  </div>
                  <input type="number" value={targetForm.quarterly} onChange={e=>setTargetForm(p=>({...p,quarterly:+e.target.value}))} className="form-input w-20 text-center"/>
                </div>
                <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-200">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center text-emerald-600">🎯</div>
                    <div><p className="font-semibold text-gray-900">Yearly Target</p><p className="text-xs text-gray-500">Recommended: {targetRecruiter.hiringTarget * 12}</p></div>
                  </div>
                  <input type="number" value={targetForm.yearly} onChange={e=>setTargetForm(p=>({...p,yearly:+e.target.value}))} className="form-input w-20 text-center"/>
                </div>
              </div>
            </div>

            <Alert type="success" message={`Setting targets will notify ${targetRecruiter.name} via email.`}/>
          </div>
        )}
      </Modal>
    </div>
  );
}
