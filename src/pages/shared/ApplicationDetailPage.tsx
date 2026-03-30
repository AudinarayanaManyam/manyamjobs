import { useState } from 'react';
import { ArrowLeft, Star, Mail, Phone, Download, Video, Brain, Plus, Clock } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { StatusBadge, Avatar, ScoreRing, ProgressBar, Tabs, Dropdown } from '../../components/ui';
import type { ApplicationStatus } from '../../types';

export function ApplicationDetailPage() {
  const { applications, updateApplicationStatus, selectedId, setPage, showToast } = useApp();
  const app = applications.find(a => a.id === selectedId);
  const [tab, setTab] = useState('overview');
  const [newNote, setNewNote] = useState('');

  if (!app) return (
    <div className="text-center py-20">
      <p className="text-gray-500">Application not found.</p>
      <button onClick={() => setPage('recruiter-applications')} className="btn-secondary mt-4">Back to Applications</button>
    </div>
  );

  const PIPELINE_STAGES: ApplicationStatus[] = ['applied','screening','shortlisted','interview_scheduled','interviewed','offer_extended','selected'];
  const currentStageIdx = PIPELINE_STAGES.indexOf(app.status as ApplicationStatus);

  const addNote = () => {
    if (!newNote.trim()) return;
    showToast('Note added');
    setNewNote('');
  };

  return (
    <div className="space-y-5">
      <div>
        <button onClick={() => setPage('recruiter-applications')} className="flex items-center gap-1.5 text-sm text-brand-600 hover:underline mb-3 font-medium">
          <ArrowLeft size={14}/>Back to Applications
        </button>
        <div className="page-header">
          <div className="flex items-center gap-4">
            <Avatar name={app.candidateName} size="lg"/>
            <div>
              <h1 className="page-title">{app.candidateName}</h1>
              <p className="page-subtitle">{app.jobTitle} · {app.companyName}</p>
              <div className="flex gap-2 mt-1 flex-wrap">
                <StatusBadge status={app.status}/>
                <span className="badge badge-gray">via {app.source}</span>
                {app.tags.map(t => <span key={t} className="badge badge-brand text-xs">{t}</span>)}
              </div>
            </div>
          </div>
          <div className="flex gap-2 flex-wrap">
            <button onClick={() => showToast('Resume downloading')} className="btn-secondary flex items-center gap-2"><Download size={14}/>Resume</button>
            <button onClick={() => showToast(`Email sent to ${app.candidateName}`)} className="btn-secondary flex items-center gap-2"><Mail size={14}/>Email</button>
            <Dropdown align="right"
              trigger={<button className="btn-primary flex items-center gap-2">Update Status ▾</button>}
              items={([
                {status:'shortlisted',label:'Shortlist'},
                {status:'interview_scheduled',label:'Schedule Interview'},
                {status:'technical_round',label:'Technical Round'},
                {status:'offer_extended',label:'Extend Offer'},
                {status:'selected',label:'Mark as Hired'},
                {status:'on_hold',label:'Put on Hold'},
                {status:'rejected',label:'Reject'},
              ] as {status:ApplicationStatus,label:string}[]).map(s => ({
                label:s.label,
                onClick:() => { updateApplicationStatus(app.id, s.status); showToast(`Status updated to ${s.label}`); },
                danger: s.status === 'rejected',
              }))}/>
          </div>
        </div>
      </div>

      <div className="card p-5">
        <h3 className="font-bold text-sm text-gray-700 mb-4">Application Pipeline</h3>
        <div className="flex items-center overflow-x-auto gap-0">
          {PIPELINE_STAGES.map((stage, i) => (
            <div key={stage} className="flex items-center flex-shrink-0">
              <div className="flex flex-col items-center">
                <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold transition-all ${i < currentStageIdx?'bg-emerald-500 text-white':i===currentStageIdx?'bg-brand-600 text-white ring-4 ring-brand-100':'bg-gray-100 text-gray-400'}`}>
                  {i < currentStageIdx ? '✓' : i+1}
                </div>
                <span className={`text-[11px] mt-1 font-medium whitespace-nowrap capitalize ${i===currentStageIdx?'text-brand-700':i<currentStageIdx?'text-emerald-600':'text-gray-400'}`}>{stage.replace(/_/g,' ')}</span>
              </div>
              {i < PIPELINE_STAGES.length-1 && <div className={`w-10 md:w-16 h-0.5 -mt-5 ${i<currentStageIdx?'bg-emerald-400':'bg-gray-200'}`}/>}
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 card">
          <Tabs tabs={[{id:'overview',label:'Overview'},{id:'timeline',label:'Timeline'},{id:'interviews',label:'Interviews'},{id:'notes',label:'Notes'}]} activeTab={tab} onChange={setTab}/>
          <div className="p-5">
            {tab === 'overview' && (
              <div className="space-y-5">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {[{l:'Experience',v:`${app.experience} years`},{l:'Current CTC',v:`₹${app.currentCTC}L`},{l:'Expected CTC',v:`₹${app.expectedCTC}L`},{l:'Notice Period',v:app.noticePeriod}].map(f => (
                    <div key={f.l} className="bg-gray-50 rounded-xl p-3 text-center"><p className="text-xs text-gray-400 mb-0.5">{f.l}</p><p className="font-bold text-sm text-gray-900">{f.v}</p></div>
                  ))}
                </div>
                <div className="flex gap-6 items-center">
                  <ScoreRing score={app.atsScore} size={70} label="ATS Score"/>
                  <ScoreRing score={app.matchScore} size={70} label="Job Match"/>
                  <div className="flex-1">
                    <p className="text-xs font-semibold text-gray-500 mb-2">SCORE BREAKDOWN</p>
                    <div className="space-y-1.5">
                      {[{l:'Skills Match',v:app.matchScore},{l:'Experience',v:Math.min(100,app.experience*12)},{l:'Education',v:85}].map(b => (
                        <div key={b.l}><div className="flex justify-between text-xs mb-0.5"><span className="text-gray-500">{b.l}</span><span className="font-bold">{b.v}%</span></div><ProgressBar value={b.v}/></div>
                      ))}
                    </div>
                  </div>
                </div>
                {app.coverLetter && (
                  <div><h4 className="font-bold text-sm text-gray-800 mb-2">Cover Letter</h4><p className="text-sm text-gray-600 leading-relaxed bg-gray-50 rounded-xl p-4">{app.coverLetter}</p></div>
                )}
              </div>
            )}

            {tab === 'timeline' && (
              <div className="space-y-3">
                {app.timeline.map((event, i) => (
                  <div key={event.id} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-8 h-8 bg-brand-100 rounded-full flex items-center justify-center text-brand-600 font-bold text-xs">{i+1}</div>
                      {i < app.timeline.length-1 && <div className="w-0.5 h-6 bg-gray-200 mt-1"/>}
                    </div>
                    <div className="flex-1 pb-3">
                      <p className="font-bold text-sm text-gray-900">{event.action}</p>
                      <p className="text-xs text-gray-500">{event.description}</p>
                      <div className="flex gap-3 text-xs text-gray-400 mt-0.5">
                        <span>👤 {event.performedBy}</span>
                        <span>🕐 {new Date(event.performedAt).toLocaleString('en-IN',{dateStyle:'medium',timeStyle:'short'})}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {tab === 'interviews' && (
              <div className="space-y-3">
                <button onClick={() => showToast('Schedule interview form')} className="btn-secondary btn-sm flex items-center gap-1.5"><Plus size={13}/>Schedule Interview</button>
                {app.interviews?.length === 0 ? <p className="text-sm text-gray-400 text-center py-8">No interviews scheduled yet</p> : app.interviews?.map(int => (
                  <div key={int.id} className="border border-gray-200 rounded-xl p-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-bold text-gray-900 capitalize">{int.type.replace('_',' ')} Interview</p>
                        <p className="text-sm text-gray-500">{new Date(int.scheduledAt).toLocaleString('en-IN',{dateStyle:'medium',timeStyle:'short'})} · {int.duration}min</p>
                        <p className="text-xs text-gray-400">Interviewer: {int.interviewerName}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <StatusBadge status={int.status}/>
                        {int.rating && <div className="flex gap-0.5">{[1,2,3,4,5].map(s=><Star key={s} size={12} className={s<=int.rating!?'text-amber-400 fill-amber-400':'text-gray-300'}/>)}</div>}
                      </div>
                    </div>
                    {int.feedback && <p className="text-xs text-gray-600 mt-2 bg-gray-50 rounded-lg p-2 italic">"{int.feedback}"</p>}
                    {int.meetingLink && <a href="#" className="text-brand-600 text-xs flex items-center gap-1 mt-2 hover:underline"><Video size={12}/>Join Meeting</a>}
                  </div>
                ))}
              </div>
            )}

            {tab === 'notes' && (
              <div className="space-y-3">
                <div className="flex gap-2">
                  <input value={newNote} onChange={e=>setNewNote(e.target.value)} placeholder="Add a note..." className="form-input flex-1" onKeyDown={e=>e.key==='Enter'&&addNote()}/>
                  <button onClick={addNote} className="btn-primary">Add</button>
                </div>
                {app.notes.length === 0 ? <p className="text-sm text-gray-400 text-center py-8">No notes yet. Add your observations here.</p> : app.notes.map(note => (
                  <div key={note.id} className="bg-amber-50 border border-amber-200 rounded-xl p-3">
                    <p className="text-sm text-gray-800">{note.content}</p>
                    <div className="flex items-center gap-3 mt-1.5 text-xs text-gray-400">
                      <span>👤 {note.authorName}</span>
                      <span>🕐 {new Date(note.createdAt).toLocaleDateString('en-IN')}</span>
                      {note.isPrivate && <span className="badge badge-gray text-[10px]">Private</span>}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="space-y-4">
          <div className="card p-4">
            <h3 className="font-bold text-sm text-gray-800 mb-3">Contact</h3>
            <div className="space-y-2 text-sm">
              <p className="flex items-center gap-2 text-gray-600"><Mail size={14} className="text-gray-400"/>{app.candidateEmail}</p>
              <p className="flex items-center gap-2 text-gray-600"><Phone size={14} className="text-gray-400"/>{app.candidatePhone}</p>
            </div>
          </div>
          <div className="card p-4 bg-brand-50/50 border-brand-100">
            <div className="flex items-center gap-2 mb-2"><Brain size={16} className="text-brand-600"/><span className="font-bold text-sm text-brand-700">AI Recommendation</span></div>
            <p className="text-xs text-gray-600 leading-relaxed">{app.atsScore >= 85 ? 'Strong match. Skills align well with job requirements. Recommend fast-tracking to interview.' : app.atsScore >= 70 ? 'Good candidate. Skills partially match. Recommend skills test before interview.' : 'Lower match score. Review manually before proceeding.'}</p>
          </div>
          {app.status === 'rejected' && app.rejectionReason && (
            <div className="card p-4 bg-red-50 border-red-100">
              <p className="font-bold text-sm text-red-700 mb-1">Rejection Reason</p>
              <p className="text-xs text-red-600">{app.rejectionReason}</p>
            </div>
          )}
          {app.status === 'offer_extended' && app.offerAmount && (
            <div className="card p-4 bg-emerald-50 border-emerald-100">
              <p className="font-bold text-sm text-emerald-700 mb-1">Offer Extended</p>
              <p className="text-2xl font-display font-bold text-emerald-800">₹{app.offerAmount} LPA</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
