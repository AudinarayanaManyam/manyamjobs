import { useState } from 'react';
import { Download } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { CANDIDATES } from '../../data/mockData';

export function ResumeManagerPage() {
  const { currentUser, showToast } = useApp();
  const candidate = CANDIDATES.find(c => c.userId === currentUser?.id) || CANDIDATES[0];
  const [template, setTemplate] = useState(0);

  const templates = [
    {name:'Modern',icon:'📄',colors:'from-brand-500 to-brand-700'},
    {name:'Classic',icon:'📋',colors:'from-gray-600 to-gray-800'},
    {name:'Creative',icon:'🎨',colors:'from-purple-500 to-pink-600'},
    {name:'Tech',icon:'💻',colors:'from-cyan-500 to-blue-600'},
    {name:'Minimal',icon:'📃',colors:'from-teal-500 to-green-600'},
    {name:'Executive',icon:'👔',colors:'from-amber-500 to-red-600'},
  ];

  return (
    <div className="space-y-5">
      <div className="page-header">
        <div><h1 className="page-title">Resume Builder</h1><p className="page-subtitle">Build ATS-optimized resumes</p></div>
        <button onClick={() => showToast('Downloading PDF...')} className="btn-primary flex items-center gap-2"><Download size={15}/>Download PDF</button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 space-y-4">
          <div className="card p-5">
            <h3 className="font-bold text-gray-900 mb-3">Choose Template</h3>
            <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
              {templates.map((t,i) => (
                <button key={t.name} onClick={() => setTemplate(i)} className={`rounded-xl overflow-hidden border-2 transition-all ${template===i?'border-brand-500 ring-2 ring-brand-100 shadow-sm':'border-gray-200 hover:border-gray-300'}`}>
                  <div className={`bg-gradient-to-br ${t.colors} h-14 flex items-center justify-center text-2xl`}>{t.icon}</div>
                  <div className="bg-white py-1.5 text-xs font-semibold text-gray-700 text-center">{t.name}</div>
                </button>
              ))}
            </div>
          </div>

          {[{title:'Personal Information',fields:[['Full Name',candidate.name],['Email',candidate.email],['Phone',candidate.phone],['Location',candidate.location]]},
            {title:'Professional Summary',fields:[['Summary',candidate.summary]]},
            {title:'Work Experience',fields:[['Latest Role',candidate.workHistory[0]?.title+' at '+candidate.workHistory[0]?.company]]},
            {title:'Education',fields:[['Degree',candidate.education[0]?.degree+' · '+candidate.education[0]?.institution]]},
            {title:'Technical Skills',fields:[['Skills',candidate.skills.join(', ')]]},
          ].map(section => (
            <div key={section.title} className="card p-5">
              <h3 className="font-bold text-sm text-gray-900 mb-3 flex items-center gap-2"><span className="w-1 h-5 bg-brand-500 rounded-full inline-block"/>{section.title}</h3>
              <div className="grid grid-cols-2 gap-3">
                {section.fields.map(([label, val]) => (
                  <div key={label} className={section.title==='Professional Summary'||section.title==='Technical Skills'?'col-span-2':''}>
                    <label className="form-label text-xs">{label}</label>
                    {section.title==='Professional Summary' ? <textarea defaultValue={val as string} className="form-input resize-none text-sm" rows={3}/> : <input defaultValue={val as string} className="form-input text-sm"/>}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="sticky top-20 h-fit space-y-3">
          <div className="card overflow-hidden">
            <div className={`bg-gradient-to-r ${templates[template].colors} p-4 text-white`}>
              <h4 className="font-display font-bold text-lg">{candidate.name}</h4>
              <p className="text-white/80 text-sm">{candidate.headline}</p>
              <p className="text-white/60 text-xs mt-0.5">{candidate.location} · {candidate.email}</p>
            </div>
            <div className="p-4 text-xs text-gray-600 space-y-3">
              <div><p className="font-bold text-gray-800 text-[10px] uppercase tracking-wide mb-1">Summary</p><p className="leading-relaxed line-clamp-3">{candidate.summary}</p></div>
              <div><p className="font-bold text-gray-800 text-[10px] uppercase tracking-wide mb-1">Skills</p><div className="flex flex-wrap gap-1">{candidate.skills.slice(0,5).map(s=><span key={s} className="bg-gray-100 px-1.5 py-0.5 rounded text-xs">{s}</span>)}</div></div>
              <div><p className="font-bold text-gray-800 text-[10px] uppercase tracking-wide mb-1">Experience</p><p className="font-semibold">{candidate.workHistory[0]?.title}</p><p className="text-gray-500">{candidate.workHistory[0]?.company}</p></div>
            </div>
          </div>
          <button onClick={() => showToast('Downloading PDF...')} className="btn-primary w-full flex items-center justify-center gap-2"><Download size={14}/>Download PDF</button>
          <button onClick={() => showToast('Draft saved!')} className="btn-secondary w-full">Save Draft</button>
        </div>
      </div>
    </div>
  );
}
