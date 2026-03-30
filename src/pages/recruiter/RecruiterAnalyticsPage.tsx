import { Download } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { RECRUITERS } from '../../data/mockData';
import { StatCard } from '../../components/ui';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

export function RecruiterAnalyticsPage() {
  const recruiter = RECRUITERS[0];

  const conversionData = [
    {stage:'Applied',count:347},{stage:'Screened',count:215},{stage:'Shortlisted',count:89},
    {stage:'Interviewed',count:42},{stage:'Offered',count:28},{stage:'Hired',count:23},
  ];
  const monthlyData = [
    {month:'Oct',hired:3,target:5},{month:'Nov',hired:4,target:5},{month:'Dec',hired:3,target:5},
    {month:'Jan',hired:5,target:5},{month:'Feb',hired:4,target:5},{month:'Mar',hired:4,target:5},
  ];

  return (
    <div className="space-y-5">
      <div className="page-header">
        <div><h1 className="page-title">My Analytics</h1><p className="page-subtitle">Performance insights for {recruiter.name}</p></div>
        <button className="btn-secondary flex items-center gap-2"><Download size={14}/>Export Report</button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Performance Score" value={`${recruiter.performanceScore}%`} icon="🏆" color="brand" trend={{value:7,label:'improvement'}}/>
        <StatCard title="Avg Time to Hire" value="16 days" icon="⏱️" color="green" trend={{value:-15,label:'faster'}}/>
        <StatCard title="Offer Acceptance" value="82%" icon="🤝" color="purple" trend={{value:12,label:'improved'}}/>
        <StatCard title="AI Match Acc." value="88%" icon="🤖" color="yellow"/>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="card p-5">
          <h3 className="font-display font-bold text-gray-900 mb-4">My Hiring Funnel</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={conversionData} layout="vertical">
              <XAxis type="number" tick={{fontSize:11}} axisLine={false} tickLine={false}/>
              <YAxis dataKey="stage" type="category" tick={{fontSize:11}} axisLine={false} tickLine={false} width={80}/>
              <Tooltip contentStyle={{borderRadius:'12px',border:'1px solid #e5e7eb',fontSize:'12px'}}/>
              <Bar dataKey="count" fill="#6366f1" radius={[0,6,6,0]}/>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="card p-5">
          <h3 className="font-display font-bold text-gray-900 mb-4">Monthly Hires vs Target</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={monthlyData}>
              <XAxis dataKey="month" tick={{fontSize:11}} axisLine={false} tickLine={false}/>
              <YAxis tick={{fontSize:11}} axisLine={false} tickLine={false}/>
              <Tooltip contentStyle={{borderRadius:'12px',border:'1px solid #e5e7eb',fontSize:'12px'}}/>
              <Line type="monotone" dataKey="hired" stroke="#6366f1" strokeWidth={2.5} dot={{r:4}} name="Hired"/>
              <Line type="monotone" dataKey="target" stroke="#e5e7eb" strokeWidth={2} strokeDasharray="5 5" dot={false} name="Target"/>
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
