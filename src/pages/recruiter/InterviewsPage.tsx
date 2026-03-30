import { useState } from 'react';
import { Plus, Star, Video, Calendar, Clock, Briefcase, MapPin, Phone, Mail, Users, FileText, CheckCircle, Copy, ExternalLink, X, AlertCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { StatCard, Tabs, EmptyState, Alert, Modal, Avatar, Select } from '../../components/ui';

export function InterviewsPage() {
  const { applications, showToast } = useApp();
  const [tab, setTab] = useState('upcoming');
  const [scheduleOpen, setScheduleOpen] = useState(false);
  const [joinModal, setJoinModal] = useState<string|null>(null);
  const [rescheduleModal, setRescheduleModal] = useState<string|null>(null);
  const [rescheduleForm, setRescheduleForm] = useState({ date: '', time: '', duration: '60', reason: '' });

  const [scheduleForm, setScheduleForm] = useState({
    candidateId: '',
    jobId: '',
    type: 'video',
    date: '',
    time: '',
    duration: '60',
    interviewer: '',
    meetingLink: '',
    location: '',
    notes: ''
  });

  const allInterviews = applications.flatMap(app =>
    (app.interviews||[]).map(int => ({ ...int, app }))
  );
  const upcoming = allInterviews.filter(i => i.status === 'scheduled');
  const completed = allInterviews.filter(i => i.status === 'completed');
  const today = allInterviews.filter(i => i.status === 'scheduled' && new Date(i.scheduledAt).toDateString() === new Date().toDateString());

  const typeIcons: Record<string, string> = { phone:'📞', video:'📹', in_person:'🏢', technical:'💻', hr:'👤', final:'🎯' };
  const typeLabels: Record<string, string> = { phone:'Phone Screen', video:'Video Call', in_person:'In Person', technical:'Technical Round', hr:'HR Round', final:'Final Round' };

  const displayList = tab === 'upcoming' ? upcoming : completed;
  const selectedInterview = allInterviews.find(i => i.id === joinModal);

  const interviewTypes = [
    { value: 'phone', label: 'Phone Screen', icon: '📞', desc: 'Initial screening call' },
    { value: 'video', label: 'Video Call', icon: '📹', desc: 'Virtual interview via video' },
    { value: 'technical', label: 'Technical Round', icon: '💻', desc: 'Technical assessment' },
    { value: 'hr', label: 'HR Round', icon: '👤', desc: 'HR discussion' },
    { value: 'final', label: 'Final Round', icon: '🎯', desc: 'Final interview' },
    { value: 'in_person', label: 'In Person', icon: '🏢', desc: 'On-site interview' },
  ];

  const handleSchedule = () => {
    if (!scheduleForm.candidateId || !scheduleForm.jobId || !scheduleForm.date || !scheduleForm.time) {
      showToast('Please fill in all required fields', 'warning');
      return;
    }
    setScheduleOpen(false);
    showToast('Interview scheduled successfully! Candidates will be notified via email.', 'success');
    setScheduleForm({
      candidateId: '', jobId: '', type: 'video', date: '', time: '', duration: '60',
      interviewer: '', meetingLink: '', location: '', notes: ''
    });
  };

  const handleJoin = () => {
    setJoinModal(null);
    showToast('Opening video meeting...', 'info');
  };

  const handleCopyLink = () => {
    showToast('Meeting link copied to clipboard!', 'success');
  };

  const handleReschedule = () => {
    if (!rescheduleForm.date || !rescheduleForm.time) {
      showToast('Please select new date and time', 'warning');
      return;
    }
    setRescheduleModal(null);
    showToast('Interview rescheduled! Candidate has been notified.', 'success');
    setRescheduleForm({ date: '', time: '', duration: '60', reason: '' });
  };

  return (
    <div className="space-y-5">
      <div className="page-header">
        <div><h1 className="page-title">Interviews</h1><p className="page-subtitle">{upcoming.length} upcoming · {completed.length} completed</p></div>
        <button onClick={() => setScheduleOpen(true)} className="btn-primary flex items-center gap-2"><Plus size={15}/>Schedule Interview</button>
      </div>

      {today.length > 0 && (
        <Alert type="warning" title={`${today.length} Interview(s) Today!`} message={`You have interviews scheduled for today. Don't forget to prepare!`}/>
      )}

      <div className="grid grid-cols-3 gap-4">
        <StatCard title="Today" value={today.length} icon="📅" color="yellow"/>
        <StatCard title="This Week" value={upcoming.length} icon="📆" color="brand"/>
        <StatCard title="Completed" value={completed.length} icon="✅" color="green"/>
      </div>

      <div className="card">
        <div className="border-b border-gray-100">
          <Tabs tabs={[{id:'upcoming',label:'Upcoming',count:upcoming.length},{id:'completed',label:'Completed',count:completed.length}]} activeTab={tab} onChange={setTab}/>
        </div>

        {displayList.length === 0 ? <EmptyState icon="📅" title="No interviews" description={tab==='upcoming'?'No upcoming interviews scheduled':'No completed interviews yet'}/> : (
          <div className="p-4 space-y-3">
            {displayList.map(int => (
              <div key={int.id} className={`flex items-center gap-4 p-4 rounded-xl border ${int.status==='scheduled'?'bg-purple-50/30 border-purple-200':'bg-gray-50 border-gray-200'}`}>
                <div className="text-3xl flex-shrink-0">{typeIcons[int.type]||'📋'}</div>
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-sm text-gray-900">{int.app.candidateName}</p>
                  <p className="text-xs text-gray-500">{int.app.jobTitle} · {typeLabels[int.type]}</p>
                  <p className="text-xs text-gray-400 mt-0.5">Interviewer: {int.interviewerName}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="font-semibold text-sm text-gray-800">{new Date(int.scheduledAt).toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'})}</p>
                  <p className="text-xs text-gray-500">{new Date(int.scheduledAt).toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'})} · {int.duration}min</p>
                  {int.rating && <div className="flex justify-end gap-0.5 mt-1">{[1,2,3,4,5].map(s=><Star key={s} size={11} className={s<=int.rating!?'text-amber-400 fill-amber-400':'text-gray-300'}/>)}</div>}
                </div>
                <div className="flex gap-2 flex-shrink-0">
                  {int.status==='scheduled' && <>
                    <button onClick={() => setJoinModal(int.id)} className="btn-sm btn-primary flex items-center gap-1"><Video size={12}/>Join</button>
                    <button onClick={() => { setRescheduleForm({ date: '', time: '', duration: int.duration.toString(), reason: '' }); setRescheduleModal(int.id); }} className="btn-sm btn-secondary">Reschedule</button>
                  </>}
                  {int.status==='completed' && int.feedback && (
                    <div className="text-xs text-gray-500 max-w-xs truncate">{int.feedback}</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Join Interview Modal */}
      <Modal open={!!joinModal} onClose={() => setJoinModal(null)} title="" size="lg">
        {selectedInterview && (
          <div>
            <div className="bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-700 -m-6 mb-6 p-6 text-white rounded-t-xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center text-4xl">
                    {typeIcons[selectedInterview.type]}
                  </div>
                  <div>
                    <p className="text-purple-200 text-sm">Ready to start</p>
                    <h2 className="text-2xl font-bold">{typeLabels[selectedInterview.type]}</h2>
                    <p className="text-purple-200 text-sm mt-1">with {selectedInterview.app.candidateName}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-purple-200 text-sm">Scheduled for</p>
                  <p className="font-bold">{new Date(selectedInterview.scheduledAt).toLocaleDateString('en-IN',{weekday:'long',day:'2-digit',month:'short'})}</p>
                  <p className="text-purple-200">{new Date(selectedInterview.scheduledAt).toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'})}</p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              {/* Candidate Info */}
              <div className="bg-gradient-to-r from-gray-50 to-slate-50 rounded-xl p-4 border border-gray-200">
                <div className="flex items-center gap-4">
                  <Avatar name={selectedInterview.app.candidateName} size="lg"/>
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-900 text-lg">{selectedInterview.app.candidateName}</h3>
                    <p className="text-brand-600 font-medium">{selectedInterview.app.jobTitle}</p>
                    <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                      <span className="flex items-center gap-1"><Briefcase size={14}/>{selectedInterview.app.experience}y experience</span>
                      <span className="flex items-center gap-1"><Mail size={14}/>{selectedInterview.app.candidateEmail}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Interview Details */}
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-blue-50 rounded-xl p-4 text-center border border-blue-100">
                  <p className="text-xs text-blue-600 font-medium mb-1">Duration</p>
                  <p className="text-xl font-bold text-blue-700">{selectedInterview.duration} min</p>
                </div>
                <div className="bg-purple-50 rounded-xl p-4 text-center border border-purple-100">
                  <p className="text-xs text-purple-600 font-medium mb-1">Interviewer</p>
                  <p className="text-lg font-bold text-purple-700">{selectedInterview.interviewerName}</p>
                </div>
                <div className="bg-emerald-50 rounded-xl p-4 text-center border border-emerald-100">
                  <p className="text-xs text-emerald-600 font-medium mb-1">Round</p>
                  <p className="text-lg font-bold text-emerald-700 capitalize">{selectedInterview.type.replace('_', ' ')}</p>
                </div>
              </div>

              {/* Meeting Link */}
              <div className="bg-gradient-to-r from-slate-50 to-gray-50 rounded-xl p-4 border border-gray-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-brand-100 rounded-xl flex items-center justify-center">
                      <Video size={24} className="text-brand-600"/>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Meeting Link</p>
                      <p className="font-mono text-sm text-brand-600">https://meet.company.com/interview-{selectedInterview.id}</p>
                    </div>
                  </div>
                  <button onClick={handleCopyLink} className="btn-secondary btn-sm flex items-center gap-2">
                    <Copy size={14}/>Copy Link
                  </button>
                </div>
              </div>

              {/* Preparation Tips */}
              <div className="bg-amber-50 rounded-xl p-4 border border-amber-200">
                <div className="flex items-start gap-3">
                  <AlertCircle size={20} className="text-amber-600 flex-shrink-0 mt-0.5"/>
                  <div>
                    <p className="font-bold text-amber-800">Preparation Tips</p>
                    <ul className="text-sm text-amber-700 mt-2 space-y-1">
                      <li>• Review the candidate's resume and work history</li>
                      <li>• Prepare questions based on job requirements</li>
                      <li>• Have the job description handy for reference</li>
                      <li>• Test your audio and video before joining</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-6 pt-4 border-t">
              <button onClick={() => setJoinModal(null)} className="btn-secondary">Close</button>
              <button onClick={handleJoin} className="btn-primary flex items-center gap-2">
                <ExternalLink size={16}/>Join Interview Now
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Reschedule Interview Modal */}
      <Modal open={!!rescheduleModal} onClose={() => setRescheduleModal(null)} title="Reschedule Interview" size="md"
        footer={
          <div className="flex justify-end gap-3">
            <button onClick={() => setRescheduleModal(null)} className="btn-secondary">Cancel</button>
            <button onClick={handleReschedule} className="btn-primary flex items-center gap-2">
              <Calendar size={14}/>Confirm Reschedule
            </button>
          </div>
        }>
        {(() => {
          const interview = allInterviews.find(i => i.id === rescheduleModal);
          if (!interview) return null;
          return (
            <div className="space-y-5">
              {/* Current Schedule */}
              <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                <p className="text-xs text-red-600 font-medium mb-2">Current Schedule</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center text-2xl">
                    {typeIcons[interview.type]}
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">{typeLabels[interview.type]}</p>
                    <p className="text-sm text-gray-600">{new Date(interview.scheduledAt).toLocaleDateString('en-IN',{weekday:'long',day:'2-digit',month:'short',year:'numeric'})} at {new Date(interview.scheduledAt).toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'})}</p>
                    <p className="text-sm text-gray-500">with {interview.app.candidateName}</p>
                  </div>
                </div>
              </div>

              {/* New Schedule */}
              <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 rounded-xl p-4">
                <p className="text-xs text-emerald-600 font-medium mb-3">New Schedule</p>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="form-label">New Date *</label>
                    <input
                      type="date"
                      className="form-input"
                      value={rescheduleForm.date}
                      onChange={e => setRescheduleForm(p => ({...p, date: e.target.value}))}
                    />
                  </div>
                  <div>
                    <label className="form-label">New Time *</label>
                    <input
                      type="time"
                      className="form-input"
                      value={rescheduleForm.time}
                      onChange={e => setRescheduleForm(p => ({...p, time: e.target.value}))}
                    />
                  </div>
                </div>
                <div className="mt-4">
                  <label className="form-label">Duration</label>
                  <select
                    className="form-select"
                    value={rescheduleForm.duration}
                    onChange={e => setRescheduleForm(p => ({...p, duration: e.target.value}))}
                  >
                    <option value="30">30 minutes</option>
                    <option value="45">45 minutes</option>
                    <option value="60">60 minutes</option>
                    <option value="90">90 minutes</option>
                    <option value="120">2 hours</option>
                  </select>
                </div>
              </div>

              {/* Reason for Reschedule */}
              <div>
                <label className="form-label">Reason for Reschedule *</label>
                <select
                  className="form-select"
                  value={rescheduleForm.reason}
                  onChange={e => setRescheduleForm(p => ({...p, reason: e.target.value}))}
                >
                  <option value="">Select reason...</option>
                  <option value="schedule_conflict">Schedule Conflict</option>
                  <option value="candidate_request">Candidate Request</option>
                  <option value="emergency">Emergency</option>
                  <option value="interviewer_unavailable">Interviewer Unavailable</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <Alert type="warning" message="Both candidate and interviewer will be notified of the schedule change via email."/>
            </div>
          );
        })()}
      </Modal>

      {/* Schedule Interview Modal */}
      <Modal open={scheduleOpen} onClose={() => setScheduleOpen(false)} title="Schedule New Interview" size="lg"
        footer={
          <div className="flex justify-end gap-3">
            <button onClick={() => setScheduleOpen(false)} className="btn-secondary">Cancel</button>
            <button onClick={handleSchedule} className="btn-primary flex items-center gap-2"><Calendar size={14}/>Schedule Interview</button>
          </div>
        }>
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-6 bg-purple-600 rounded-full flex items-center justify-center text-white text-xs font-bold">1</div>
              <h3 className="font-bold text-gray-900">Select Candidate & Position</h3>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="form-label">Candidate *</label>
                <select className="form-select" value={scheduleForm.candidateId} onChange={e => setScheduleForm(p => ({...p, candidateId: e.target.value}))}>
                  <option value="">Select candidate...</option>
                  {applications.map(app => (
                    <option key={app.id} value={app.candidateId}>{app.candidateName}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="form-label">Job Position *</label>
                <select className="form-select" value={scheduleForm.jobId} onChange={e => setScheduleForm(p => ({...p, jobId: e.target.value}))}>
                  <option value="">Select job...</option>
                  {[...new Map(applications.map(a => [a.jobId, a])).values()].map(app => (
                    <option key={app.jobId} value={app.jobId}>{app.jobTitle} at {app.companyName}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center text-white text-xs font-bold">2</div>
              <h3 className="font-bold text-gray-900">Interview Type</h3>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {interviewTypes.map(type => (
                <button key={type.value} onClick={() => setScheduleForm(p => ({...p, type: type.value}))}
                  className={`p-3 rounded-xl border-2 transition-all text-left ${scheduleForm.type === type.value ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'}`}>
                  <span className="text-2xl">{type.icon}</span>
                  <p className="font-semibold text-sm text-gray-900 mt-1">{type.label}</p>
                  <p className="text-xs text-gray-500">{type.desc}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-6 bg-amber-600 rounded-full flex items-center justify-center text-white text-xs font-bold">3</div>
              <h3 className="font-bold text-gray-900">Schedule Details</h3>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="form-label">Date *</label>
                <input type="date" className="form-input" value={scheduleForm.date} onChange={e => setScheduleForm(p => ({...p, date: e.target.value}))}/>
              </div>
              <div>
                <label className="form-label">Time *</label>
                <input type="time" className="form-input" value={scheduleForm.time} onChange={e => setScheduleForm(p => ({...p, time: e.target.value}))}/>
              </div>
              <div>
                <label className="form-label">Duration</label>
                <select className="form-select" value={scheduleForm.duration} onChange={e => setScheduleForm(p => ({...p, duration: e.target.value}))}>
                  <option value="30">30 minutes</option>
                  <option value="45">45 minutes</option>
                  <option value="60">60 minutes</option>
                  <option value="90">90 minutes</option>
                  <option value="120">2 hours</option>
                </select>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-6 bg-emerald-600 rounded-full flex items-center justify-center text-white text-xs font-bold">4</div>
              <h3 className="font-bold text-gray-900">Interviewer & Location</h3>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="form-label">Interviewer Name</label>
                <input type="text" className="form-input" placeholder="e.g. Priya Nair" value={scheduleForm.interviewer} onChange={e => setScheduleForm(p => ({...p, interviewer: e.target.value}))}/>
              </div>
              <div>
                <label className="form-label">Meeting Link / Location</label>
                <input type="text" className="form-input" placeholder={scheduleForm.type === 'in_person' ? 'Office address' : 'Zoom/Meet link'} value={scheduleForm.meetingLink} onChange={e => setScheduleForm(p => ({...p, meetingLink: e.target.value}))}/>
              </div>
            </div>
          </div>

          <div>
            <label className="form-label">Notes for Candidate (Optional)</label>
            <textarea className="form-input resize-none" rows={3} placeholder="Any specific instructions..." value={scheduleForm.notes} onChange={e => setScheduleForm(p => ({...p, notes: e.target.value}))}/>
          </div>

          <Alert type="info" message="The candidate will receive an email notification with all interview details and a calendar invite."/>
        </div>
      </Modal>
    </div>
  );
}
