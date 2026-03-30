import { useMemo } from 'react';
import { Search, MapPin, Brain, ChevronRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { CANDIDATES } from '../../data/mockData';
import { StatCard, StatusBadge, ProgressBar, Avatar } from '../../components/ui';
import { Button } from '../../components/ui/Button';
export function CandidateDashboard() {
  const { applications, jobs, setPage, currentUser } = useApp();
  const candidate = CANDIDATES.find(c => c.userId === currentUser?.id) || CANDIDATES[0];
  const myApps = applications.filter(a => a.candidateId === candidate.id);

  const aiMatches = useMemo(() => jobs.filter(j => j.skillsRequired.some(s => candidate.skills.includes(s))).slice(0,4), [jobs, candidate]);

  const profileTips = [
    {done:true,tip:'Basic info complete'},{done:true,tip:'Resume uploaded'},{done:true,tip:'Skills added'},
    {done:false,tip:'Add profile photo'},{done:!!candidate.linkedIn,tip:'Link LinkedIn profile'},
    {done:false,tip:'Add expected salary'},{done:!!candidate.summary,tip:'Write profile summary'},
  ];
  const completedTips = profileTips.filter(t => t.done).length;

  return (
    <div className="space-y-6">
      <div className="page-header">
        <div>
          <h1 className="page-title">Hello, {currentUser?.name.split(' ')[0]}! 👋</h1>
          <p className="page-subtitle">Your career dashboard</p>
        </div>
        <Button onClick={() => setPage('candidate-jobs')} variant='primary'  leftIcon={<Search size={15}/>}>Browse Jobs</Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="card p-5">
          <div className="flex items-center gap-3 mb-4">
            <Avatar name={candidate.name} size="xl"/>
            <div>
              <h3 className="font-display font-bold text-gray-900">{candidate.name}</h3>
              <p className="text-brand-600 text-sm font-medium">{candidate.headline}</p>
              <p className="text-xs text-gray-400 flex items-center gap-1 mt-0.5"><MapPin size={10}/>{candidate.location}</p>
            </div>
          </div>
          <div className="mb-4">
            <div className="flex justify-between text-sm mb-1.5">
              <span className="font-semibold text-gray-700">Profile Completeness</span>
              <span className="font-bold text-brand-600">{Math.round(completedTips/profileTips.length*100)}%</span>
            </div>
            <ProgressBar value={completedTips} max={profileTips.length} color="bg-brand-500"/>
          </div>
          <div className="space-y-1.5">
            {profileTips.filter(t => !t.done).slice(0,3).map(t => (
              <div key={t.tip} className="flex items-center gap-2 text-xs text-gray-500">
                <div className="w-4 h-4 border-2 border-gray-300 rounded-full flex-shrink-0"/>
                {t.tip}
              </div>
            ))}
          </div>
          <button onClick={() => setPage('candidate-profile')} className="btn-secondary w-full mt-4 btn-sm">Complete Profile</button>
        </div>

        <div className="lg:col-span-2 grid grid-cols-2 gap-3">
          <StatCard title="Applications" value={myApps.length} subtitle="total applied" icon="📋" color="brand"/>
          <StatCard title="Interviews" value={myApps.filter(a=>a.status==='interview_scheduled'||a.status==='interviewed').length} subtitle="scheduled" icon="📅" color="purple"/>
          <StatCard title="Shortlisted" value={myApps.filter(a=>a.status==='shortlisted').length} subtitle="by recruiters" icon="⭐" color="green"/>
          <StatCard title="Offers" value={myApps.filter(a=>a.status==='offer_extended').length} subtitle="received" icon="🎉" color="yellow"/>
        </div>
      </div>

      <div className="card p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2"><Brain size={18} className="text-brand-600"/><h3 className="font-display font-bold text-gray-900">AI-Matched Jobs for You</h3></div>
          <button onClick={() => setPage('candidate-jobs')} className="btn-ghost btn-sm flex items-center gap-1">View all <ChevronRight size={13}/></button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {aiMatches.map(job => {
            const matchedSkills = job.skillsRequired.filter(s => candidate.skills.includes(s));
            const matchScore = Math.round((matchedSkills.length/job.skillsRequired.length)*100);
            return (
              <div key={job.id} className="border border-gray-200 rounded-xl p-4 hover:border-brand-300 hover:shadow-sm transition-all cursor-pointer" onClick={() => setPage('candidate-jobs')}>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div><h4 className="font-bold text-gray-900 text-sm">{job.title}</h4><p className="text-xs text-brand-600 font-medium">{job.companyName}</p></div>
                  <div className="text-center flex-shrink-0"><span className={`font-display font-bold text-lg ${matchScore>=70?'text-emerald-600':'text-amber-600'}`}>{matchScore}%</span><p className="text-xs text-gray-400">match</p></div>
                </div>
                <div className="flex gap-3 text-xs text-gray-500 mb-2"><span>📍 {job.location}</span><span>💰 ₹{job.salaryMin}–{job.salaryMax}L</span></div>
                <div className="flex flex-wrap gap-1">
                  {matchedSkills.slice(0,3).map(s => <span key={s} className="text-[11px] bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-full">✓ {s}</span>)}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {myApps.length > 0 && (
        <div className="card overflow-hidden">
          <div className="flex items-center justify-between p-5 border-b border-gray-100">
            <h3 className="font-display font-bold text-gray-900">My Applications</h3>
            <button onClick={() => setPage('candidate-applications')} className="btn-ghost btn-sm flex items-center gap-1">View all <ChevronRight size={13}/></button>
          </div>
          <div className="p-4 space-y-3">
            {myApps.slice(0,4).map(app => (
              <div key={app.id} className="flex items-center gap-3 p-3 rounded-xl border border-gray-100 hover:bg-gray-50 transition-colors">
                <Avatar name={app.companyName} size="sm"/>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm text-gray-900 truncate">{app.jobTitle}</p>
                  <p className="text-xs text-gray-400">{app.companyName} · {new Date(app.appliedAt).toLocaleDateString('en-IN',{day:'2-digit',month:'short'})}</p>
                </div>
                <StatusBadge status={app.status}/>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
