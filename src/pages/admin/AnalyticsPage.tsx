import { useState } from 'react';
import { Download, Brain, Zap, AlertTriangle, TrendingUp, Lightbulb, Users, FileText, Settings, Clock, CheckCircle2 } from 'lucide-react';
import { RECRUITERS, AI_INSIGHTS } from '../../data/mockData';
import { Avatar, StatCard, ProgressBar, Modal } from '../../components/ui';
import type { AIInsight } from '../../types';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

function ActionModal({ insight, open, onClose }: { insight: AIInsight | null; open: boolean; onClose: () => void }) {
  const [step, setStep] = useState<'form' | 'confirm' | 'success'>('form');
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    assignTo: '',
    notes: '',
    priority: insight?.priority || 'medium',
    dueDate: '',
  });

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep('success');
    }, 1200);
  };

  const handleClose = () => {
    setStep('form');
    setFormData({ assignTo: '', notes: '', priority: insight?.priority || 'medium', dueDate: '' });
    onClose();
  };

  const getInsightIcon = () => {
    switch (insight?.type) {
      case 'opportunity': return <Zap className="w-5 h-5 text-amber-500" />;
      case 'warning': return <AlertTriangle className="w-5 h-5 text-red-500" />;
      case 'trend': return <TrendingUp className="w-5 h-5 text-blue-500" />;
      default: return <Lightbulb className="w-5 h-5 text-purple-500" />;
    }
  };

  const getActionConfig = () => {
    switch (insight?.type) {
      case 'opportunity':
        if (insight.title.includes('React')) return { title: 'Create React Developer Role', description: 'Set up a new job posting for React developers with AI matching enabled.', icon: <FileText />, actions: ['Create Job Posting', 'Add to Talent Pool', 'Notify Recruiters'] };
        return { title: 'Capture Opportunity', description: 'Take action on this hiring opportunity.', icon: <Zap />, actions: ['Create Job Posting', 'Start Bulk Search', 'Set Reminder'] };
      case 'warning':
        return { title: 'Address Warning', description: 'Review and take corrective action on this issue.', icon: <AlertTriangle />, actions: ['Review Candidates', 'Adjust Parameters', 'Schedule Review Meeting'] };
      case 'recommendation':
        return { title: 'Take Recommendation', description: 'Implement this recommendation to improve performance.', icon: <Lightbulb />, actions: ['Schedule Coaching', 'Send Notification', 'Update Settings'] };
      case 'trend':
        return { title: 'Update Salary Bands', description: 'Adjust compensation parameters based on market trends.', icon: <TrendingUp />, actions: ['Update Salary Range', 'Notify Team', 'Generate Report'] };
      default:
        return { title: 'Take Action', description: 'Process this insight.', icon: <CheckCircle2 />, actions: ['Approve', 'Dismiss', 'Escalate'] };
    }
  };

  const actionConfig = getActionConfig();

  return (
    <Modal open={open} onClose={handleClose} title={actionConfig.title} size="lg">
      {step === 'form' && (
        <div className="space-y-5">
          <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl">
            <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shadow-sm flex-shrink-0">
              {getInsightIcon()}
            </div>
            <div>
              <p className="font-semibold text-gray-900">{insight?.title}</p>
              <p className="text-sm text-gray-500 mt-1">{actionConfig.description}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="form-label">Assign To</label>
              <select className="form-select" value={formData.assignTo} onChange={e => setFormData({ ...formData, assignTo: e.target.value })}>
                <option value="">Select recruiter...</option>
                {RECRUITERS.slice(0, 5).map(r => (
                  <option key={r.id} value={r.id}>{r.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="form-label">Priority</label>
              <select className="form-select" value={formData.priority} onChange={e => setFormData({ ...formData, priority: e.target.value as 'low' | 'medium' | 'high' })}>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
          </div>

          <div>
            <label className="form-label">Due Date</label>
            <input type="date" className="form-input" value={formData.dueDate} onChange={e => setFormData({ ...formData, dueDate: e.target.value })} />
          </div>

          <div>
            <label className="form-label">Notes</label>
            <textarea className="form-input min-h-[100px]" placeholder="Add notes for the assignee..." value={formData.notes} onChange={e => setFormData({ ...formData, notes: e.target.value })} />
          </div>

          <div>
            <label className="form-label">Quick Actions</label>
            <div className="flex flex-wrap gap-2">
              {actionConfig.actions.map(action => (
                <button key={action} className="px-3 py-1.5 text-sm border border-gray-200 rounded-lg hover:bg-brand-50 hover:border-brand-300 hover:text-brand-700 transition-colors">
                  {action}
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button onClick={handleClose} className="flex-1 btn-secondary">Cancel</button>
            <button onClick={() => setStep('confirm')} className="flex-1 btn-primary flex items-center justify-center gap-2">
              <CheckCircle2 size={16} /> Create Action
            </button>
          </div>
        </div>
      )}

      {step === 'confirm' && (
        <div className="py-6">
          <div className="text-center mb-6">
            <div className="w-16 h-16 rounded-full bg-brand-100 flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-brand-600" />
            </div>
            <h3 className="font-display font-bold text-lg text-gray-900 mb-2">Confirm Action</h3>
            <p className="text-sm text-gray-500">You are about to create an action item for: <span className="font-semibold text-gray-700">{insight?.title}</span></p>
          </div>
          <div className="bg-gray-50 rounded-xl p-4 mb-6 space-y-3">
            <div className="flex justify-between text-sm"><span className="text-gray-500">Assignee</span><span className="font-medium text-gray-700">{formData.assignTo ? RECRUITERS.find(r => r.id === formData.assignTo)?.name : 'Not assigned'}</span></div>
            <div className="flex justify-between text-sm"><span className="text-gray-500">Priority</span><span className={`font-medium ${formData.priority === 'high' ? 'text-red-600' : formData.priority === 'medium' ? 'text-amber-600' : 'text-gray-600'}`}>{formData.priority}</span></div>
            <div className="flex justify-between text-sm"><span className="text-gray-500">Due Date</span><span className="font-medium text-gray-700">{formData.dueDate || 'No due date'}</span></div>
          </div>
          <div className="flex gap-3">
            <button onClick={() => setStep('form')} className="flex-1 btn-secondary flex items-center justify-center gap-2">
              <Settings size={16} /> Back
            </button>
            <button onClick={handleSubmit} disabled={loading} className="flex-1 btn-primary flex items-center justify-center gap-2">
              {loading ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <CheckCircle2 size={16} />}
              {loading ? 'Creating...' : 'Confirm & Create'}
            </button>
          </div>
        </div>
      )}

      {step === 'success' && (
        <div className="py-8">
          <div className="text-center">
            <div className="w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-4 animate-bounce-once">
              <CheckCircle2 className="w-10 h-10 text-emerald-600" />
            </div>
            <h3 className="font-display font-bold text-xl text-gray-900 mb-2">Action Created!</h3>
            <p className="text-sm text-gray-500 mb-6">The action item has been created and assigned successfully.</p>
            <div className="flex items-center justify-center gap-2 text-sm text-gray-500 mb-6">
              <Clock size={14} />
              <span>Due: {formData.dueDate || 'No deadline set'}</span>
            </div>
            <button onClick={handleClose} className="btn-primary px-8">Done</button>
          </div>
        </div>
      )}
    </Modal>
  );
}

export function AnalyticsPage() {
  const [period, setPeriod] = useState('6m');
  const [selectedInsight, setSelectedInsight] = useState<AIInsight | null>(null);

  const monthlyData = [
    {month:'Oct',applications:145,hired:18,interviews:52,rejected:89},
    {month:'Nov',applications:178,hired:24,interviews:68,rejected:102},
    {month:'Dec',applications:134,hired:19,interviews:41,rejected:78},
    {month:'Jan',applications:212,hired:31,interviews:87,rejected:121},
    {month:'Feb',applications:267,hired:38,interviews:112,rejected:145},
    {month:'Mar',applications:298,hired:42,interviews:134,rejected:158},
  ];
  const sourceData = [{name:'Job Portal',value:45},{name:'LinkedIn',value:28},{name:'Referral',value:15},{name:'Bulk Upload',value:8},{name:'Auto-Apply',value:4}];
  const skillDemand = [{skill:'React',demand:89},{skill:'Python',demand:78},{skill:'AWS',demand:72},{skill:'Node.js',demand:67},{skill:'Kubernetes',demand:54},{skill:'Figma',demand:48},{skill:'ML/AI',demand:43}];

  return (
    <div className="space-y-5">
      <div className="page-header">
        <div><h1 className="page-title">Analytics & Insights</h1><p className="page-subtitle">Platform-wide recruitment intelligence</p></div>
        <div className="flex gap-2">
          {['1m','3m','6m','1y'].map(p => <button key={p} onClick={() => setPeriod(p)} className={`btn-sm ${period===p?'btn-primary':'btn-secondary'}`}>{p}</button>)}
          <button className="btn-secondary flex items-center gap-2"><Download size={14}/>Export PDF</button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Avg. Time to Hire" value="18 days" trend={{value:-12,label:'improvement'}} icon="⏱️" color="green"/>
        <StatCard title="Offer Acceptance Rate" value="76%" trend={{value:8,label:'vs last period'}} icon="🤝" color="brand"/>
        <StatCard title="Cost per Hire" value="₹1.2L" trend={{value:-18,label:'reduction'}} icon="💰" color="yellow"/>
        <StatCard title="AI Match Accuracy" value="91%" trend={{value:5,label:'improved'}} icon="🤖" color="purple"/>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="card p-5">
          <h3 className="font-display font-bold text-gray-900 mb-4">Recruitment Funnel (Monthly)</h3>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={monthlyData}>
              <defs>
                {[{id:'a',c:'#6366f1'},{id:'b',c:'#10b981'},{id:'c',c:'#f59e0b'}].map(g => (
                  <linearGradient key={g.id} id={g.id} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={g.c} stopOpacity={0.2}/><stop offset="95%" stopColor={g.c} stopOpacity={0}/>
                  </linearGradient>
                ))}
              </defs>
              <XAxis dataKey="month" tick={{fontSize:11}} axisLine={false} tickLine={false}/>
              <YAxis tick={{fontSize:11}} axisLine={false} tickLine={false}/>
              <Tooltip contentStyle={{borderRadius:'12px',border:'1px solid #e5e7eb',fontSize:'12px'}}/>
              <Area type="monotone" dataKey="applications" stroke="#6366f1" fill="url(#a)" strokeWidth={2} name="Applied"/>
              <Area type="monotone" dataKey="interviews" stroke="#f59e0b" fill="url(#c)" strokeWidth={2} name="Interviews"/>
              <Area type="monotone" dataKey="hired" stroke="#10b981" fill="url(#b)" strokeWidth={2} name="Hired"/>
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="card p-5">
          <h3 className="font-display font-bold text-gray-900 mb-4">Skill Demand Trends</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={skillDemand} layout="vertical">
              <XAxis type="number" tick={{fontSize:11}} axisLine={false} tickLine={false}/>
              <YAxis dataKey="skill" type="category" tick={{fontSize:12}} axisLine={false} tickLine={false} width={80}/>
              <Tooltip contentStyle={{borderRadius:'12px',border:'1px solid #e5e7eb',fontSize:'12px'}}/>
              <Bar dataKey="demand" fill="#6366f1" radius={[0,6,6,0]} name="Demand Score"/>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="card p-5">
          <h3 className="font-display font-bold text-gray-900 mb-4">🏆 Recruiter Leaderboard</h3>
          <div className="space-y-3">
            {RECRUITERS.sort((a,b) => b.performanceScore-a.performanceScore).slice(0,5).map((r,i) => (
              <div key={r.id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${i===0?'bg-amber-400 text-white':i===1?'bg-gray-300 text-gray-700':i===2?'bg-orange-400 text-white':'bg-gray-100 text-gray-600'}`}>{i+1}</div>
                <Avatar name={r.name} size="sm"/>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-800 truncate">{r.name}</p>
                  <p className="text-xs text-gray-400">{r.selectedCount} hired this month</p>
                </div>
                <div className="text-right">
                  <p className={`font-bold text-sm ${r.performanceScore>=80?'text-emerald-600':r.performanceScore>=70?'text-amber-600':'text-red-500'}`}>{r.performanceScore}%</p>
                  {i===0&&<span className="text-amber-400 text-xs">🏆 Top</span>}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-5">
          <h3 className="font-display font-bold text-gray-900 mb-4">Application Sources</h3>
          <div className="space-y-3">
            {sourceData.map((s, i) => {
              return (
                <div key={s.name}>
                  <div className="flex justify-between text-sm mb-1"><span className="text-gray-600 font-medium">{s.name}</span><span className="font-bold text-gray-900">{s.value}%</span></div>
                  <ProgressBar value={s.value} color="bg-brand-500" key={i}/>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="card p-5">
        <div className="flex items-center gap-2 mb-4"><Brain size={18} className="text-brand-600"/><h3 className="font-display font-bold text-gray-900">AI Insights & Recommendations</h3></div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {AI_INSIGHTS.map(insight => (
            <div key={insight.id} className={`rounded-xl border p-4 ${insight.priority==='high'?'bg-red-50 border-red-200':insight.priority==='medium'?'bg-amber-50 border-amber-200':'bg-green-50 border-green-200'}`}>
              <div className="flex items-start gap-2.5 mb-2">
                <span className="text-xl">{insight.type==='warning'?'⚠️':insight.type==='opportunity'?'🚀':insight.type==='recommendation'?'💡':'📈'}</span>
                <div>
                  <p className="font-bold text-sm text-gray-800">{insight.title}</p>
                  <span className={`badge mt-1 ${insight.priority==='high'?'badge-red':insight.priority==='medium'?'badge-yellow':'badge-green'}`}>{insight.priority} priority</span>
                </div>
              </div>
              <p className="text-xs text-gray-600 leading-relaxed">{insight.description}</p>
              {insight.metric && <div className="mt-2 font-display font-bold text-2xl text-gray-900">{insight.metric}{insight.type==='warning'?'%':insight.type==='recommendation'?'%':'+'}</div>}
              {insight.actionable && <button onClick={() => setSelectedInsight(insight)} className="mt-3 btn-sm btn-secondary w-full flex items-center justify-center gap-1.5">
                <Zap size={14} /> Take Action
              </button>}
            </div>
          ))}
        </div>
      </div>

      <ActionModal insight={selectedInsight} open={!!selectedInsight} onClose={() => setSelectedInsight(null)} />
    </div>
  );
}
