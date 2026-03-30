import { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { LOCATIONS_LIST } from '../../data/mockData';
import { Modal, Alert } from '../../components/ui';

export function JobAlertsPage() {
  const { showToast } = useApp();
  const [alerts, setAlerts] = useState([
    { id:'a1', keyword:'React Developer', location:'Bangalore', frequency:'Daily', active:true, matches:12 },
    { id:'a2', keyword:'Senior Engineer', location:'Remote', frequency:'Weekly', active:true, matches:8 },
    { id:'a3', keyword:'Full Stack Developer', location:'Hyderabad', frequency:'Instant', active:false, matches:5 },
  ]);
  const [addOpen, setAddOpen] = useState(false);
  const [form, setForm] = useState({ keyword:'', location:'', frequency:'Daily' });

  const addAlert = () => {
    if (!form.keyword) return;
    setAlerts(p => [...p, { id:`a${Date.now()}`, ...form, active:true, matches:0 }]);
    setAddOpen(false);
    setForm({ keyword:'', location:'', frequency:'Daily' });
    showToast('Job alert created!');
  };

  return (
    <div className="space-y-5 max-w-2xl mx-auto">
      <div className="page-header">
        <div><h1 className="page-title">Job Alerts</h1><p className="page-subtitle">Get notified of matching jobs</p></div>
        <button onClick={() => setAddOpen(true)} className="btn-primary flex items-center gap-2"><Plus size={15}/>New Alert</button>
      </div>

      <Alert type="info" message="You have active job alerts. We'll notify you via email when matching jobs are posted."/>

      <div className="space-y-3">
        {alerts.map(a => (
          <div key={a.id} className={`card p-4 flex items-center gap-4 ${!a.active?'opacity-60':''}`}>
            <div className="w-10 h-10 bg-amber-50 border border-amber-100 rounded-xl flex items-center justify-center text-xl flex-shrink-0">🔔</div>
            <div className="flex-1">
              <p className="font-bold text-gray-900">{a.keyword}</p>
              <p className="text-sm text-gray-500">{a.location||'Any Location'} · {a.frequency}</p>
              <p className="text-xs text-brand-600 font-medium mt-0.5">{a.matches} matching jobs now</p>
            </div>
            <div className="flex items-center gap-3">
              <button onClick={() => setAlerts(p => p.map(al => al.id===a.id?{...al,active:!al.active}:al))} className={`w-11 h-6 rounded-full transition-all ${a.active?'bg-brand-500':'bg-gray-300'} relative`}>
                <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-all shadow ${a.active?'left-6':'left-1'}`}/>
              </button>
              <button onClick={() => { setAlerts(p => p.filter(al => al.id !== a.id)); showToast('Alert deleted','warning'); }} className="text-red-400 hover:text-red-600 p-1"><X size={15}/></button>
            </div>
          </div>
        ))}
      </div>

      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Create Job Alert" size="sm"
        footer={<div className="flex justify-end gap-3"><button onClick={() => setAddOpen(false)} className="btn-secondary">Cancel</button><button onClick={addAlert} className="btn-primary">Create Alert</button></div>}>
        <div className="space-y-3">
          <div><label className="form-label">Keywords *</label><input value={form.keyword} onChange={e=>setForm(p=>({...p,keyword:e.target.value}))} className="form-input" placeholder="React Developer, PM, Designer..."/></div>
          <div><label className="form-label">Location</label><select value={form.location} onChange={e=>setForm(p=>({...p,location:e.target.value}))} className="form-select"><option value="">Any Location</option>{LOCATIONS_LIST.map(l=><option key={l}>{l}</option>)}</select></div>
          <div><label className="form-label">Frequency</label><select value={form.frequency} onChange={e=>setForm(p=>({...p,frequency:e.target.value}))} className="form-select"><option>Instant</option><option>Daily</option><option>Weekly</option></select></div>
        </div>
      </Modal>
    </div>
  );
}
