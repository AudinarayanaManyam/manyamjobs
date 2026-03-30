import { useState } from 'react';
import { Search, CheckCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { CANDIDATES } from '../../data/mockData';
import { StatCard, StatusBadge, Tabs, Avatar } from '../../components/ui';

export function MyApplicationsPage() {
  const { applications, setPage, currentUser } = useApp();
  const candidate = CANDIDATES.find(c => c.userId === currentUser?.id) || CANDIDATES[0];
  const myApps = applications.filter(a => a.candidateId === candidate.id);
  const [tab, setTab] = useState('all');

  const filtered = tab === 'all' ? myApps : myApps.filter(a => {
    if (tab === 'active') return !['rejected','withdrawn','selected'].includes(a.status);
    if (tab === 'interviews') return ['interview_scheduled','interviewed'].includes(a.status);
    if (tab === 'offers') return a.status === 'offer_extended';
    if (tab === 'rejected') return a.status === 'rejected';
    return true;
  });

  return (
    <div className="space-y-5">
      <div className="page-header">
        <div><h1 className="page-title">My Applications</h1><p className="page-subtitle">{myApps.length} total applications</p></div>
        <button onClick={() => setPage('candidate-jobs')} className="btn-primary flex items-center gap-2"><Search size={15}/>Find More Jobs</button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <StatCard title="Applied" value={myApps.length} icon="📋" color="brand"/>
        <StatCard title="Shortlisted" value={myApps.filter(a=>a.status==='shortlisted').length} icon="⭐" color="yellow"/>
        <StatCard title="Interviews" value={myApps.filter(a=>['interview_scheduled','interviewed'].includes(a.status)).length} icon="📅" color="purple"/>
        <StatCard title="Offers" value={myApps.filter(a=>a.status==='offer_extended').length} icon="🎉" color="green"/>
      </div>

      <div className="card">
        <div className="border-b border-gray-100">
          <Tabs tabs={[{id:'all',label:'All',count:myApps.length},{id:'active',label:'Active',count:myApps.filter(a=>!['rejected','withdrawn','selected'].includes(a.status)).length},{id:'interviews',label:'Interviews',count:myApps.filter(a=>['interview_scheduled','interviewed'].includes(a.status)).length},{id:'offers',label:'Offers',count:myApps.filter(a=>a.status==='offer_extended').length},{id:'rejected',label:'Rejected',count:myApps.filter(a=>a.status==='rejected').length}]} activeTab={tab} onChange={setTab}/>
        </div>

        {filtered.length === 0 ? (
          <div className="p-10 text-center">
            <div className="text-4xl mb-3">📋</div>
            <h3 className="font-bold text-gray-900">No applications</h3>
            <p className="text-sm text-gray-500 mt-1">{tab==='all'?'Start applying to jobs that match your skills':'No applications in this category'}</p>
            <button onClick={() => setPage('candidate-jobs')} className="btn-primary mt-4">Browse Jobs</button>
          </div>
        ) : (
          <div className="p-4 space-y-3">
            {filtered.map(app => (
              <div key={app.id} className={`border rounded-xl p-4 hover:shadow-sm transition-all ${app.status==='offer_extended'?'border-emerald-200 bg-emerald-50/30':app.status==='rejected'?'border-red-100 bg-red-50/20':app.status==='interview_scheduled'?'border-purple-200 bg-purple-50/20':'border-gray-200'}`}>
                <div className="flex items-start gap-3 flex-wrap">
                  <Avatar name={app.companyName} size="md"/>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 flex-wrap">
                      <div>
                        <h4 className="font-bold text-gray-900">{app.jobTitle}</h4>
                        <p className="text-brand-600 text-sm font-medium">{app.companyName}</p>
                        <p className="text-xs text-gray-400">Applied {new Date(app.appliedAt).toLocaleDateString('en-IN',{day:'2-digit',month:'long',year:'numeric'})} · via {app.source}</p>
                      </div>
                      <StatusBadge status={app.status}/>
                    </div>
                    <div className="flex gap-2 mt-2 flex-wrap">
                      {app.timeline.slice(-3).map(t => (
                        <span key={t.id} className="text-[11px] text-gray-400 flex items-center gap-1">
                          <span className="w-1 h-1 bg-gray-300 rounded-full"/>
                          {t.action}
                        </span>
                      ))}
                    </div>
                    {app.status === 'offer_extended' && app.offerAmount && (
                      <div className="mt-2 bg-emerald-100 rounded-lg px-3 py-2">
                        <p className="text-sm font-bold text-emerald-800">🎉 Offer: ₹{app.offerAmount} LPA</p>
                        <div className="flex gap-2 mt-2">
                          <button className="btn-sm btn-success flex items-center gap-1"><CheckCircle size={12}/>Accept Offer</button>
                          <button className="btn-sm btn-secondary">Negotiate</button>
                          <button className="btn-sm text-red-600 hover:bg-red-50 border border-red-200 rounded-lg text-xs font-semibold px-2 py-1">Decline</button>
                        </div>
                      </div>
                    )}
                    {app.status === 'interview_scheduled' && app.interviews?.[0] && (
                      <div className="mt-2 bg-purple-50 rounded-lg px-3 py-2 flex items-center gap-3">
                        <div className="text-sm">
                          <p className="font-bold text-purple-800">Interview Scheduled</p>
                          <p className="text-xs text-purple-600">{new Date(app.interviews[0].scheduledAt).toLocaleString('en-IN',{dateStyle:'medium',timeStyle:'short'})}</p>
                        </div>
                        <button className="btn-sm btn-primary ml-auto flex items-center gap-1">Join Interview</button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
