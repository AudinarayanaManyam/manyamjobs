import { useState, useMemo, useCallback, useRef } from 'react';
import { Download, Upload, Eye, Brain, MapPin, X, Briefcase, GraduationCap, Award, Mail, Phone, Linkedin, Github, Clock } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { SearchInput, Select, StatusBadge, Avatar, ScoreRing, ProgressBar, Modal, EmptyState, Pagination, Tabs } from '../../components/ui';

export function CandidatesPage() { 
  const { candidates, applications, setPage, setSelectedId, showToast } = useApp();
  const [search, setSearch] = useState('');
  const [skillFilter, setSkillFilter] = useState('');
  const [expFilter, setExpFilter] = useState('');
  const [page2, setPage2] = useState(1);
  const [selectedCandidates, setSelectedCandidates] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<'table'|'grid'>('table');
  const [viewCandidate, setViewCandidate] = useState<string|null>(null);
  const [candidateTab, setCandidateTab] = useState('profile');
  const PER = 10;
  const searchInputRef = useRef<HTMLInputElement>(null);

  const filtered = useMemo(() => {
    const searchLower = search.toLowerCase();
    const skillLower = skillFilter.toLowerCase();
    
    return candidates.filter(c => {
      if (searchLower && !c.name.toLowerCase().includes(searchLower) && 
          !c.email.toLowerCase().includes(searchLower) && 
          !c.skills.some(s => s.toLowerCase().includes(searchLower))) {
        return false;
      }
      if (skillLower && !c.skills.some(s => s.toLowerCase().includes(skillLower))) {
        return false;
      }
      if (expFilter) {
        if (expFilter === '0-2' && c.experience > 2) return false;
        if (expFilter === '3-5' && (c.experience < 3 || c.experience > 5)) return false;
        if (expFilter === '6-10' && (c.experience < 6 || c.experience > 10)) return false;
        if (expFilter === '10+' && c.experience <= 10) return false;
      }
      return true;
    });
  }, [candidates, search, skillFilter, expFilter]);

  const paginated = useMemo(() => filtered.slice((page2-1)*PER, page2*PER), [filtered, page2]);
  
  const selectedCandidateData = useMemo(() => candidates.find(c => c.id === viewCandidate), [candidates, viewCandidate]);
  
  const candidateApplications = useMemo(() => 
    viewCandidate ? applications.filter(a => a.candidateId === viewCandidate) : [], 
    [applications, viewCandidate]
  );

  const appCountMap = useMemo(() => {
    const map = new Map<string, number>();
    applications.forEach(a => {
      map.set(a.candidateId, (map.get(a.candidateId) || 0) + 1);
    });
    return map;
  }, [applications]);

  const handleSearch = useCallback((v: string) => {
    setSearch(v);
    setPage2(1);
  }, []);

  const handleFilter = useCallback((setter: (v: string) => void) => (v: string) => {
    setter(v);
    setPage2(1);
  }, []);

  const handleClear = useCallback(() => {
    setSearch('');
    setSkillFilter('');
    setExpFilter('');
    setPage2(1);
    if (searchInputRef.current) searchInputRef.current.focus();
  }, []);

  const toggleSelect = useCallback((id: string) => {
    setSelectedCandidates(p => p.includes(id) ? p.filter(x => x!==id) : [...p,id]);
  }, []);

  const toggleAll = useCallback(() => {
    if (selectedCandidates.length === paginated.length) {
      setSelectedCandidates([]);
    } else {
      setSelectedCandidates(paginated.map(c => c.id));
    }
  }, [selectedCandidates.length, paginated]);

  return (
    <div className="space-y-5">
      <div className="page-header">
        <div><h1 className="page-title">Candidates</h1><p className="page-subtitle">{candidates.length.toLocaleString()} total profiles in database</p></div>
        <div className="flex gap-2">
          {selectedCandidates.length > 0 && (
            <div className="flex gap-2">
              <button onClick={() => showToast(`${selectedCandidates.length} candidates exported`)} className="btn-secondary btn-sm flex items-center gap-1.5"><Download size={13}/>Export ({selectedCandidates.length})</button>
              <button onClick={() => { showToast('Bulk AI scoring started','info'); setSelectedCandidates([]); }} className="btn-sm btn-primary flex items-center gap-1.5"><Brain size={13}/>AI Score</button>
            </div>
          )}
          <button onClick={() => setPage('admin-bulk-upload')} className="btn-secondary flex items-center gap-2"><Upload size={15}/>Bulk Upload</button>
        </div>
      </div>

      <div className="card p-4 flex flex-wrap gap-3 items-center">
        <SearchInput 
          value={search} 
          onChange={handleSearch} 
          placeholder="Search candidates, skills..." 
          className="flex-1 min-w-48" 
          debounceMs={300}
        />
        <Select 
          value={skillFilter} 
          onChange={handleFilter(setSkillFilter)} 
          options={['React','Python','Node.js','AWS','Java','Kotlin','Figma','Product Management','DevOps','Machine Learning'].map(s => ({value:s,label:s}))} 
          placeholder="Filter by skill" 
          className="min-w-36"
        />
        <Select 
          value={expFilter} 
          onChange={handleFilter(setExpFilter)} 
          options={[{value:'0-2',label:'0-2 yrs'},{value:'3-5',label:'3-5 yrs'},{value:'6-10',label:'6-10 yrs'},{value:'10+',label:'10+ yrs'}]} 
          placeholder="Experience" 
          className="min-w-36"
        />
        {(search||skillFilter||expFilter) && (
          <button onClick={handleClear} className="btn-ghost btn-sm text-red-500 flex items-center gap-1">
            <X size={13}/>Clear
          </button>
        )}
        <div className="flex border border-gray-200 rounded-lg overflow-hidden ml-auto">
          {(['table','grid'] as const).map(m => (
            <button 
              key={m} 
              onClick={() => setViewMode(m)} 
              className={`px-3 py-1.5 text-xs font-medium ${viewMode===m?'bg-brand-600 text-white':'text-gray-500 hover:bg-gray-50'}`}
            >
              {m==='table'?'⊞ Table':'⊟ Grid'}
            </button>
          ))}
        </div>
        <span className="text-xs text-gray-400">{filtered.length.toLocaleString()} results</span>
      </div>

      {filtered.length === 0 ? <EmptyState icon="👤" title="No candidates found" description="Try adjusting your search filters"/> : viewMode === 'table' ? (
        <div className="table-container">
          <table className="table">
            <thead className="table-head"><tr>
              <th className="table-th w-8"><input type="checkbox" checked={selectedCandidates.length===paginated.length&&paginated.length>0} onChange={toggleAll} className="accent-brand-600"/></th>
              <th className="table-th">Candidate</th>
              <th className="table-th">Experience & CTC</th>
              <th className="table-th">Skills</th>
              <th className="table-th">ATS Score</th>
              <th className="table-th">Profile</th>
              <th className="table-th">Status</th>
              <th className="table-th">Actions</th>
            </tr></thead>
            <tbody>
              {paginated.map(c => {
                const appCount = appCountMap.get(c.id) || 0;
                return (
                <tr key={c.id} className="table-row">
                  <td className="table-td"><input type="checkbox" checked={selectedCandidates.includes(c.id)} onChange={() => toggleSelect(c.id)} className="accent-brand-600"/></td>
                  <td className="table-td">
                    <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => { setSelectedId(c.id); setPage('candidate-detail'); }}>
                      <Avatar name={c.name} size="sm"/>
                      <div><p className="font-semibold text-sm text-gray-900 hover:text-brand-600">{c.name}</p><p className="text-xs text-gray-400">{c.location}</p></div>
                    </div>
                  </td>
                  <td className="table-td">
                    <p className="text-sm font-medium text-gray-800">{c.experience} yrs exp</p>
                    <p className="text-xs text-gray-400">CTC: ₹{c.currentCTC}L → ₹{c.expectedCTC}L</p>
                  </td>
                  <td className="table-td">
                    <div className="flex flex-wrap gap-1">{c.skills.slice(0,3).map(s => <span key={s} className="text-[11px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{s}</span>)}{c.skills.length>3&&<span className="text-[11px] text-gray-400">+{c.skills.length-3}</span>}</div>
                  </td>
                  <td className="table-td"><ScoreRing score={c.atsScore||0} size={44}/></td>
                  <td className="table-td"><ProgressBar value={c.profileScore} showLabel label="Profile"/></td>
                  <td className="table-td">
                    <span className={`badge ${c.isAvailable ? 'badge-green' : 'badge-yellow'}`}>{c.isAvailable ? '● Available' : '○ Not Available'}</span>
                    <p className="text-[11px] text-gray-400 mt-0.5">{appCount} applications</p>
                  </td>
                  <td className="table-td">
                    <div className="flex gap-1">
                      <button onClick={() => setViewCandidate(c.id)} className="btn-icon"><Eye size={15}/></button>
                      <button onClick={() => showToast(`Downloading ${c.resumeName}`,'info')} className="btn-icon"><Download size={15}/></button>
                    </div>
                  </td>
                </tr>
              );})}
            </tbody>
          </table>
          <div className="px-4"><Pagination page={page2} total={filtered.length} perPage={PER} onChange={setPage2}/></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {paginated.map(c => (
            <div key={c.id} className="card p-5 cursor-pointer hover:shadow-md hover:border-brand-200 transition-all" onClick={() => { setSelectedId(c.id); setPage('candidate-detail'); }}>
              <div className="flex items-start gap-3 mb-3">
                <Avatar name={c.name} size="md"/>
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-gray-900">{c.name}</p>
                  <p className="text-xs text-brand-600 font-medium truncate">{c.headline}</p>
                  <p className="text-xs text-gray-400 flex items-center gap-1 mt-0.5"><MapPin size={10}/>{c.location}</p>
                </div>
                <ScoreRing score={c.atsScore||0} size={44}/>
              </div>
              <div className="flex gap-4 text-xs text-gray-600 mb-3 bg-gray-50 rounded-lg p-2">
                <span>💼 {c.experience} yrs</span><span>💰 ₹{c.expectedCTC}L</span><span>⏰ {c.noticePeriod}</span>
              </div>
              <div className="flex flex-wrap gap-1">
                {c.skills.slice(0,4).map(s => <span key={s} className="text-[11px] bg-brand-50 text-brand-700 px-2 py-0.5 rounded-full font-medium">{s}</span>)}
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal open={!!viewCandidate} onClose={() => { setViewCandidate(null); setCandidateTab('profile'); }} title="" size="lg">
        {selectedCandidateData && (
          <div>
            <div className="bg-gradient-to-r from-brand-600 to-brand-700 -m-6 mb-6 p-6 text-white rounded-t-xl">
              <div className="flex items-start gap-4">
                <Avatar name={selectedCandidateData.name} size="xl"/>
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <h2 className="text-2xl font-bold">{selectedCandidateData.name}</h2>
                      <p className="text-brand-100 text-lg mt-1">{selectedCandidateData.headline}</p>
                      <div className="flex flex-wrap gap-4 mt-3 text-sm text-brand-100">
                        <span className="flex items-center gap-1"><MapPin size={14}/>{selectedCandidateData.location}</span>
                        <span className="flex items-center gap-1"><Briefcase size={14}/>{selectedCandidateData.experience} years experience</span>
                        <span className="flex items-center gap-1"><Clock size={14}/>{selectedCandidateData.noticePeriod}</span>
                      </div>
                    </div>
                    <ScoreRing score={selectedCandidateData.atsScore||0} size={70} label="ATS Score"/>
                  </div>
                  <div className="flex gap-2 mt-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${selectedCandidateData.isAvailable ? 'bg-emerald-500/20 text-emerald-100' : 'bg-amber-500/20 text-amber-100'}`}>
                      {selectedCandidateData.isAvailable ? '● Available for hire' : '○ Not Available'}
                    </span>
                    <span className="px-3 py-1 rounded-full text-sm font-medium bg-white/20">₹{selectedCandidateData.currentCTC}L → ₹{selectedCandidateData.expectedCTC}L</span>
                  </div>
                </div>
              </div>
            </div>

            <Tabs tabs={[
              {id:'profile',label:'Profile'},
              {id:'experience',label:'Experience'},
              {id:'education',label:'Education'},
              {id:'applications',label:`Applications (${candidateApplications.length})`}
            ]} activeTab={candidateTab} onChange={setCandidateTab}/>

            <div className="mt-6 max-h-[400px] overflow-y-auto pr-2">
              {candidateTab === 'profile' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">Professional Summary</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{selectedCandidateData.summary}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                      <div className="w-10 h-10 bg-brand-100 rounded-lg flex items-center justify-center text-brand-600"><Mail size={18}/></div>
                      <div><p className="text-xs text-gray-500">Email</p><p className="text-sm font-medium text-gray-900">{selectedCandidateData.email}</p></div>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                      <div className="w-10 h-10 bg-brand-100 rounded-lg flex items-center justify-center text-brand-600"><Phone size={18}/></div>
                      <div><p className="text-xs text-gray-500">Phone</p><p className="text-sm font-medium text-gray-900">{selectedCandidateData.phone}</p></div>
                    </div>
                    {selectedCandidateData.linkedIn && (
                      <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600"><Linkedin size={18}/></div>
                        <div><p className="text-xs text-gray-500">LinkedIn</p><p className="text-sm font-medium text-blue-600">{selectedCandidateData.linkedIn}</p></div>
                      </div>
                    )}
                    {selectedCandidateData.github && (
                      <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                        <div className="w-10 h-10 bg-gray-900 rounded-lg flex items-center justify-center text-white"><Github size={18}/></div>
                        <div><p className="text-xs text-gray-500">GitHub</p><p className="text-sm font-medium text-gray-900">{selectedCandidateData.github}</p></div>
                      </div>
                    )}
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900 mb-3">Skills</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedCandidateData.skills.map(s => (
                        <span key={s} className="px-3 py-1.5 bg-brand-50 text-brand-700 border border-brand-200 rounded-full text-sm font-medium">{s}</span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900 mb-3">Languages</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedCandidateData.languages.map(l => (
                        <span key={l} className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded-full text-sm">{l}</span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900 mb-3">Certifications</h3>
                    <div className="space-y-2">
                      {selectedCandidateData.certifications.map(cert => (
                        <div key={cert.id} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg">
                          <div className="w-10 h-10 bg-amber-50 rounded-lg flex items-center justify-center text-amber-600"><Award size={18}/></div>
                          <div>
                            <p className="font-semibold text-gray-900">{cert.name}</p>
                            <p className="text-xs text-gray-500">{cert.issuer} · {cert.year}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {candidateTab === 'experience' && (
                <div className="space-y-4">
                  {selectedCandidateData.workHistory.map(w => (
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
                  {selectedCandidateData.education.map(e => (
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

              {candidateTab === 'applications' && (
                <div className="space-y-3">
                  {candidateApplications.length === 0 ? (
                    <div className="text-center py-8">
                      <div className="text-4xl mb-3">📋</div>
                      <p className="text-gray-500">No applications yet</p>
                    </div>
                  ) : candidateApplications.map(app => (
                    <div key={app.id} className="p-4 border border-gray-200 rounded-xl hover:border-brand-200 transition-colors">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-bold text-gray-900">{app.jobTitle}</h4>
                          <p className="text-sm text-brand-600">{app.companyName}</p>
                          <p className="text-xs text-gray-400 mt-1">Applied on {new Date(app.appliedAt).toLocaleDateString('en-IN', {day:'2-digit', month:'short', year:'numeric'})}</p>
                        </div>
                        <StatusBadge status={app.status}/>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex justify-end gap-3 mt-6 pt-4 border-t">
              <button onClick={() => showToast(`Downloading ${selectedCandidateData.resumeName}`)} className="btn-secondary flex items-center gap-2"><Download size={15}/>Download Resume</button>
              {/* <button onClick={() => { setViewCandidate(null); setSelectedId(selectedCandidateData.id); setPage('candidate-detail'); }} className="btn-primary flex items-center gap-2"><Eye size={15}/>View Full Profile</button> */}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
