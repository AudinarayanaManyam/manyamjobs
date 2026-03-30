import { useState } from 'react';
import { ChevronRight, Brain, Upload } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { RECRUITERS, COMPANIES, AI_INSIGHTS } from '../../data/mockData';
import { StatCard, StatusBadge, Avatar, ProgressBar, ScoreRing } from '../../components/ui';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const applicationTrend = [
  {month:'Oct',applications:145,hired:18,rejected:89},{month:'Nov',applications:178,hired:24,rejected:102},
  {month:'Dec',applications:134,hired:19,rejected:78},{month:'Jan',applications:212,hired:31,rejected:121},
  {month:'Feb',applications:267,hired:38,rejected:145},{month:'Mar',applications:298,hired:42,rejected:158},
];
const funnelData = [
  {stage:'Total Applied',count:850,color:'#6366f1'},{stage:'ATS Screened',count:612,color:'#8b5cf6'},
  {stage:'Shortlisted',count:280,color:'#06b6d4'},{stage:'Interviewed',count:142,color:'#10b981'},
  {stage:'Offer Extended',count:56,color:'#f59e0b'},{stage:'Hired',count:42,color:'#22c55e'},
];
const categoryData = [
  {name:'Technology',value:45,color:'#6366f1'},{name:'Product',value:18,color:'#8b5cf6'},
  {name:'Design',value:12,color:'#06b6d4'},{name:'Data',value:15,color:'#10b981'},
  {name:'Management',value:10,color:'#f59e0b'},
];

export default function AdminDashboard() {
  const { applications, jobs, candidates, setPage, setSelectedId, showToast } = useApp();
  const [aiLoading, setAiLoading] = useState(false);

  const activeJobs = jobs.filter(j => j.status === 'active').length;
  const pendingApps = applications.filter(a => a.status === 'applied').length;
  const shortlisted = applications.filter(a => a.status === 'shortlisted').length;
  const hired = applications.filter(a => a.status === 'selected').length;
  const totalRevenue = 532928;

  const runAI = async () => {
    setAiLoading(true);
    await new Promise(r => setTimeout(r, 2000));
    setAiLoading(false);
    showToast('AI analysis complete — 23 new matches found!', 'success');
  };

  const recentApps = applications.slice(0, 6);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Admin Dashboard</h1>
          <p className="page-subtitle">Platform overview — March 2024</p>
        </div>
        <div className="flex gap-3">
          <button onClick={() => setPage('admin-bulk-upload')} className="btn-secondary flex items-center gap-2"><Upload size={15}/>Bulk Upload</button>
          <button onClick={runAI} disabled={aiLoading} className="btn-primary flex items-center gap-2">
            {aiLoading ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full spin"/> : <Brain size={15}/>}
            {aiLoading ? 'AI Processing...' : 'Run AI Analysis'}
          </button>
        </div>
      </div>

      {/* Key Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <StatCard title="Total Candidates" value={candidates.length.toLocaleString()} subtitle="Registered profiles" icon="👥" color="brand" trend={{value:18,label:'vs last month'}}/>
        <StatCard title="Active Jobs" value={activeJobs} subtitle={`${jobs.length} total postings`} icon="💼" color="green" trend={{value:12,label:'this week'}}/>
        <StatCard title="Applications" value={applications.length} subtitle={`${pendingApps} pending review`} icon="📋" color="blue" trend={{value:34,label:'vs last month'}}/>
        <StatCard title="Hired This Month" value={hired} subtitle={`${shortlisted} shortlisted`} icon="🎯" color="purple" trend={{value:8,label:'vs last month'}}/>
        <StatCard title="Revenue" value={`₹${(totalRevenue/100000).toFixed(1)}L`} subtitle="Billing this month" icon="💰" color="yellow" trend={{value:22,label:'vs last month'}}/>
      </div>

      {/* AI Insights Alert */}
      <div className="card p-4 border-brand-200 bg-brand-50/30">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 bg-brand-100 rounded-xl flex items-center justify-center flex-shrink-0">
            <Brain size={20} className="text-brand-600"/>
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div>
                <h3 className="font-bold text-sm text-gray-900">🤖 AI Insights & Recommendations</h3>
                <p className="text-xs text-gray-500 mt-0.5">{AI_INSIGHTS.length} actionable insights detected</p>
              </div>
              <button onClick={() => setPage('admin-analytics')} className="btn-sm btn-secondary">View All</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 mt-3">
              {AI_INSIGHTS.slice(0,3).map(insight => (
                <div key={insight.id} className={`p-3 rounded-xl border text-xs ${insight.priority==='high'?'bg-red-50 border-red-200':insight.priority==='medium'?'bg-amber-50 border-amber-200':'bg-white border-gray-200'}`}>
                  <div className="flex items-start gap-2">
                    <span className="text-base">{insight.type==='warning'?'⚠️':insight.type==='opportunity'?'🚀':insight.type==='recommendation'?'💡':'📈'}</span>
                    <div>
                      <p className="font-bold text-gray-800">{insight.title}</p>
                      <p className="text-gray-500 mt-0.5 leading-relaxed">{insight.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Applications Trend */}
        <div className="lg:col-span-2 card p-5">
          <div className="flex items-center justify-between mb-5">
            <div><h3 className="font-display font-bold text-gray-900">Application Trends</h3><p className="text-xs text-gray-400 mt-0.5">Monthly applications vs hires</p></div>
            <button onClick={() => setPage('admin-analytics')} className="btn-ghost btn-sm flex items-center gap-1">Full Analytics <ChevronRight size={13}/></button>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={applicationTrend}>
              <defs>
                <linearGradient id="appGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.15}/>
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="hireGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.15}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="month" tick={{fontSize:11}} axisLine={false} tickLine={false}/>
              <YAxis tick={{fontSize:11}} axisLine={false} tickLine={false}/>
              <Tooltip contentStyle={{borderRadius:'12px',border:'1px solid #e5e7eb',fontSize:'12px'}}/>
              <Area type="monotone" dataKey="applications" stroke="#6366f1" fill="url(#appGrad)" strokeWidth={2.5} name="Applications"/>
              <Area type="monotone" dataKey="hired" stroke="#10b981" fill="url(#hireGrad)" strokeWidth={2.5} name="Hired"/>
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Job Categories Pie */}
        <div className="card p-5">
          <h3 className="font-display font-bold text-gray-900 mb-1">Jobs by Category</h3>
          <p className="text-xs text-gray-400 mb-4">Active job distribution</p>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={categoryData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} dataKey="value" paddingAngle={3}>
                {categoryData.map((c, i) => <Cell key={i} fill={c.color}/>)}
              </Pie>
              <Tooltip contentStyle={{borderRadius:'12px',border:'1px solid #e5e7eb',fontSize:'12px'}}/>
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-3">
            {categoryData.map(c => (
              <div key={c.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2"><div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{background:c.color}}/><span className="text-gray-600">{c.name}</span></div>
                <span className="font-bold text-gray-800">{c.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Hiring Funnel + Recruiter Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Funnel */}
        <div className="card p-5">
          <h3 className="font-display font-bold text-gray-900 mb-4">Hiring Funnel</h3>
          <div className="space-y-3">
            {funnelData.map((f, i) => (
              <div key={f.stage}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600 font-medium">{f.stage}</span>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-gray-900">{f.count}</span>
                    {i > 0 && <span className="text-xs text-gray-400">({Math.round(f.count/funnelData[i-1].count*100)}%)</span>}
                  </div>
                </div>
                <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full rounded-full transition-all" style={{width:`${(f.count/funnelData[0].count)*100}%`,background:f.color}}/>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between text-sm">
            <span className="text-gray-500">Overall Conversion</span>
            <span className="font-bold text-emerald-600">4.9% (42/850)</span>
          </div>
        </div>

        {/* Recruiter Performance */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-bold text-gray-900">Recruiter Performance</h3>
            <button onClick={() => setPage('admin-recruiters')} className="btn-ghost btn-sm flex items-center gap-1">View all <ChevronRight size={13}/></button>
          </div>
          <div className="space-y-4">
            {RECRUITERS.slice(0,4).map(r => (
              <div key={r.id} className="flex items-center gap-3">
                <Avatar name={r.name} size="sm"/>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center mb-0.5">
                    <p className="text-sm font-semibold text-gray-800 truncate">{r.name}</p>
                    <span className={`text-xs font-bold ${r.performanceScore >= 80 ? 'text-emerald-600' : r.performanceScore >= 70 ? 'text-amber-600' : 'text-red-500'}`}>{r.performanceScore}%</span>
                  </div>
                  <ProgressBar value={r.performanceScore} color={r.performanceScore>=80?'bg-emerald-500':r.performanceScore>=70?'bg-amber-500':'bg-red-400'}/>
                  <p className="text-xs text-gray-400 mt-0.5">{r.selectedCount} hired / {r.hiringTarget} target</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Applications + Companies */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Recent Applications */}
        <div className="lg:col-span-2 card overflow-hidden">
          <div className="flex items-center justify-between p-5 border-b border-gray-100">
            <h3 className="font-display font-bold text-gray-900">Recent Applications</h3>
            <button onClick={() => setPage('admin-candidates')} className="btn-ghost btn-sm flex items-center gap-1">View all <ChevronRight size={13}/></button>
          </div>
          <div className="overflow-x-auto">
            <table className="table">
              <thead className="table-head"><tr>
                <th className="table-th">Candidate</th>
                <th className="table-th">Job</th>
                <th className="table-th">ATS Score</th>
                <th className="table-th">Status</th>
                <th className="table-th">Applied</th>
              </tr></thead>
              <tbody>
                {recentApps.map(app => (
                  <tr key={app.id} className="table-row cursor-pointer" onClick={() => { setSelectedId(app.id); setPage('application-detail'); }}>
                    <td className="table-td">
                      <div className="flex items-center gap-2.5">
                        <Avatar name={app.candidateName} size="sm"/>
                        <div><p className="font-semibold text-gray-900 text-sm">{app.candidateName}</p><p className="text-xs text-gray-400">{app.candidateEmail}</p></div>
                      </div>
                    </td>
                    <td className="table-td"><p className="font-medium text-gray-800 text-sm">{app.jobTitle}</p><p className="text-xs text-gray-400">{app.companyName}</p></td>
                    <td className="table-td"><ScoreRing score={app.atsScore} size={40}/></td>
                    <td className="table-td"><StatusBadge status={app.status}/></td>
                    <td className="table-td text-xs text-gray-400">{new Date(app.appliedAt).toLocaleDateString('en-IN',{day:'2-digit',month:'short'})}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top Companies */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-bold text-gray-900">Top Companies</h3>
            <button onClick={() => setPage('admin-companies')} className="btn-ghost btn-sm">View all</button>
          </div>
          <div className="space-y-3">
            {COMPANIES.slice(0,5).map(c => (
              <div key={c.id} className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 rounded-lg p-2 -mx-2 transition-colors" onClick={() => setPage('admin-companies')}>
                <div className="w-9 h-9 bg-gray-100 rounded-lg flex items-center justify-center text-xl flex-shrink-0">{c.logo}</div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-800 truncate">{c.name}</p>
                  <p className="text-xs text-gray-400">{c.totalJobs} jobs · {c.totalHires} hires</p>
                </div>
                <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${c.billingPlan==='enterprise'?'bg-brand-100 text-brand-700':c.billingPlan==='professional'?'bg-emerald-100 text-emerald-700':'bg-gray-100 text-gray-600'}`}>{c.billingPlan}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
