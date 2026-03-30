import { useState, useMemo } from 'react';
import { Eye, Download, Mail, MapPin, Briefcase, GraduationCap, Award, Phone, Linkedin, Github, Clock, X, FileText, Send, CheckCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ALL_SKILLS, JOBS, CANDIDATES } from '../../data/mockData';
import type { Candidate } from '../../types';
import { Avatar, ScoreRing, SearchInput, EmptyState, Modal, Tabs, StatusBadge, ProgressBar } from '../../components/ui';

export function CandidateSearchPage() {
  const { candidates, setSelectedId, showToast } = useApp();
  const [search, setSearch] = useState('');
  const [skillFilter, setSkillFilter] = useState<string[]>([]);
  const [expMin, setExpMin] = useState('');
  const [ctcMax, setCtcMax] = useState('');
  const [available, setAvailable] = useState(false);

  const [viewCandidate, setViewCandidate] = useState<string|null>(null);
  const [inviteModal, setInviteModal] = useState<string|null>(null);
  const [downloadModal, setDownloadModal] = useState<Candidate|null>(null);
  const [candidateTab, setCandidateTab] = useState('profile');
  const [inviteForm, setInviteForm] = useState({ jobId:'', message:'' });

  const filtered = useMemo(() => candidates.filter(c => {
    const ms = !search || c.name.toLowerCase().includes(search.toLowerCase()) || c.skills.some(s=>s.toLowerCase().includes(search.toLowerCase()));
    const msk = skillFilter.length===0 || skillFilter.some(sf => c.skills.some(s=>s.toLowerCase().includes(sf.toLowerCase())));
    const me = !expMin || c.experience >= parseInt(expMin);
    const mc = !ctcMax || c.expectedCTC <= parseInt(ctcMax);
    const mav = !available || c.isAvailable;
    return ms && msk && me && mc && mav;
  }), [candidates, search, skillFilter, expMin, ctcMax, available]);

  const selectedCandidate = candidates.find(c => c.id === viewCandidate);

  const handleViewProfile = (candidateId: string) => {
    setViewCandidate(candidateId);
    setCandidateTab('profile');
  };

  const handleDownloadResume = (candidate: Candidate) => {
    setDownloadModal(candidate);
    setTimeout(() => {
      showToast(`${candidate.resumeName} downloaded successfully!`, 'success');
    }, 1500);
  };

  const handleInvite = (candidateId: string) => {
    setInviteModal(candidateId);
    setInviteForm({ jobId:'', message:'' });
  };

  const handleSendInvite = () => {
    const selectedJob = JOBS.find(j => j.id === inviteForm.jobId);
    showToast(`Invitation sent to candidate for ${selectedJob?.title || 'selected job'}!`, 'success');
    setInviteModal(null);
  };

  return (
    <div className="space-y-5">
      <div className="page-header">
        <div><h1 className="page-title">Candidate Search</h1><p className="page-subtitle">Search through {candidates.length} profiles</p></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        <div className="space-y-4">
          <div className="card p-4 space-y-4">
            <h3 className="font-bold text-sm text-gray-800">Filters</h3>
            <div>
              <label className="form-label text-xs">Search</label>
              <SearchInput value={search} onChange={setSearch} placeholder="Name, skills..."/>
            </div>
            <div>
              <label className="form-label text-xs">Min Experience (yrs)</label>
              <input type="number" value={expMin} onChange={e=>setExpMin(e.target.value)} className="form-input" placeholder="e.g. 3"/>
            </div>
            <div>
              <label className="form-label text-xs">Max Expected CTC (LPA)</label>
              <input type="number" value={ctcMax} onChange={e=>setCtcMax(e.target.value)} className="form-input" placeholder="e.g. 25"/>
            </div>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={available} onChange={e=>setAvailable(e.target.checked)} className="accent-brand-600"/>
              <span className="text-sm text-gray-700">Available only</span>
            </label>
            {(search||expMin||ctcMax||available) && <button onClick={()=>{setSearch('');setExpMin('');setCtcMax('');setAvailable(false);setSkillFilter([]);}} className="btn-secondary btn-sm w-full">Clear All</button>}
          </div>
          <div className="card p-4">
            <h3 className="font-bold text-sm text-gray-800 mb-2">Quick Filter by Skill</h3>
            <div className="flex flex-wrap gap-1.5">
              {ALL_SKILLS.slice(0,15).map(s => (
                <button key={s} onClick={() => setSkillFilter(p => p.includes(s) ? p.filter(x=>x!==s) : [...p,s])}
                  className={`text-xs px-2.5 py-1 rounded-full border transition-all ${skillFilter.includes(s)?'bg-brand-600 text-white border-brand-600':'bg-white text-gray-600 border-gray-200 hover:border-brand-300'}`}>{s}</button>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-3 space-y-3">
          <p className="text-sm text-gray-500 font-medium">{filtered.length} candidates found</p>
          {filtered.length === 0 ? <EmptyState icon="🔍" title="No matching candidates" description="Try broadening your search criteria"/> : (
            filtered.map(c => (
              <div key={c.id} className="card p-5 hover:shadow-md hover:border-brand-200 transition-all">
                <div className="flex items-start gap-4">
                  <Avatar name={c.name} size="lg"/>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-3 flex-wrap">
                      <div>
                        <h3 className="font-display font-bold text-gray-900">{c.name}</h3>
                        <p className="text-brand-600 text-sm font-medium">{c.headline}</p>
                        <p className="text-xs text-gray-400 flex items-center gap-1 mt-0.5"><MapPin size={10}/>{c.location} · {c.noticePeriod}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <ScoreRing score={c.atsScore||0} size={50} label="Score"/>
                        <span className={`badge ${c.isAvailable?'badge-green':'badge-yellow'}`}>{c.isAvailable?'Available':'Not Available'}</span>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-4 text-xs text-gray-600 mt-2 bg-gray-50 rounded-lg p-2.5">
                      <span>💼 {c.experience} yrs exp</span>
                      <span>💰 ₹{c.currentCTC}L → ₹{c.expectedCTC}L</span>
                      <span>🎓 {c.education[0]?.degree} · {c.education[0]?.institution}</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {c.skills.slice(0,6).map(s => <span key={s} className="text-xs bg-blue-50 text-blue-700 border border-blue-200 px-2 py-0.5 rounded-full">{s}</span>)}
                    </div>
                  </div>
                </div>
                <div className="flex gap-2 mt-4 pt-3 border-t border-gray-100">
                  <button onClick={() => handleViewProfile(c.id)} className="btn-secondary btn-sm flex items-center gap-1.5"><Eye size={12}/>View Profile</button>
                  <button onClick={() => handleDownloadResume(c)} className="btn-secondary btn-sm flex items-center gap-1.5"><Download size={12}/>Download Resume</button>
                  <button onClick={() => handleInvite(c.id)} className="btn-primary btn-sm flex items-center gap-1.5"><Mail size={12}/>Invite to Apply</button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* View Candidate Profile Modal */}
      <Modal open={!!viewCandidate} onClose={() => setViewCandidate(null)} title="" size="xl">
        {selectedCandidate && (
          <div>
            <div className="bg-gradient-to-r from-brand-600 to-brand-700 -m-6 mb-6 p-6 text-white rounded-t-xl">
              <div className="flex items-start gap-4">
                <Avatar name={selectedCandidate.name} size="xl"/>
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <h2 className="text-2xl font-bold">{selectedCandidate.name}</h2>
                      <p className="text-brand-100 text-lg mt-1">{selectedCandidate.headline}</p>
                      <div className="flex flex-wrap gap-4 mt-3 text-sm text-brand-100">
                        <span className="flex items-center gap-1"><MapPin size={14}/>{selectedCandidate.location}</span>
                        <span className="flex items-center gap-1"><Briefcase size={14}/>{selectedCandidate.experience} years experience</span>
                        <span className="flex items-center gap-1"><Clock size={14}/>{selectedCandidate.noticePeriod}</span>
                      </div>
                    </div>
                    <ScoreRing score={selectedCandidate.atsScore||0} size={70} label="ATS Score"/>
                  </div>
                  <div className="flex gap-2 mt-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${selectedCandidate.isAvailable ? 'bg-emerald-500/20 text-emerald-100' : 'bg-amber-500/20 text-amber-100'}`}>
                      {selectedCandidate.isAvailable ? '● Available for hire' : '○ Not Available'}
                    </span>
                    <span className="px-3 py-1 rounded-full text-sm font-medium bg-white/20">₹{selectedCandidate.currentCTC}L → ₹{selectedCandidate.expectedCTC}L</span>
                  </div>
                </div>
              </div>
            </div>

            <Tabs tabs={[
              {id:'profile',label:'Profile'},
              {id:'experience',label:'Experience'},
              {id:'education',label:'Education'},
              {id:'certifications',label:`Certifications (${selectedCandidate.certifications.length})`}
            ]} activeTab={candidateTab} onChange={setCandidateTab}/>

            <div className="mt-6 max-h-[400px] overflow-y-auto pr-2">
              {candidateTab === 'profile' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">Professional Summary</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{selectedCandidate.summary}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                      <div className="w-10 h-10 bg-brand-100 rounded-lg flex items-center justify-center text-brand-600"><Mail size={18}/></div>
                      <div><p className="text-xs text-gray-500">Email</p><p className="text-sm font-medium text-gray-900">{selectedCandidate.email}</p></div>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                      <div className="w-10 h-10 bg-brand-100 rounded-lg flex items-center justify-center text-brand-600"><Phone size={18}/></div>
                      <div><p className="text-xs text-gray-500">Phone</p><p className="text-sm font-medium text-gray-900">{selectedCandidate.phone}</p></div>
                    </div>
                    {selectedCandidate.linkedIn && (
                      <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600"><Linkedin size={18}/></div>
                        <div><p className="text-xs text-gray-500">LinkedIn</p><p className="text-sm font-medium text-blue-600">{selectedCandidate.linkedIn}</p></div>
                      </div>
                    )}
                    {selectedCandidate.github && (
                      <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                        <div className="w-10 h-10 bg-gray-900 rounded-lg flex items-center justify-center text-white"><Github size={18}/></div>
                        <div><p className="text-xs text-gray-500">GitHub</p><p className="text-sm font-medium text-gray-900">{selectedCandidate.github}</p></div>
                      </div>
                    )}
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900 mb-3">Skills</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedCandidate.skills.map(s => (
                        <span key={s} className="px-3 py-1.5 bg-brand-50 text-brand-700 border border-brand-200 rounded-full text-sm font-medium">{s}</span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900 mb-3">Languages</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedCandidate.languages.map(l => (
                        <span key={l} className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded-full text-sm">{l}</span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {candidateTab === 'experience' && (
                <div className="space-y-4">
                  {selectedCandidate.workHistory.map(w => (
                    <div key={w.id} className="flex gap-4 p-4 border border-gray-200 rounded-xl">
                      <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 flex-shrink-0"><Briefcase size={22}/></div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between">
                          <div>
                            <h4 className="font-bold text-gray-900 text-lg">{w.title}</h4>
                            <p className="text-brand-600 font-semibold">{w.company}</p>
                            <p className="text-xs text-gray-400 mt-1">{w.from} – {w.current ? 'Present' : w.to} · {w.location}</p>
                          </div>
                          {w.current && <span className="badge badge-green">Current</span>}
                        </div>
                        <p className="text-sm text-gray-600 mt-3 leading-relaxed">{w.description}</p>
                        <div className="flex flex-wrap gap-1 mt-3">
                          {w.skills.map(s => <span key={s} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{s}</span>)}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {candidateTab === 'education' && (
                <div className="space-y-4">
                  {selectedCandidate.education.map(e => (
                    <div key={e.id} className="flex gap-4 p-4 border border-gray-200 rounded-xl">
                      <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center text-orange-600 flex-shrink-0"><GraduationCap size={22}/></div>
                      <div>
                        <h4 className="font-bold text-gray-900 text-lg">{e.degree} in {e.field}</h4>
                        <p className="text-brand-600 font-semibold">{e.institution}</p>
                        <div className="flex gap-4 text-xs text-gray-400 mt-2">
                          <span>{e.from} – {e.to}</span>
                          <span className="font-bold text-emerald-600">{e.grade}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {candidateTab === 'certifications' && (
                <div className="space-y-4">
                  {selectedCandidate.certifications.length === 0 ? (
                    <div className="text-center py-8">
                      <div className="text-4xl mb-3">🏆</div>
                      <p className="text-gray-500">No certifications listed</p>
                    </div>
                  ) : selectedCandidate.certifications.map(cert => (
                    <div key={cert.id} className="flex items-center gap-4 p-4 border border-gray-200 rounded-xl">
                      <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center text-amber-600 flex-shrink-0"><Award size={22}/></div>
                      <div className="flex-1">
                        <h4 className="font-bold text-gray-900">{cert.name}</h4>
                        <p className="text-sm text-gray-500">{cert.issuer} · {cert.year}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex justify-end gap-3 mt-6 pt-4 border-t">
              <button onClick={() => handleDownloadResume(selectedCandidate)} className="btn-secondary flex items-center gap-2"><Download size={15}/>Download Resume</button>
              <button onClick={() => { setViewCandidate(null); handleInvite(selectedCandidate.id); }} className="btn-primary flex items-center gap-2"><Mail size={15}/>Invite to Apply</button>
            </div>
          </div>
        )}
      </Modal>

      {/* Invite to Apply Modal */}
      <Modal open={!!inviteModal} onClose={() => setInviteModal(null)} title="Invite to Apply" size="md"
        footer={<div className="flex justify-end gap-3">
          <button onClick={() => setInviteModal(null)} className="btn-secondary">Cancel</button>
          <button onClick={handleSendInvite} className="btn-primary flex items-center gap-2"><Send size={14}/>Send Invitation</button>
        </div>}>
        {(() => {
          const candidate = inviteModal ? candidates.find(c => c.id === inviteModal) : null;
          return candidate ? (
            <div className="space-y-4">
              <div className="bg-gradient-to-r from-brand-50 to-purple-50 border border-brand-200 rounded-xl p-4">
                <div className="flex items-center gap-3">
                  <Avatar name={candidate.name} size="md"/>
                  <div>
                    <p className="font-bold text-gray-900">{candidate.name}</p>
                    <p className="text-sm text-brand-600">{candidate.headline}</p>
                    <p className="text-xs text-gray-500">{candidate.location} · {candidate.experience} years exp</p>
                  </div>
                </div>
              </div>

              <div>
                <label className="form-label">Select Job Position *</label>
                <select 
                  className="form-select"
                  value={inviteForm.jobId}
                  onChange={e => setInviteForm(p => ({...p, jobId: e.target.value}))}
                >
                  <option value="">Choose a job...</option>
                  {JOBS.filter(j => j.status === 'active').map(job => (
                    <option key={job.id} value={job.id}>
                      {job.title} at {job.companyName} - {job.location}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="form-label">Personal Message (Optional)</label>
                <textarea 
                  className="form-input resize-none" 
                  rows={4}
                  placeholder={`Hi ${candidate.name.split(' ')[0]}, we were impressed by your profile and think you'd be a great fit for...`}
                  value={inviteForm.message}
                  onChange={e => setInviteForm(p => ({...p, message: e.target.value}))}
                />
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <CheckCircle size={20} className="text-blue-600 flex-shrink-0 mt-0.5"/>
                  <div>
                    <p className="text-sm text-blue-800 font-medium">What happens next?</p>
                    <p className="text-xs text-blue-700 mt-1">The candidate will receive an email with the job details and your message. They'll be able to apply with one click.</p>
                  </div>
                </div>
              </div>
            </div>
          ) : null;
        })()}
      </Modal>

      {/* Download Resume Modal */}
      <Modal open={!!downloadModal} onClose={() => setDownloadModal(null)} title="Download Resume" size="sm"
        footer={<div className="flex justify-end gap-3">
          <button onClick={() => setDownloadModal(null)} className="btn-secondary">Cancel</button>
          <button onClick={() => { setDownloadModal(null); showToast('Resume downloaded successfully!', 'success'); }} className="btn-primary flex items-center gap-2"><Download size={14}/>Download</button>
        </div>}>
        {downloadModal && (
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-red-50 to-orange-50 border border-red-200 rounded-xl p-4">
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 bg-red-100 rounded-xl flex items-center justify-center text-3xl">📄</div>
                <div>
                  <p className="font-bold text-gray-900">{downloadModal.resumeName}</p>
                  <p className="text-sm text-gray-500">PDF Document</p>
                  <p className="text-xs text-gray-400 mt-1">Last updated: 2 days ago</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Candidate</span>
                <span className="font-medium text-gray-900">{downloadModal.name}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Format</span>
                <span className="font-medium text-gray-900">PDF</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">File Size</span>
                <span className="font-medium text-gray-900">~2.4 MB</span>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs text-gray-500">
              <FileText size={14}/>
              <span>This resume will be downloaded to your default downloads folder.</span>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
