import { useState } from 'react';
import { Plus, Eye, Download, DollarSign, MapPin, Globe, Users, Building2, Briefcase, TrendingUp, Calendar, CheckCircle, Mail, Edit2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { COMPANIES, RECRUITERS } from '../../data/mockData';
import { SearchInput, StatusBadge, Avatar, Modal, Tabs } from '../../components/ui';

export function CompaniesPage() {
  const { jobs, applications, showToast } = useApp();
  const [search, setSearch] = useState('');
  const [addOpen, setAddOpen] = useState(false);
  const [viewCompany, setViewCompany] = useState<string|null>(null);
  const [companyTab, setCompanyTab] = useState('overview');

  const filtered = COMPANIES.filter(c => !search || c.name.toLowerCase().includes(search.toLowerCase()) || c.industry.toLowerCase().includes(search.toLowerCase()));
  const selectedCompany = COMPANIES.find(c => c.id === viewCompany);
  const companyRecruiters = RECRUITERS.filter(r => r.companyId === viewCompany);
  const companyJobs = jobs.filter(j => j.companyId === viewCompany);
  const companyApplications = applications.filter(a => companyJobs.some(j => j.id === a.jobId));

  return (
    <div className="space-y-5">
      <div className="page-header">
        <div><h1 className="page-title">Companies</h1><p className="page-subtitle">{COMPANIES.length} registered companies</p></div>
        <button onClick={() => setAddOpen(true)} className="btn-primary flex items-center gap-2"><Plus size={15}/>Add Company</button>
      </div>

      <div className="card p-4"><SearchInput value={search} onChange={setSearch} placeholder="Search companies..."/></div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(c => (
          <div key={c.id} className="card p-5 hover:shadow-md hover:border-brand-200 transition-all cursor-pointer">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-14 h-14 bg-gray-50 border border-gray-200 rounded-xl flex items-center justify-center text-3xl flex-shrink-0">{c.logo}</div>
              <div className="flex-1 min-w-0">
                <h3 className="font-display font-bold text-gray-900 truncate">{c.name}</h3>
                <p className="text-sm text-gray-500">{c.industry}</p>
                <p className="text-xs text-gray-400 flex items-center gap-1 mt-0.5"><MapPin size={10}/>{c.location}</p>
              </div>
              <span className={`badge ${c.billingPlan==='enterprise'?'badge-brand':c.billingPlan==='professional'?'badge-green':'badge-gray'}`}>{c.billingPlan}</span>
            </div>
            <div className="grid grid-cols-3 gap-3 bg-gray-50 rounded-xl p-3 mb-3 text-center text-sm">
              <div><p className="font-bold text-gray-900">{c.totalJobs}</p><p className="text-xs text-gray-400">Jobs</p></div>
              <div><p className="font-bold text-gray-900">{c.totalHires}</p><p className="text-xs text-gray-400">Hires</p></div>
              <div><p className="font-bold text-gray-900">{c.size}</p><p className="text-xs text-gray-400">Size</p></div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setViewCompany(c.id)} className="btn-secondary btn-sm flex-1 flex items-center justify-center gap-1"><Eye size={12}/>View</button>
              <button onClick={() => showToast('Invoice created!')} className="btn-secondary btn-sm flex-1 flex items-center justify-center gap-1"><DollarSign size={12}/>Invoice</button>
              <span className={`badge ${c.isActive?'badge-green':'badge-red'} self-center`}>{c.isActive?'Active':'Inactive'}</span>
            </div>
          </div>
        ))}
      </div>

      <Modal open={!!viewCompany} onClose={() => { setViewCompany(null); setCompanyTab('overview'); }} title="" size="xl">
        {selectedCompany && (
          <div>
            <div className="bg-gradient-to-r from-slate-800 to-slate-900 -m-6 mb-6 p-6 text-white rounded-t-xl">
              <div className="flex items-start gap-5">
                <div className="w-20 h-20 bg-white/10 rounded-2xl flex items-center justify-center text-5xl flex-shrink-0">{selectedCompany.logo}</div>
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <h2 className="text-2xl font-bold">{selectedCompany.name}</h2>
                      <div className="flex items-center gap-4 mt-2 text-sm text-slate-300">
                        <span className="flex items-center gap-1"><Building2 size={14}/>{selectedCompany.industry}</span>
                        <span className="flex items-center gap-1"><MapPin size={14}/>{selectedCompany.location}</span>
                        <span className="flex items-center gap-1"><Users size={14}/>{selectedCompany.size} employees</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${selectedCompany.isActive ? 'bg-emerald-500/20 text-emerald-300' : 'bg-red-500/20 text-red-300'}`}>
                        {selectedCompany.isActive ? '● Active' : '○ Inactive'}
                      </span>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${selectedCompany.billingPlan === 'enterprise' ? 'bg-purple-500/20 text-purple-300' : selectedCompany.billingPlan === 'professional' ? 'bg-blue-500/20 text-blue-300' : 'bg-slate-500/20 text-slate-300'}`}>
                        {selectedCompany.billingPlan.charAt(0).toUpperCase() + selectedCompany.billingPlan.slice(1)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-4 mb-6">
              <div className="bg-brand-50 rounded-xl p-4 text-center border border-brand-100">
                <p className="text-2xl font-bold text-brand-600">{selectedCompany.totalJobs}</p>
                <p className="text-xs text-brand-600 font-medium">Active Jobs</p>
              </div>
              <div className="bg-emerald-50 rounded-xl p-4 text-center border border-emerald-100">
                <p className="text-2xl font-bold text-emerald-600">{selectedCompany.totalHires}</p>
                <p className="text-xs text-emerald-600 font-medium">Total Hires</p>
              </div>
              <div className="bg-purple-50 rounded-xl p-4 text-center border border-purple-100">
                <p className="text-2xl font-bold text-purple-600">{companyRecruiters.length}</p>
                <p className="text-xs text-purple-600 font-medium">Recruiters</p>
              </div>
              <div className="bg-amber-50 rounded-xl p-4 text-center border border-amber-100">
                <p className="text-2xl font-bold text-amber-600">{companyApplications.length}</p>
                <p className="text-xs text-amber-600 font-medium">Applications</p>
              </div>
            </div>

            <Tabs tabs={[
              {id:'overview',label:'Overview'},
              {id:'recruiters',label:`Recruiters (${companyRecruiters.length})`},
              {id:'jobs',label:`Jobs (${companyJobs.length})`},
              {id:'activity',label:'Activity'}
            ]} activeTab={companyTab} onChange={setCompanyTab}/>

            <div className="mt-6 max-h-[400px] overflow-y-auto pr-2">
              {companyTab === 'overview' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2"><Building2 size={18} className="text-brand-600"/>About Company</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{selectedCompany.description}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                      <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 flex-shrink-0"><Globe size={22}/></div>
                      <div>
                        <p className="text-xs text-gray-500">Website</p>
                        <p className="text-sm font-semibold text-blue-600">{selectedCompany.website}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                      <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center text-purple-600 flex-shrink-0"><Users size={22}/></div>
                      <div>
                        <p className="text-xs text-gray-500">Company Size</p>
                        <p className="text-sm font-semibold text-gray-900">{selectedCompany.size}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                      <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600 flex-shrink-0"><MapPin size={22}/></div>
                      <div>
                        <p className="text-xs text-gray-500">Headquarters</p>
                        <p className="text-sm font-semibold text-gray-900">{selectedCompany.location}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                      <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center text-amber-600 flex-shrink-0"><Calendar size={22}/></div>
                      <div>
                        <p className="text-xs text-gray-500">Member Since</p>
                        <p className="text-sm font-semibold text-gray-900">{new Date(selectedCompany.createdAt).toLocaleDateString('en-IN', {month:'long', year:'numeric'})}</p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900 mb-3">Billing Plan Details</h3>
                    <div className="bg-gradient-to-r from-brand-50 to-brand-100 border border-brand-200 rounded-xl p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-bold text-brand-700 text-lg capitalize">{selectedCompany.billingPlan} Plan</p>
                          <p className="text-xs text-brand-600 mt-1">
                            {selectedCompany.billingPlan === 'enterprise' ? 'Full access to all features' : 
                             selectedCompany.billingPlan === 'professional' ? 'Access to advanced features' : 
                             'Basic features included'}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          {selectedCompany.billingPlan !== 'starter' && (
                            <span className="flex items-center gap-1 text-xs text-emerald-600 bg-emerald-100 px-2 py-1 rounded-full"><CheckCircle size={12}/>Priority Support</span>
                          )}
                          {selectedCompany.billingPlan === 'enterprise' && (
                            <span className="flex items-center gap-1 text-xs text-purple-600 bg-purple-100 px-2 py-1 rounded-full"><CheckCircle size={12}/>Custom Branding</span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {companyTab === 'recruiters' && (
                <div className="space-y-3">
                  {companyRecruiters.length === 0 ? (
                    <div className="text-center py-8">
                      <div className="text-4xl mb-3">👤</div>
                      <p className="text-gray-500">No recruiters assigned</p>
                    </div>
                  ) : companyRecruiters.map(r => (
                    <div key={r.id} className="flex items-center gap-4 p-4 border border-gray-200 rounded-xl hover:border-brand-200 transition-colors">
                      <Avatar name={r.name} size="md"/>
                      <div className="flex-1">
                        <h4 className="font-bold text-gray-900">{r.name}</h4>
                        <p className="text-sm text-brand-600">{r.designation} · {r.department}</p>
                        <p className="text-xs text-gray-400 flex items-center gap-1 mt-1"><Mail size={11}/>{r.email}</p>
                      </div>
                      <div className="text-center px-4">
                        <p className="font-bold text-gray-900">{r.performanceScore}%</p>
                        <p className="text-xs text-gray-400">Performance</p>
                      </div>
                      <div className="text-center px-4 border-l border-gray-200">
                        <p className="font-bold text-gray-900">{r.selectedCount}/{r.hiringTarget}</p>
                        <p className="text-xs text-gray-400">Hired/Target</p>
                      </div>
                      <span className={`badge ${r.isActive ? 'badge-green' : 'badge-red'}`}>{r.isActive ? 'Active' : 'Inactive'}</span>
                    </div>
                  ))}
                </div>
              )}

              {companyTab === 'jobs' && (
                <div className="space-y-3">
                  {companyJobs.length === 0 ? (
                    <div className="text-center py-8">
                      <div className="text-4xl mb-3">💼</div>
                      <p className="text-gray-500">No jobs posted yet</p>
                    </div>
                  ) : companyJobs.map(j => (
                    <div key={j.id} className="p-4 border border-gray-200 rounded-xl hover:border-brand-200 transition-colors">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-bold text-gray-900">{j.title}</h4>
                          <div className="flex items-center gap-3 mt-1 text-xs text-gray-500">
                            <span className="flex items-center gap-1"><MapPin size={11}/>{j.location}</span>
                            <span className="flex items-center gap-1"><Briefcase size={11}/>{j.experienceMin}-{j.experienceMax} yrs</span>
                            <span>💰 ₹{j.salaryMin}-{j.salaryMax}L</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="text-center">
                            <p className="font-bold text-gray-900">{j.applicantsCount}</p>
                            <p className="text-xs text-gray-400">Applicants</p>
                          </div>
                          <div className="text-center">
                            <p className="font-bold text-gray-900">{j.shortlistedCount}</p>
                            <p className="text-xs text-gray-400">Shortlisted</p>
                          </div>
                          <StatusBadge status={j.status}/>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {companyTab === 'activity' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="font-bold text-gray-900 mb-4">Hiring Statistics</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-gray-50 rounded-xl p-4">
                        <p className="text-xs text-gray-500 mb-1">Average Time to Hire</p>
                        <p className="text-2xl font-bold text-gray-900">18 days</p>
                        <p className="text-xs text-emerald-600 flex items-center gap-1 mt-1"><TrendingUp size={11}/>5 days faster than average</p>
                      </div>
                      <div className="bg-gray-50 rounded-xl p-4">
                        <p className="text-xs text-gray-500 mb-1">Offer Acceptance Rate</p>
                        <p className="text-2xl font-bold text-gray-900">78%</p>
                        <p className="text-xs text-emerald-600 flex items-center gap-1 mt-1"><TrendingUp size={11}/>3% improvement</p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900 mb-4">Recent Activity</h3>
                    <div className="space-y-2">
                      {[
                        {action:'New job posted: Senior React Developer', time:'2 hours ago', icon:'💼'},
                        {action:'5 new applications received', time:'5 hours ago', icon:'📝'},
                        {action:'1 candidate hired', time:'1 day ago', icon:'✅'},
                        {action:'Interview scheduled', time:'2 days ago', icon:'📅'},
                      ].map((item, i) => (
                        <div key={i} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                          <span className="text-lg">{item.icon}</span>
                          <div className="flex-1">
                            <p className="text-sm text-gray-900">{item.action}</p>
                            <p className="text-xs text-gray-400">{item.time}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="flex justify-end gap-3 mt-6 pt-4 border-t">
              <button onClick={() => showToast('Invoice created!')} className="btn-secondary flex items-center gap-2"><DollarSign size={15}/>Create Invoice</button>
              <button onClick={() => showToast('Company details sent to email')} className="btn-secondary flex items-center gap-2"><Download size={15}/>Export Details</button>
              <button onClick={() => { setViewCompany(null); showToast('Edit mode enabled'); }} className="btn-primary flex items-center gap-2"><Edit2 size={15}/>Edit Company</button>
            </div>
          </div>
        )}
      </Modal>

      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Add Company" size="md"
        footer={<div className="flex justify-end gap-3"><button onClick={() => setAddOpen(false)} className="btn-secondary">Cancel</button><button onClick={() => { setAddOpen(false); showToast('Company added!'); }} className="btn-primary">Add Company</button></div>}>
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2"><label className="form-label">Company Name</label><input className="form-input" placeholder="Acme Corp"/></div>
          <div><label className="form-label">Industry</label><input className="form-input" placeholder="Technology"/></div>
          <div><label className="form-label">Company Size</label><select className="form-select"><option>1-50</option><option>50-200</option><option>200-1000</option><option>1000-5000</option><option>5000+</option></select></div>
          <div><label className="form-label">Location</label><input className="form-input" placeholder="Bangalore"/></div>
          <div><label className="form-label">Website</label><input className="form-input" placeholder="acme.com"/></div>
          <div className="col-span-2"><label className="form-label">Billing Plan</label><select className="form-select"><option>starter</option><option>professional</option><option>enterprise</option></select></div>
        </div>
      </Modal>
    </div>
  );
}
