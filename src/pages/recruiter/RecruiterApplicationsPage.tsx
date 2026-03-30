import { useState, useMemo } from 'react';
import { Eye, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { StatusBadge, Avatar, ScoreRing, Modal, SearchInput, Select, Pagination } from '../../components/ui';
import type { ApplicationStatus } from '../../types';

export function RecruiterApplicationsPage() {
  const { applications, updateApplicationStatus, setPage, setSelectedId, showToast } = useApp();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [jobFilter, setJobFilter] = useState('');
  const [page2, setPage2] = useState(1);
  const [scheduleOpen, setScheduleOpen] = useState<string|null>(null);
  const PER = 10;

  const filtered = useMemo(() => applications.filter(app => {
    const ms = !search || app.candidateName.toLowerCase().includes(search.toLowerCase());
    const mst = !statusFilter || app.status === statusFilter;
    const mj = !jobFilter || app.jobId === jobFilter;
    return ms && mst && mj;
  }), [applications, search, statusFilter, jobFilter]);

  const paginated = filtered.slice((page2-1)*PER, page2*PER);
  const jobOpts = [...new Set(applications.map(a => a.jobId))].map(id => ({ value:id, label:applications.find(a=>a.jobId===id)?.jobTitle||id }));

  const ACTION_BUTTONS: { status: ApplicationStatus; label: string; color: string }[] = [
    { status:'shortlisted', label:'Shortlist', color:'bg-brand-600 text-white hover:bg-brand-700' },
    { status:'interview_scheduled', label:'Schedule Interview', color:'bg-purple-600 text-white hover:bg-purple-700' },
    { status:'selected', label:'Select', color:'bg-emerald-600 text-white hover:bg-emerald-700' },
    { status:'rejected', label:'Reject', color:'bg-red-100 text-red-700 hover:bg-red-200' },
  ];

  return (
    <div className="space-y-5">
      <div className="page-header">
        <div><h1 className="page-title">Applications</h1><p className="page-subtitle">{applications.length} total · {applications.filter(a=>a.status==='applied').length} pending review</p></div>
        <div className="flex gap-2">
          <button onClick={() => setPage('recruiter-pipeline')} className="btn-secondary flex items-center gap-2">🔢 Pipeline View</button>
        </div>
      </div>

      <div className="card p-4 flex flex-wrap gap-3">
        <SearchInput value={search} onChange={v => { setSearch(v); setPage2(1); }} placeholder="Search candidates..." className="flex-1 min-w-48"/>
        <Select value={statusFilter} onChange={v => { setStatusFilter(v); setPage2(1); }} options={[{value:'applied',label:'Applied'},{value:'shortlisted',label:'Shortlisted'},{value:'interview_scheduled',label:'Interview Scheduled'},{value:'selected',label:'Selected'},{value:'rejected',label:'Rejected'},{value:'offer_extended',label:'Offer Extended'}]} placeholder="All Statuses" className="min-w-40"/>
        <Select value={jobFilter} onChange={v => { setJobFilter(v); setPage2(1); }} options={jobOpts} placeholder="All Jobs" className="min-w-48"/>
        {(search||statusFilter||jobFilter)&&<button onClick={()=>{setSearch('');setStatusFilter('');setJobFilter('');}} className="btn-ghost btn-sm text-red-500 flex items-center gap-1"><X size={13}/>Clear</button>}
      </div>

      <div className="table-container">
        <table className="table">
          <thead className="table-head"><tr>
            <th className="table-th">Candidate</th>
            <th className="table-th">Job Applied</th>
            <th className="table-th">Scores</th>
            <th className="table-th">Details</th>
            <th className="table-th">Status</th>
            <th className="table-th min-w-[280px]">Actions</th>
          </tr></thead>
          <tbody>
            {paginated.map(app => (
              <tr key={app.id} className="table-row">
                <td className="table-td">
                  <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => { setSelectedId(app.id); setPage('application-detail'); }}>
                    <Avatar name={app.candidateName} size="sm"/>
                    <div>
                      <p className="font-semibold text-sm text-gray-900 hover:text-brand-600">{app.candidateName}</p>
                      <p className="text-xs text-gray-400">{app.candidateEmail}</p>
                      <div className="flex gap-2 mt-0.5">{app.tags.slice(0,2).map(t=><span key={t} className="text-[10px] bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded-full">{t}</span>)}</div>
                    </div>
                  </div>
                </td>
                <td className="table-td"><p className="font-medium text-sm text-gray-800">{app.jobTitle}</p><p className="text-xs text-gray-400">{app.companyName}</p><p className="text-xs text-gray-400">via {app.source}</p></td>
                <td className="table-td">
                  <div className="flex gap-2">
                    <ScoreRing score={app.atsScore} size={40} label="ATS"/>
                    <ScoreRing score={app.matchScore} size={40} label="Match"/>
                  </div>
                </td>
                <td className="table-td">
                  <p className="text-xs text-gray-600">{app.experience}y · ₹{app.currentCTC}→{app.expectedCTC}L</p>
                  <p className="text-xs text-gray-400">{app.noticePeriod}</p>
                  {app.interviews?.length > 0 && <p className="text-xs text-purple-600 font-medium">{app.interviews.length} interview(s)</p>}
                </td>
                <td className="table-td"><StatusBadge status={app.status}/><p className="text-xs text-gray-400 mt-1">{new Date(app.appliedAt).toLocaleDateString('en-IN',{day:'2-digit',month:'short'})}</p></td>
                <td className="table-td">
                  <div className="flex flex-wrap gap-1.5">
                    {ACTION_BUTTONS.filter(a => a.status !== app.status).slice(0,2).map(a => (
                      <button key={a.status} onClick={() => {
                        if (a.status === 'interview_scheduled') setScheduleOpen(app.id);
                        else { updateApplicationStatus(app.id, a.status); showToast(`Status updated to ${a.label}`); }
                      }} className={`text-xs font-semibold px-2.5 py-1.5 rounded-lg transition-colors ${a.color}`}>{a.label}</button>
                    ))}
                    <button onClick={() => { setSelectedId(app.id); setPage('application-detail'); }} className="btn-icon"><Eye size={14}/></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="px-4"><Pagination page={page2} total={filtered.length} perPage={PER} onChange={setPage2}/></div>
      </div>

      <Modal open={!!scheduleOpen} onClose={() => setScheduleOpen(null)} title="Schedule Interview" size="md"
        footer={<div className="flex justify-end gap-3">
          <button onClick={() => setScheduleOpen(null)} className="btn-secondary">Cancel</button>
          <button onClick={() => { if(scheduleOpen) updateApplicationStatus(scheduleOpen,'interview_scheduled'); setScheduleOpen(null); showToast('Interview scheduled!'); }} className="btn-primary">Schedule</button>
        </div>}>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div><label className="form-label">Interview Type</label><select className="form-select"><option>Phone Screen</option><option>Video Call</option><option>In Person</option><option>Technical Round</option><option>HR Round</option><option>Final Round</option></select></div>
            <div><label className="form-label">Duration</label><select className="form-select"><option>30 minutes</option><option>45 minutes</option><option>60 minutes</option><option>90 minutes</option></select></div>
            <div><label className="form-label">Date & Time</label><input type="datetime-local" className="form-input"/></div>
            <div><label className="form-label">Interviewer</label><select className="form-select"><option>Priya Nair</option><option>Vikram Singh</option><option>Engineering Lead</option></select></div>
          </div>
          <div><label className="form-label">Meeting Link / Location</label><input className="form-input" placeholder="Zoom / Meet link or office address"/></div>
          <div><label className="form-label">Notes for Candidate</label><textarea className="form-input resize-none" rows={2} placeholder="Any specific instructions for the candidate..."/></div>
        </div>
      </Modal>
    </div>
  );
}
