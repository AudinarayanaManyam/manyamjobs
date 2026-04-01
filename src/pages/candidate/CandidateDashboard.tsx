// import { useMemo } from 'react';
// import { Search, MapPin, Brain, ChevronRight } from 'lucide-react';
// import { useApp } from '../../context/AppContext';
// import { CANDIDATES } from '../../data/mockData';
// import { StatCard, StatusBadge, ProgressBar, Avatar } from '../../components/ui';
// import { Button } from '../../components/ui/Button';
// export function CandidateDashboard() {
//   const { applications, jobs, setPage, currentUser } = useApp();
//   const candidate = CANDIDATES.find(c => c.userId === currentUser?.id) || CANDIDATES[0];
//   const myApps = applications.filter(a => a.candidateId === candidate.id);

//   const aiMatches = useMemo(() => jobs.filter(j => j.skillsRequired.some(s => candidate.skills.includes(s))).slice(0,4), [jobs, candidate]);

//   const profileTips = [
//     {done:true,tip:'Basic info complete'},{done:true,tip:'Resume uploaded'},{done:true,tip:'Skills added'},
//     {done:false,tip:'Add profile photo'},{done:!!candidate.linkedIn,tip:'Link LinkedIn profile'},
//     {done:false,tip:'Add expected salary'},{done:!!candidate.summary,tip:'Write profile summary'},
//   ];
//   const completedTips = profileTips.filter(t => t.done).length;

//   return (
//     <div className="space-y-6">
//       <div className="page-header">
//         <div>
//           <h1 className="page-title">Hello, {currentUser?.name.split(' ')[0]}! 👋</h1>
//           <p className="page-subtitle">Your career dashboard</p>
//         </div>
//         <Button onClick={() => setPage('candidate-jobs')} variant='primary'  leftIcon={<Search size={15}/>}>Browse Jobs</Button>
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
//         <div className="card p-5">
//           <div className="flex items-center gap-3 mb-4">
//             <Avatar name={candidate.name} size="xl"/>
//             <div>
//               <h3 className="font-display font-bold text-gray-900">{candidate.name}</h3>
//               <p className="text-brand-600 text-sm font-medium">{candidate.headline}</p>
//               <p className="text-xs text-gray-400 flex items-center gap-1 mt-0.5"><MapPin size={10}/>{candidate.location}</p>
//             </div>
//           </div>
//           <div className="mb-4">
//             <div className="flex justify-between text-sm mb-1.5">
//               <span className="font-semibold text-gray-700">Profile Completeness</span>
//               <span className="font-bold text-brand-600">{Math.round(completedTips/profileTips.length*100)}%</span>
//             </div>
//             <ProgressBar value={completedTips} max={profileTips.length} color="bg-brand-500"/>
//           </div>
//           <div className="space-y-1.5">
//             {profileTips.filter(t => !t.done).slice(0,3).map(t => (
//               <div key={t.tip} className="flex items-center gap-2 text-xs text-gray-500">
//                 <div className="w-4 h-4 border-2 border-gray-300 rounded-full flex-shrink-0"/>
//                 {t.tip}
//               </div>
//             ))}
//           </div>
//           <button onClick={() => setPage('candidate-profile')} className="btn-secondary w-full mt-4 btn-sm">Complete Profile</button>
//         </div>

//         <div className="lg:col-span-2 grid grid-cols-2 gap-3">
//           <StatCard title="Applications" value={myApps.length} subtitle="total applied" icon="📋" color="brand"/>
//           <StatCard title="Interviews" value={myApps.filter(a=>a.status==='interview_scheduled'||a.status==='interviewed').length} subtitle="scheduled" icon="📅" color="purple"/>
//           <StatCard title="Shortlisted" value={myApps.filter(a=>a.status==='shortlisted').length} subtitle="by recruiters" icon="⭐" color="green"/>
//           <StatCard title="Offers" value={myApps.filter(a=>a.status==='offer_extended').length} subtitle="received" icon="🎉" color="yellow"/>
//         </div>
//       </div>

//       <div className="card p-5">
//         <div className="flex items-center justify-between mb-4">
//           <div className="flex items-center gap-2"><Brain size={18} className="text-brand-600"/><h3 className="font-display font-bold text-gray-900">AI-Matched Jobs for You</h3></div>
//           <button onClick={() => setPage('candidate-jobs')} className="btn-ghost btn-sm flex items-center gap-1">View all <ChevronRight size={13}/></button>
//         </div>
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
//           {aiMatches.map(job => {
//             const matchedSkills = job.skillsRequired.filter(s => candidate.skills.includes(s));
//             const matchScore = Math.round((matchedSkills.length/job.skillsRequired.length)*100);
//             return (
//               <div key={job.id} className="border border-gray-200 rounded-xl p-4 hover:border-brand-300 hover:shadow-sm transition-all cursor-pointer" onClick={() => setPage('candidate-jobs')}>
//                 <div className="flex items-start justify-between gap-2 mb-2">
//                   <div><h4 className="font-bold text-gray-900 text-sm">{job.title}</h4><p className="text-xs text-brand-600 font-medium">{job.companyName}</p></div>
//                   <div className="text-center flex-shrink-0"><span className={`font-display font-bold text-lg ${matchScore>=70?'text-emerald-600':'text-amber-600'}`}>{matchScore}%</span><p className="text-xs text-gray-400">match</p></div>
//                 </div>
//                 <div className="flex gap-3 text-xs text-gray-500 mb-2"><span>📍 {job.location}</span><span>💰 ₹{job.salaryMin}–{job.salaryMax}L</span></div>
//                 <div className="flex flex-wrap gap-1">
//                   {matchedSkills.slice(0,3).map(s => <span key={s} className="text-[11px] bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-full">✓ {s}</span>)}
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       </div>

//       {myApps.length > 0 && (
//         <div className="card overflow-hidden">
//           <div className="flex items-center justify-between p-5 border-b border-gray-100">
//             <h3 className="font-display font-bold text-gray-900">My Applications</h3>
//             <button onClick={() => setPage('candidate-applications')} className="btn-ghost btn-sm flex items-center gap-1">View all <ChevronRight size={13}/></button>
//           </div>
//           <div className="p-4 space-y-3">
//             {myApps.slice(0,4).map(app => (
//               <div key={app.id} className="flex items-center gap-3 p-3 rounded-xl border border-gray-100 hover:bg-gray-50 transition-colors">
//                 <Avatar name={app.companyName} size="sm"/>
//                 <div className="flex-1 min-w-0">
//                   <p className="font-semibold text-sm text-gray-900 truncate">{app.jobTitle}</p>
//                   <p className="text-xs text-gray-400">{app.companyName} · {new Date(app.appliedAt).toLocaleDateString('en-IN',{day:'2-digit',month:'short'})}</p>
//                 </div>
//                 <StatusBadge status={app.status}/>
//               </div>
//             ))}
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }
import { useState, useRef, useEffect } from "react";

/* ─── COLOR TOKENS ─────────────────────────────────────────────────────────── */
const N = {
  orange:"#f16424", orangeHover:"#d94f10",
  blue:"#4a90d9", blueHover:"#2a6db5",
  green:"#0a8a4e", greenBg:"#e6f5ef",
  red:"#c0392b", redBg:"#fdecea",
  pageBg:"#f2f2f2", white:"#ffffff",
  cardBorder:"#e2e2e2", divider:"#ebebeb",
  textDark:"#333333", textMid:"#666666", textLight:"#999999", textLink:"#1a6abd",
  tagBg:"#e8f0fb", tagText:"#1a6abd",
};

/* ─── STATIC DATA ──────────────────────────────────────────────────────────── */
const INIT_PROFILE = {
  name:"Aditya Kumar Sharma", headline:"Senior Frontend Developer | React.js | TypeScript | 5 Years Exp",
  location:"Hyderabad", email:"aditya.sharma@gmail.com", mobile:"+91-9876543210",
  experience:"5 years 2 months", currentCompany:"Tech Mahindra", currentRole:"Frontend Developer",
  noticePeriod:"30 days", currentSalary:"18,00,000", expectedSalary:"22,00,000 - 28,00,000",
  profileScore:72, activeStatus:"Actively looking for jobs", lastUpdated:"Today",
  resumeUpdated:"28 Mar 2026", summary:"Passionate Senior Frontend Developer with 5+ years of experience building scalable web applications using React.js, TypeScript and modern JavaScript. Strong expertise in state management, performance optimization, and cross-browser compatibility.",
  preferredLocations:["Hyderabad","Bangalore"], jobType:"Full Time, Remote",
};

const ALL_JOBS = [
  { id:1, title:"Senior React Developer", company:"Infosys Limited", exp:"4-8 Yrs", salary:"15-25 Lacs PA", location:"Hyderabad, Bengaluru", posted:"Just now", logo:"IN", logoColor:"#0b3d91", newBadge:true, premium:false, skills:["React.js","TypeScript","Redux"], desc:"Looking for a skilled React developer to join our digital team. You will work on enterprise-scale applications.", type:"Hybrid", openings:3 },
  { id:2, title:"Frontend Lead Engineer", company:"Tata Consultancy Services", exp:"5-10 Yrs", salary:"20-35 Lacs PA", location:"Hyderabad, Pune", posted:"Few hours ago", logo:"TC", logoColor:"#003b5c", newBadge:true, premium:true, skills:["React.js","Node.js","AWS"], desc:"TCS Digital is hiring a Frontend Lead for its cloud transformation unit. Drive architecture decisions for web apps.", type:"Remote", openings:2 },
  { id:3, title:"React.js Developer - L3", company:"Wipro Technologies", exp:"3-7 Yrs", salary:"12-22 Lacs PA", location:"Hyderabad", posted:"1 day ago", logo:"WI", logoColor:"#7b2481", newBadge:false, premium:false, skills:["React.js","JavaScript","CSS3"], desc:"Join Wipro's product engineering team. Build responsive UI components for our global clients.", type:"On-site", openings:5 },
  { id:4, title:"UI Engineer - Frontend", company:"HCL Technologies", exp:"4-9 Yrs", salary:"18-30 Lacs PA", location:"Noida, Hyderabad", posted:"2 days ago", logo:"HC", logoColor:"#0064a7", newBadge:false, premium:false, skills:["React.js","GraphQL","TypeScript"], desc:"HCL is seeking an experienced UI Engineer to build next-gen banking interfaces.", type:"Hybrid", openings:4 },
  { id:5, title:"Full Stack Developer (React)", company:"Cognizant Technology", exp:"3-6 Yrs", salary:"14-20 Lacs PA", location:"Chennai, Hyderabad", posted:"3 days ago", logo:"CO", logoColor:"#1a4480", newBadge:false, premium:false, skills:["React.js","Node.js","MongoDB"], desc:"Build end-to-end features for our SaaS platform. Strong React and Node.js fundamentals required.", type:"On-site", openings:6 },
  { id:6, title:"React Native Developer", company:"Zomato", exp:"2-5 Yrs", salary:"18-28 Lacs PA", location:"Gurgaon", posted:"Today", logo:"ZO", logoColor:"#e23744", newBadge:true, premium:false, skills:["React Native","JavaScript","Redux"], desc:"Power the Zomato app for millions of users. Mobile-first mindset required.", type:"Hybrid", openings:2 },
];

const INIT_APPLICATIONS = [
  { id:1, title:"Senior React Developer", company:"Google India", appliedOn:"27 Mar 2026", status:"Under Review", statusColor:N.blue, logo:"GG", lc:"#4285f4", stage:2, notes:"Technical round scheduled for April 3rd" },
  { id:2, title:"Frontend Engineer III", company:"Microsoft IDC", appliedOn:"22 Mar 2026", status:"Shortlisted", statusColor:N.green, logo:"MS", lc:"#00a4ef", stage:3, notes:"HR call pending" },
  { id:3, title:"Lead UI Developer", company:"Swiggy", appliedOn:"18 Mar 2026", status:"Offer Received", statusColor:"#e65100", logo:"SW", lc:"#fc8019", stage:4, notes:"Offer: ₹28 LPA. Deadline Apr 5" },
  { id:4, title:"React Developer", company:"Zomato", appliedOn:"10 Mar 2026", status:"Not Suitable", statusColor:N.red, logo:"ZO", lc:"#e23744", stage:-1, notes:"Profile not matching current requirements" },
];

const STAGES = ["Applied","Screening","Interview","HR Round","Offer"];

const INIT_SKILLS = ["React.js","TypeScript","JavaScript","Next.js","Redux","Node.js","AWS","GraphQL","HTML5","CSS3","Git","REST APIs"];

const PROFILE_SECTIONS = [
  { key:"resume", label:"Resume", complete:true, icon:"📄" },
  { key:"summary", label:"Summary", complete:true, icon:"📝" },
  { key:"skills", label:"Key Skills", complete:true, icon:"🔑" },
  { key:"employment", label:"Employment", complete:true, icon:"💼" },
  { key:"education", label:"Education", complete:true, icon:"🎓" },
  { key:"projects", label:"Projects", complete:false, icon:"📁" },
  { key:"certifications", label:"Certifications", complete:false, icon:"🏅" },
  { key:"portfolio", label:"Portfolio", complete:false, icon:"🌐" },
];

const JOB_ALERTS = [
  { id:1, query:"React Developer", location:"Hyderabad", freq:"Daily", active:true },
  { id:2, query:"Frontend Lead", location:"Bangalore", freq:"Weekly", active:true },
  { id:3, query:"TypeScript Engineer", location:"Remote", freq:"Daily", active:false },
];

const SAVED_INIT = { 1:true, 4:true };

const FONT_CSS = `@import url('https://fonts.googleapis.com/css2?family=Lato:wght@400;700&family=Open+Sans:wght@400;600;700&display=swap');`;
const GOOGLE_FONTS_URL = 'https://fonts.googleapis.com/css2?family=Lato:wght@400;700&family=Open+Sans:wght@400;600;700&display=swap';

/* ─── HELPERS ──────────────────────────────────────────────────────────────── */
function Btn({ variant="primary", onClick, children, style={}, disabled=false }) {
  const base = { border:"none", borderRadius:2, fontSize:13, fontWeight:700, cursor:disabled?"not-allowed":"pointer", fontFamily:"'Open Sans',sans-serif", padding:"7px 18px", opacity: disabled ? 0.6 : 1, transition:"background 0.15s", ...style };
  const variants = {
    primary:   { background:N.orange, color:"#fff" },
    outline:   { background:"#fff", color:N.orange, border:`1px solid ${N.orange}` },
    blue:      { background:N.blue, color:"#fff" },
    ghost:     { background:"#fff", color:N.blue, border:`1px solid ${N.blue}` },
    danger:    { background:N.red, color:"#fff" },
    secondary: { background:"#f5f5f5", color:N.textDark, border:`1px solid ${N.cardBorder}` },
  };
  return <button style={{...base,...variants[variant],...style}} onClick={disabled ? undefined : onClick}>{children}</button>;
}

function Modal({ title, onClose, children, width=560 }) {
  return (
    <div style={{ position:"fixed",inset:0,background:"rgba(0,0,0,0.5)",zIndex:1000,display:"flex",alignItems:"center",justifyContent:"center",padding:16 }} onClick={onClose}>
      <div style={{ background:"#fff",borderRadius:4,width:"100%",maxWidth:width,maxHeight:"90vh",overflowY:"auto",boxShadow:"0 8px 40px rgba(0,0,0,0.2)" }} onClick={e=>e.stopPropagation()}>
        <div style={{ padding:"16px 20px",borderBottom:`1px solid ${N.divider}`,display:"flex",alignItems:"center",justifyContent:"space-between",position:"sticky",top:0,background:"#fff",zIndex:1 }}>
          <h3 style={{ fontSize:16,fontWeight:700,color:N.textDark }}>{title}</h3>
          <button onClick={onClose} style={{ background:"none",border:"none",fontSize:20,cursor:"pointer",color:N.textMid,lineHeight:1 }}>×</button>
        </div>
        <div style={{ padding:"20px" }}>{children}</div>
      </div>
    </div>
  );
}

function FormRow({ label, children }) {
  return (
    <div style={{ marginBottom:16 }}>
      <label style={{ display:"block",fontSize:12,fontWeight:700,color:N.textMid,marginBottom:5,textTransform:"uppercase",letterSpacing:"0.04em" }}>{label}</label>
      {children}
    </div>
  );
}

function Input({ value, onChange, placeholder="" }) {
  return <input value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder}
    style={{ width:"100%",padding:"8px 10px",border:`1px solid ${N.cardBorder}`,borderRadius:3,fontSize:13,fontFamily:"'Open Sans',sans-serif",outline:"none",color:N.textDark }} />;
}

function Select({ value, onChange, options }) {
  return (
    <select value={value} onChange={e=>onChange(e.target.value)}
      style={{ width:"100%",padding:"8px 10px",border:`1px solid ${N.cardBorder}`,borderRadius:3,fontSize:13,fontFamily:"'Open Sans',sans-serif",outline:"none",color:N.textDark,background:"#fff" }}>
      {options.map(o=><option key={o.value||o} value={o.value||o}>{o.label||o}</option>)}
    </select>
  );
}

function Toast({ msg, type="success", onDone }) {
  const colors = { success:"#0a8a4e", error:N.red, info:N.blue };
  return (
    <div style={{ position:"fixed",top:72,right:20,zIndex:2000,background:colors[type]||colors.success,color:"#fff",padding:"10px 20px",borderRadius:4,fontSize:13,fontWeight:600,boxShadow:"0 4px 16px rgba(0,0,0,0.2)",display:"flex",alignItems:"center",gap:10,maxWidth:360 }}>
      {type==="success"?"✓":type==="error"?"✕":"ℹ"} {msg}
      <button onClick={onDone} style={{ background:"none",border:"none",color:"#fff",cursor:"pointer",marginLeft:"auto",fontSize:16 }}>×</button>
    </div>
  );
}

function CompanyLogo({ letters, color, size=44 }) {
  return <div style={{ width:size,height:size,borderRadius:4,background:color,color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",fontSize:size*0.28,fontWeight:700,fontFamily:"'Lato',sans-serif",flexShrink:0,border:`1px solid ${N.cardBorder}` }}>{letters}</div>;
}

/* ─── APPLY MODAL (extracted as proper component to allow useState) ─────── */
function ApplyModal({ job, onClose, onConfirm }) {
  const [note, setNote] = useState("");
  return (
    <Modal title="Apply for this Job" onClose={onClose} width={520}>
      <div style={{ background:"#f9f9f9",border:`1px solid ${N.cardBorder}`,borderRadius:3,padding:"12px 14px",marginBottom:16 }}>
        <div style={{ fontSize:14,fontWeight:700,color:N.textDark }}>{job.title}</div>
        <div style={{ fontSize:13,color:N.textMid,marginTop:2 }}>{job.company} • {job.location}</div>
      </div>
      <div style={{ background:N.greenBg,border:`1px solid #b2dfcf`,borderRadius:3,padding:"10px 14px",fontSize:12,color:N.green,marginBottom:16 }}>
        ✓ Your resume <strong>Aditya_Sharma_Resume.pdf</strong> will be shared with this employer.
      </div>
      <FormRow label="Cover Note (Optional)">
        <textarea value={note} onChange={e=>setNote(e.target.value)} rows={4} placeholder="Write a brief message to the employer..."
          style={{ width:"100%",padding:"8px 10px",border:`1px solid ${N.cardBorder}`,borderRadius:3,fontSize:13,fontFamily:"'Open Sans',sans-serif",outline:"none",resize:"vertical" }} />
      </FormRow>
      <div style={{ display:"flex",gap:10,justifyContent:"flex-end",marginTop:4 }}>
        <Btn variant="secondary" onClick={onClose}>Cancel</Btn>
        <Btn variant="primary" onClick={()=>onConfirm(job, note)}>Submit Application</Btn>
      </div>
    </Modal>
  );
}

/* ─── PAGE SCREENS ─────────────────────────────────────────────────────────── */

function JobsForYou({ jobs, savedJobs, onSave, onApply, appliedJobs, onViewJob }) {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const types = ["All","Remote","Hybrid","On-site"];
  const filtered = jobs.filter(j=>{
    const tm = filter==="All" || j.type===filter;
    const sm = j.title.toLowerCase().includes(search.toLowerCase()) || j.company.toLowerCase().includes(search.toLowerCase());
    return tm && sm;
  });
  return (
    <div>
      <div style={{ background:"#fff",border:`1px solid ${N.cardBorder}`,borderRadius:4,padding:"14px 20px",marginBottom:16,display:"flex",gap:10,flexWrap:"wrap",alignItems:"center" }}>
        <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search job title or company..."
          style={{ flex:1,minWidth:200,padding:"7px 12px",border:`1px solid ${N.cardBorder}`,borderRadius:3,fontSize:13,outline:"none",fontFamily:"'Open Sans',sans-serif" }} />
        {types.map(t=>(
          <button key={t} onClick={()=>setFilter(t)} style={{ padding:"6px 14px",borderRadius:2,fontSize:12,fontWeight:600,cursor:"pointer",fontFamily:"'Open Sans',sans-serif",border:`1px solid ${filter===t?N.blue:N.cardBorder}`,background:filter===t?N.blue:"#fff",color:filter===t?"#fff":N.textMid,transition:"all 0.15s" }}>{t}</button>
        ))}
      </div>
      <div style={{ marginBottom:12,fontSize:13,color:N.textMid }}>{filtered.length} jobs found</div>
      <div style={{ display:"flex",flexDirection:"column",gap:12 }}>
        {filtered.map(job=>(
          <div key={job.id} style={{ background:"#fff",border:`1px solid ${N.cardBorder}`,borderRadius:4,padding:"16px 20px",cursor:"pointer",transition:"box-shadow 0.15s" }}
            onMouseEnter={e=>e.currentTarget.style.boxShadow="0 2px 12px rgba(0,0,0,0.08)"}
            onMouseLeave={e=>e.currentTarget.style.boxShadow="none"}
            onClick={()=>onViewJob(job)}>
            <div style={{ display:"flex",gap:14,alignItems:"flex-start" }}>
              <CompanyLogo letters={job.logo} color={job.logoColor} size={48} />
              <div style={{ flex:1 }}>
                <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:8,flexWrap:"wrap" }}>
                  <div>
                    <span style={{ fontSize:15,fontWeight:700,color:N.textLink,cursor:"pointer" }} onClick={e=>{e.stopPropagation();onViewJob(job);}}>
                      {job.title}
                      {job.newBadge && <span style={{ background:"#e6f5e6",color:"#1a8a1a",border:"1px solid #a8d8a8",borderRadius:2,fontSize:10,fontWeight:700,padding:"1px 5px",marginLeft:6 }}>NEW</span>}
                      {job.premium && <span style={{ background:"#fff5e0",color:"#b8760a",border:"1px solid #f0c87e",borderRadius:2,fontSize:10,fontWeight:700,padding:"1px 5px",marginLeft:4 }}>PREMIUM</span>}
                    </span>
                    <div style={{ fontSize:14,fontWeight:600,color:N.textDark,marginTop:2 }}>{job.company}</div>
                  </div>
                  <div style={{ display:"flex",gap:8,alignItems:"center" }}>
                    <button onClick={e=>{e.stopPropagation();onSave(job.id);}} style={{ width:32,height:32,border:`1px solid ${savedJobs[job.id]?N.blue:N.cardBorder}`,background:savedJobs[job.id]?"#e8f0fb":"#fff",borderRadius:3,cursor:"pointer",fontSize:14,display:"flex",alignItems:"center",justifyContent:"center" }} title={savedJobs[job.id]?"Saved":"Save"}>
                      🔖
                    </button>
                  </div>
                </div>
                <div style={{ fontSize:12,color:N.textMid,display:"flex",flexWrap:"wrap",gap:0,margin:"6px 0" }}>
                  <span>💼 {job.exp}</span><span style={{ margin:"0 6px" }}>|</span>
                  <span>₹ {job.salary}</span><span style={{ margin:"0 6px" }}>|</span>
                  <span>📍 {job.location}</span>
                </div>
                <div style={{ fontSize:12,color:N.textMid,marginBottom:8,lineHeight:1.6 }}>{job.desc.substring(0,120)}...</div>
                <div style={{ display:"flex",flexWrap:"wrap",gap:4,marginBottom:10 }}>
                  {job.skills.map(sk=><span key={sk} style={{ background:N.tagBg,color:N.tagText,border:`1px solid #c7ddf5`,borderRadius:2,padding:"2px 8px",fontSize:11 }}>{sk}</span>)}
                  <span style={{ background:"#f5f5f5",color:N.textMid,borderRadius:2,padding:"2px 8px",fontSize:11,border:`1px solid ${N.cardBorder}` }}>{job.type}</span>
                </div>
                <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:8 }}>
                  <span style={{ fontSize:11,color:N.textLight }}>🕐 {job.posted} • {job.openings} openings</span>
                  {appliedJobs[job.id]
                    ? <span style={{ fontSize:12,color:N.green,fontWeight:600 }}>✓ Applied</span>
                    : <Btn variant="primary" style={{ padding:"5px 16px",fontSize:12 }} onClick={e=>{e.stopPropagation();onApply(job);}}>Apply</Btn>}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AppliedJobs({ applications, onWithdraw, onViewDetails }) {
  return (
    <div>
      <div style={{ display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginBottom:20 }}>
        {[
          {label:"Total Applied",val:applications.length,c:N.blue},
          {label:"Under Review",val:applications.filter(a=>a.status==="Under Review").length,c:"#f6a609"},
          {label:"Shortlisted",val:applications.filter(a=>a.status==="Shortlisted"||a.status==="Offer Received").length,c:N.green},
          {label:"Not Suitable",val:applications.filter(a=>a.status==="Not Suitable").length,c:N.red},
        ].map((s,i)=>(
          <div key={i} style={{ background:"#fff",border:`1px solid ${N.cardBorder}`,borderRadius:4,padding:"14px 16px",borderTop:`3px solid ${s.c}` }}>
            <div style={{ fontSize:24,fontWeight:700,color:s.c,fontFamily:"'Lato',sans-serif" }}>{s.val}</div>
            <div style={{ fontSize:12,color:N.textMid,marginTop:4 }}>{s.label}</div>
          </div>
        ))}
      </div>
      <div style={{ background:"#fff",border:`1px solid ${N.cardBorder}`,borderRadius:4,overflow:"hidden" }}>
        <div style={{ padding:"12px 20px",borderBottom:`1px solid ${N.divider}`,display:"flex",alignItems:"center",justifyContent:"space-between" }}>
          <h2 style={{ fontSize:16,fontWeight:700 }}>Applied Jobs ({applications.length})</h2>
        </div>
        <div style={{ overflowX:"auto" }}>
          <table style={{ width:"100%",borderCollapse:"collapse" }}>
            <thead>
              <tr style={{ background:"#f9f9f9" }}>
                {["Company","Designation","Applied On","Stage","Status","Action"].map(h=>(
                  <th key={h} style={{ padding:"10px 14px",textAlign:"left",fontSize:11,fontWeight:700,color:N.textMid,borderBottom:`1px solid ${N.divider}`,textTransform:"uppercase",letterSpacing:"0.04em",whiteSpace:"nowrap" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {applications.map(app=>(
                <tr key={app.id} onMouseEnter={e=>e.currentTarget.style.background="#f9f9f9"} onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                  <td style={{ padding:"12px 14px",borderBottom:`1px solid ${N.divider}` }}>
                    <div style={{ display:"flex",alignItems:"center",gap:8 }}>
                      <CompanyLogo letters={app.logo} color={app.lc} size={32} />
                      <span style={{ fontWeight:600,fontSize:13 }}>{app.company}</span>
                    </div>
                  </td>
                  <td style={{ padding:"12px 14px",borderBottom:`1px solid ${N.divider}` }}>
                    <span style={{ color:N.textLink,fontSize:13,cursor:"pointer",fontWeight:600 }} onClick={()=>onViewDetails(app)}>{app.title}</span>
                  </td>
                  <td style={{ padding:"12px 14px",borderBottom:`1px solid ${N.divider}`,color:N.textMid,fontSize:12,whiteSpace:"nowrap" }}>{app.appliedOn}</td>
                  <td style={{ padding:"12px 14px",borderBottom:`1px solid ${N.divider}` }}>
                    {app.stage>=0 ? (
                      <div style={{ display:"flex",gap:3,alignItems:"center" }}>
                        {STAGES.map((s,i)=>(
                          <div key={i} title={s} style={{ width:14,height:14,borderRadius:"50%",background:i<=app.stage?N.blue:"#e0e0e0",border:i===app.stage?`2px solid ${N.blueHover}`:"none",transition:"background 0.2s",flexShrink:0 }} />
                        ))}
                      </div>
                    ) : <span style={{ fontSize:11,color:N.textLight }}>—</span>}
                    <div style={{ fontSize:10,color:N.textMid,marginTop:2 }}>{app.stage>=0?STAGES[app.stage]:""}</div>
                  </td>
                  <td style={{ padding:"12px 14px",borderBottom:`1px solid ${N.divider}` }}>
                    <span style={{ display:"inline-block",padding:"3px 10px",borderRadius:2,fontSize:11,fontWeight:700,background:app.statusColor+"18",color:app.statusColor,border:`1px solid ${app.statusColor}40` }}>{app.status}</span>
                  </td>
                  <td style={{ padding:"12px 14px",borderBottom:`1px solid ${N.divider}` }}>
                    <div style={{ display:"flex",gap:6 }}>
                      <Btn variant="ghost" style={{ padding:"4px 10px",fontSize:11 }} onClick={()=>onViewDetails(app)}>Details</Btn>
                      {app.status!=="Not Suitable" && <Btn variant="secondary" style={{ padding:"4px 10px",fontSize:11 }} onClick={()=>onWithdraw(app.id)}>Withdraw</Btn>}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function SavedJobsPage({ jobs, savedJobs, onUnsave, onApply, appliedJobs, onViewJob }) {
  const saved = jobs.filter(j=>savedJobs[j.id]);
  if (!saved.length) return (
    <div style={{ background:"#fff",border:`1px solid ${N.cardBorder}`,borderRadius:4,padding:40,textAlign:"center" }}>
      <div style={{ fontSize:48,marginBottom:12 }}>🔖</div>
      <h3 style={{ fontSize:18,fontWeight:700,color:N.textDark,marginBottom:8 }}>No Saved Jobs</h3>
      <p style={{ color:N.textMid,fontSize:13 }}>Save jobs from your recommendations to review them later.</p>
    </div>
  );
  return (
    <div style={{ display:"flex",flexDirection:"column",gap:12 }}>
      {saved.map(job=>(
        <div key={job.id} style={{ background:"#fff",border:`1px solid ${N.cardBorder}`,borderRadius:4,padding:"16px 20px",display:"flex",gap:14,alignItems:"flex-start" }}>
          <CompanyLogo letters={job.logo} color={job.logoColor} />
          <div style={{ flex:1 }}>
            <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:8 }}>
              <div>
                <div style={{ fontSize:15,fontWeight:700,color:N.textLink,cursor:"pointer" }} onClick={()=>onViewJob(job)}>{job.title}</div>
                <div style={{ fontSize:13,fontWeight:600,color:N.textDark,marginTop:2 }}>{job.company}</div>
              </div>
              <Btn variant="secondary" style={{ padding:"4px 10px",fontSize:12 }} onClick={()=>onUnsave(job.id)}>✕ Remove</Btn>
            </div>
            <div style={{ fontSize:12,color:N.textMid,margin:"6px 0" }}>
              💼 {job.exp} | ₹ {job.salary} | 📍 {job.location}
            </div>
            <div style={{ display:"flex",gap:8,alignItems:"center",marginTop:8 }}>
              {appliedJobs[job.id]
                ? <span style={{ fontSize:12,color:N.green,fontWeight:600 }}>✓ Applied</span>
                : <Btn variant="primary" style={{ padding:"5px 14px",fontSize:12 }} onClick={()=>onApply(job)}>Apply</Btn>}
              <Btn variant="ghost" style={{ padding:"5px 12px",fontSize:12 }} onClick={()=>onViewJob(job)}>View Details</Btn>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function JobAlertsPage({ alerts, setAlerts, onToast }) {
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ query:"", location:"", freq:"Daily" });
  const toggleAlert = (id) => {
    setAlerts(prev=>prev.map(a=>a.id===id?{...a,active:!a.active}:a));
    onToast("Job alert updated");
  };
  const deleteAlert = (id) => { setAlerts(prev=>prev.filter(a=>a.id!==id)); onToast("Alert deleted"); };
  const addAlert = () => {
    if (!form.query) return;
    setAlerts(prev=>[...prev,{id:Date.now(),...form,active:true}]);
    setShowAdd(false); setForm({query:"",location:"",freq:"Daily"});
    onToast("Job alert created! You'll receive notifications.");
  };
  return (
    <div>
      <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16 }}>
        <h2 style={{ fontSize:18,fontWeight:700,color:N.textDark }}>My Job Alerts ({alerts.length})</h2>
        <Btn variant="primary" onClick={()=>setShowAdd(true)}>+ Create Alert</Btn>
      </div>
      <div style={{ display:"flex",flexDirection:"column",gap:12 }}>
        {alerts.map(a=>(
          <div key={a.id} style={{ background:"#fff",border:`1px solid ${N.cardBorder}`,borderRadius:4,padding:"16px 20px",display:"flex",alignItems:"center",gap:14,flexWrap:"wrap" }}>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:15,fontWeight:700,color:N.textDark }}>{a.query}</div>
              <div style={{ fontSize:12,color:N.textMid,marginTop:3 }}>📍 {a.location || "All India"} &nbsp;|&nbsp; 🔔 {a.freq}</div>
            </div>
            <div style={{ display:"flex",gap:8,alignItems:"center" }}>
              <label style={{ display:"flex",alignItems:"center",gap:6,cursor:"pointer",fontSize:12,color:N.textMid }}>
                <div onClick={()=>toggleAlert(a.id)} style={{ width:36,height:20,borderRadius:10,background:a.active?N.blue:"#ccc",position:"relative",cursor:"pointer",transition:"background 0.2s" }}>
                  <div style={{ width:16,height:16,borderRadius:"50%",background:"#fff",position:"absolute",top:2,left:a.active?18:2,transition:"left 0.2s" }} />
                </div>
                {a.active?"Active":"Paused"}
              </label>
              <Btn variant="secondary" style={{ padding:"4px 10px",fontSize:11 }} onClick={()=>deleteAlert(a.id)}>Delete</Btn>
            </div>
          </div>
        ))}
      </div>
      {showAdd && (
        <Modal title="Create Job Alert" onClose={()=>setShowAdd(false)}>
          <FormRow label="Job Title / Skills">
            <Input value={form.query} onChange={v=>setForm(p=>({...p,query:v}))} placeholder="e.g. React Developer" />
          </FormRow>
          <FormRow label="Location">
            <Input value={form.location} onChange={v=>setForm(p=>({...p,location:v}))} placeholder="e.g. Hyderabad" />
          </FormRow>
          <FormRow label="Frequency">
            <Select value={form.freq} onChange={v=>setForm(p=>({...p,freq:v}))} options={["Daily","Weekly","Monthly"]} />
          </FormRow>
          <div style={{ display:"flex",gap:10,justifyContent:"flex-end",marginTop:8 }}>
            <Btn variant="secondary" onClick={()=>setShowAdd(false)}>Cancel</Btn>
            <Btn variant="primary" onClick={addAlert}>Create Alert</Btn>
          </div>
        </Modal>
      )}
    </div>
  );
}

/* ─── MAIN COMPONENT ──────────────────────────────────────────────────────── */
export default function() {
  const [activeTab, setActiveTab] = useState("home");
  const [profile, setProfile] = useState(INIT_PROFILE);
  const [savedJobs, setSavedJobs] = useState(SAVED_INIT);
  const [appliedJobs, setAppliedJobs] = useState({});
  const [applications, setApplications] = useState(INIT_APPLICATIONS);
  const [skills, setSkills] = useState(INIT_SKILLS);
  const [alerts, setAlerts] = useState(JOB_ALERTS);
  const [moreJobs, setMoreJobs] = useState(false);
  const [toast, setToast] = useState(null);
  const [modal, setModal] = useState(null); // { type, data }
  const [editProfileForm, setEditProfileForm] = useState({ ...INIT_PROFILE });
  const [editPrefsForm, setEditPrefsForm] = useState({ ...INIT_PROFILE });
  const [newSkill, setNewSkill] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  const showToast = (msg, type="success") => {
    setToast({ msg, type });
    setTimeout(()=>setToast(null), 3500);
  };

  const openModal = (type, data=null) => setModal({ type, data });
  const closeModal = () => setModal(null);

  const handleSave = (id) => {
    setSavedJobs(p=>{ const n={...p}; if(n[id]) delete n[id]; else n[id]=true; return n; });
    showToast(savedJobs[id] ? "Job removed from saved" : "Job saved! View in Saved Jobs.", savedJobs[id]?"info":"success");
  };

  const handleApply = (job) => openModal("apply", job);

  const confirmApply = (job, coverNote) => {
    setAppliedJobs(p=>({...p,[job.id]:true}));
    setApplications(p=>[{ id:Date.now(), title:job.title, company:job.company, appliedOn:"30 Mar 2026", status:"Under Review", statusColor:N.blue, logo:job.logo, lc:job.logoColor, stage:0, notes:"Application submitted" }, ...p]);
    closeModal();
    showToast(`Application submitted to ${job.company}!`);
  };

  const handleWithdraw = (id) => {
    setApplications(p=>p.filter(a=>a.id!==id));
    showToast("Application withdrawn.", "info");
  };

  const saveProfile = () => {
    setProfile(editProfileForm);
    closeModal();
    showToast("Profile updated successfully!");
  };

  const savePrefs = () => {
    setProfile(p=>({...p,...editPrefsForm}));
    closeModal();
    showToast("Career preferences saved!");
  };

  const addSkill = () => {
    if (!newSkill.trim()) return;
    setSkills(p=>[...p, newSkill.trim()]);
    setNewSkill("");
    showToast("Skill added!");
  };

  const removeSkill = (sk) => {
    setSkills(p=>p.filter(s=>s!==sk));
    showToast("Skill removed", "info");
  };

  const handleSignOut = () => openModal("signout");

  const circumference = 2 * Math.PI * 22;
  const scoreOffset = circumference - (profile.profileScore / 100) * circumference;

  const CSS = `
    ${FONT_CSS}
    *,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
    .nk-root{font-family:'Open Sans',sans-serif;background:${N.pageBg};color:${N.textDark};font-size:13px;min-height:100vh;}
    .nk-nav{background:#fff;border-bottom:1px solid ${N.cardBorder};position:sticky;top:0;z-index:200;}
    .nk-nav-inner{max-width:1200px;margin:0 auto;display:flex;align-items:center;height:56px;padding:0 16px;}
    .nk-logo{font-family:'Lato',sans-serif;font-size:26px;font-weight:700;color:#4a0e8f;margin-right:24px;cursor:pointer;flex-shrink:0;letter-spacing:-0.5px;}
    .nk-logo span{color:${N.orange};}
    .nk-search-wrap{flex:1;display:flex;max-width:520px;margin-right:20px;border:1px solid #ccc;border-radius:2px;overflow:hidden;background:#fff;}
    .nk-search-input{flex:1;padding:8px 12px;border:none;outline:none;font-size:13px;font-family:'Open Sans',sans-serif;}
    .nk-search-btn{background:${N.orange};color:#fff;border:none;padding:0 18px;font-size:13px;font-weight:700;cursor:pointer;white-space:nowrap;font-family:'Open Sans',sans-serif;}
    .nk-search-btn:hover{background:${N.orangeHover};}
    .nk-nav-links{display:flex;align-items:center;margin-left:auto;}
    .nk-nav-link{padding:0 14px;height:56px;display:flex;align-items:center;font-size:13px;font-weight:600;color:${N.textDark};cursor:pointer;border-bottom:3px solid transparent;}
    .nk-nav-link:hover{border-bottom-color:${N.orange};color:${N.orange};}
    .nk-nav-profile{display:flex;align-items:center;gap:6px;padding:0 10px;cursor:pointer;height:56px;position:relative;}
    .nk-nav-profile:hover .nk-pd{display:block;}
    .nk-avatar{width:32px;height:32px;border-radius:50%;background:${N.blue};color:#fff;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;flex-shrink:0;}
    .nk-pd{display:none;position:absolute;top:56px;right:0;background:#fff;border:1px solid ${N.cardBorder};border-radius:3px;min-width:200px;box-shadow:0 4px 12px rgba(0,0,0,.12);z-index:300;}
    .nk-dd{padding:10px 16px;font-size:13px;color:${N.textDark};cursor:pointer;border-bottom:1px solid ${N.divider};}
    .nk-dd:hover{background:#f5f5f5;}
    .nk-subnav{background:#fff;border-bottom:1px solid ${N.cardBorder};}
    .nk-subnav-inner{max-width:1200px;margin:0 auto;display:flex;align-items:center;padding:0 16px;height:44px;}
    .nk-st{padding:0 14px;height:44px;display:flex;align-items:center;font-size:13px;color:${N.textMid};cursor:pointer;border-bottom:2px solid transparent;white-space:nowrap;}
    .nk-st:hover{color:${N.blue};border-bottom-color:${N.blue};}
    .nk-st.active{color:${N.blue};border-bottom-color:${N.blue};font-weight:600;}
    .nk-body{max-width:1200px;margin:0 auto;padding:20px 16px;display:grid;grid-template-columns:1fr 316px;gap:16px;align-items:start;}
    .nk-main{display:flex;flex-direction:column;gap:16px;}
    .nk-aside{display:flex;flex-direction:column;gap:16px;}
    .nk-card{background:#fff;border:1px solid ${N.cardBorder};border-radius:4px;}
    .nk-ch{padding:12px 20px;border-bottom:1px solid ${N.divider};display:flex;align-items:center;justify-content:space-between;}
    .nk-ch h2{font-size:16px;font-weight:700;color:${N.textDark};}
    .nk-cb{padding:16px 20px;}
    .nk-job-card{padding:16px 20px;border-bottom:1px solid ${N.divider};display:flex;gap:14px;cursor:pointer;transition:background .12s;}
    .nk-job-card:last-child{border-bottom:none;}
    .nk-job-card:hover{background:#f9f9f9;}
    .nk-jt{font-size:14px;font-weight:600;color:${N.textLink};margin-bottom:3px;}
    .nk-jco{font-size:13px;font-weight:600;color:${N.textDark};margin-bottom:4px;}
    .nk-jm{font-size:12px;color:${N.textMid};display:flex;flex-wrap:wrap;gap:0;margin-bottom:6px;}
    .nk-tag{display:inline-flex;align-items:center;background:${N.tagBg};color:${N.tagText};border:1px solid #c7ddf5;border-radius:2px;padding:2px 8px;font-size:11px;margin:2px 3px 2px 0;}
    .nk-skill{display:inline-block;background:${N.tagBg};color:${N.tagText};border:1px solid #c7ddf5;border-radius:2px;padding:4px 10px;font-size:12px;margin:3px;}
    .nk-active-tag{background:${N.greenBg};color:${N.green};font-size:11px;font-weight:600;padding:3px 10px;border-radius:2px;border:1px solid #b2dfcf;display:inline-flex;align-items:center;gap:4px;margin-top:8px;}
    .nk-sec-item{display:flex;align-items:center;justify-content:space-between;padding:10px 0;border-bottom:1px solid ${N.divider};}
    .nk-sec-item:last-child{border-bottom:none;}
    .nk-tick{width:18px;height:18px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:10px;flex-shrink:0;}
    .nk-tick.done{background:${N.green};color:#fff;}
    .nk-tick.todo{background:#e0e0e0;color:#999;}
    .nk-edit-link{font-size:12px;color:${N.textLink};cursor:pointer;}
    .nk-edit-link:hover{text-decoration:underline;}
    .nk-stat-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:0;border:1px solid ${N.cardBorder};border-radius:4px;overflow:hidden;background:#fff;margin-bottom:16px;}
    .nk-stat{padding:16px 12px;text-align:center;border-right:1px solid ${N.divider};cursor:pointer;}
    .nk-stat:last-child{border-right:none;}
    .nk-stat:hover{background:#f9f9f9;}
    .nk-snum{font-size:22px;font-weight:700;color:${N.blue};font-family:'Lato',sans-serif;}
    .nk-slbl{font-size:11px;color:${N.textMid};margin-top:3px;}
    .nk-alert-bar{background:#fff8e1;border:1px solid #ffe082;border-left:3px solid #f6a609;border-radius:3px;padding:10px 14px;font-size:13px;color:#7a5500;display:flex;align-items:center;gap:8px;margin-bottom:16px;}
    .nk-view-all{text-align:center;padding:12px;border-top:1px solid ${N.divider};}
    .nk-view-all a{font-size:13px;font-weight:600;color:${N.blue};cursor:pointer;}
    .nk-view-all a:hover{text-decoration:underline;}
    @media(max-width:960px){.nk-body{grid-template-columns:1fr;}.nk-aside{display:none;}}
  `;

  const subNavTabs = [
    { id:"home", label:"My Naukri" },
    { id:"jobs", label:"Jobs For You" },
    { id:"applied", label:"Applied Jobs" },
    { id:"saved", label:"Saved Jobs" },
    { id:"alerts", label:"Job Alerts" },
  ];

  useEffect(() => {
    if (!document.getElementById("nk-gfonts")) {
      const link = document.createElement("link");
      link.id = "nk-gfonts";
      link.rel = "stylesheet";
      link.href = GOOGLE_FONTS_URL;
      document.head.appendChild(link);
    }
    let styleEl = document.getElementById("nk-styles");
    if (!styleEl) {
      styleEl = document.createElement("style");
      styleEl.id = "nk-styles";
      document.head.appendChild(styleEl);
    }
    styleEl.textContent = CSS;
    return () => {
      const el = document.getElementById("nk-styles");
      if (el) el.remove();
    };
  }, [CSS]);

  return (
    <>
      <div className="nk-root">

        {/* TOAST */}
        {toast && <Toast msg={toast.msg} type={toast.type} onDone={()=>setToast(null)} />}

        {/* TOP NAV */}
        <nav className="nk-nav">
          <div className="nk-nav-inner">
            <div className="nk-logo" onClick={()=>setActiveTab("home")}>naukri<span>.</span>com</div>
            <div className="nk-search-wrap">
              <input className="nk-search-input" placeholder="Enter skills / designations / companies" />
              <select style={{ border:"none",borderLeft:"1px solid #ccc",padding:"0 8px",fontSize:12,background:"#fff",outline:"none",color:"#333" }}>
                <option>Hyderabad</option><option>Bangalore</option><option>Mumbai</option><option>Delhi</option>
              </select>
              <button className="nk-search-btn" onClick={()=>{ setActiveTab("jobs"); showToast("Showing jobs for your search","info"); }}>Search</button>
            </div>
            <div className="nk-nav-links">
              {["Jobs","Companies","Services","Courses"].map(l=>(
                <div key={l} className="nk-nav-link" onClick={()=>showToast(`${l} section coming soon!`,"info")}>{l}</div>
              ))}
              <div className="nk-nav-profile">
                <div className="nk-avatar">AK</div>
                <span style={{ fontSize:13,fontWeight:600,color:N.textDark }}>Aditya ▾</span>
                <div className="nk-pd">
                  {[
                    {label:"View & Update Profile", action:()=>openModal("editProfile")},
                    {label:"My Naukri", action:()=>setActiveTab("home")},
                    {label:"Applied Jobs", action:()=>setActiveTab("applied")},
                    {label:"Saved Jobs", action:()=>setActiveTab("saved")},
                    {label:"Job Alerts", action:()=>setActiveTab("alerts")},
                    {label:"Sign Out", action:handleSignOut, red:true},
                  ].map((item,i)=>(
                    <div key={i} className="nk-dd" onClick={item.action} style={{ color:item.red?N.red:N.textDark }}>{item.label}</div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </nav>

        {/* SUB NAV */}
        <div className="nk-subnav">
          <div className="nk-subnav-inner">
            {subNavTabs.map(t=>(
              <div key={t.id} className={`nk-st${activeTab===t.id?" active":""}`} onClick={()=>setActiveTab(t.id)}>{t.label}</div>
            ))}
          </div>
        </div>

        {/* BODY */}
        <div className="nk-body">
          <div className="nk-main">

            {/* ── MY NAUKRI HOME ── */}
            {activeTab==="home" && <>
              {/* Profile Banner */}
              <div style={{ background:"#fff",border:`1px solid ${N.cardBorder}`,borderRadius:4,padding:20,display:"flex",gap:16,alignItems:"flex-start" }}>
                <div style={{ width:80,height:80,borderRadius:"50%",background:N.blue,color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",fontSize:26,fontWeight:700,flexShrink:0,border:"3px solid #e0e8f5",cursor:"pointer" }} onClick={()=>openModal("editPhoto")}>AK</div>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:20,fontWeight:700,color:N.textDark,marginBottom:4 }}>{profile.name}</div>
                  <div style={{ fontSize:13,color:N.textMid,marginBottom:8,lineHeight:1.5 }}>{profile.headline}</div>
                  <div style={{ display:"flex",flexWrap:"wrap",gap:14,fontSize:12,color:N.textMid }}>
                    <span>📍 {profile.location}</span><span>💼 {profile.experience}</span><span>🏢 {profile.currentCompany}</span><span>📧 {profile.email}</span>
                  </div>
                  <div className="nk-active-tag">● {profile.activeStatus}</div>
                  <div style={{ display:"flex",gap:8,marginTop:12,flexWrap:"wrap" }}>
                    <Btn variant="outline" onClick={()=>{ setEditProfileForm({...profile}); openModal("editProfile"); }}>Edit Profile</Btn>
                    <Btn variant="ghost" style={{ padding:"7px 16px",fontSize:13 }} onClick={()=>openModal("updateResume")}>Update Resume</Btn>
                    <span style={{ fontSize:11,color:N.textLight,alignSelf:"center",marginLeft:4 }}>Last Updated: {profile.lastUpdated}</span>
                  </div>
                </div>
                <div style={{ textAlign:"center",flexShrink:0 }}>
                  <svg width="60" height="60" viewBox="0 0 60 60" style={{ cursor:"pointer" }} onClick={()=>openModal("profileScore")}>
                    <circle cx="30" cy="30" r="22" fill="none" stroke="#e0e0e0" strokeWidth="5"/>
                    <circle cx="30" cy="30" r="22" fill="none" stroke={N.blue} strokeWidth="5" strokeDasharray={circumference} strokeDashoffset={scoreOffset} strokeLinecap="round" style={{ transform:"rotate(-90deg)",transformOrigin:"center" }}/>
                    <text x="30" y="35" textAnchor="middle" fontSize="12" fontWeight="700" fill={N.blue}>{profile.profileScore}%</text>
                  </svg>
                  <div style={{ fontSize:11,color:N.textMid,marginTop:2 }}>Profile Score</div>
                </div>
              </div>

              {/* Stats */}
              <div className="nk-stat-grid">
                {[
                  {num:247, label:"Profile Views (30 days)", tab:"home"},
                  {num:applications.length, label:"Jobs Applied", tab:"applied"},
                  {num:89, label:"Matching Jobs", tab:"jobs"},
                ].map((s,i)=>(
                  <div key={i} className="nk-stat" onClick={()=>setActiveTab(s.tab)}>
                    <div className="nk-snum">{s.num}</div>
                    <div className="nk-slbl">{s.label}</div>
                  </div>
                ))}
              </div>

              {/* Alert bar */}
              <div className="nk-alert-bar">
                ⚡ <strong>Boost your profile visibility</strong> — Add a portfolio link and 2 certifications to reach Expert level and get 4x more recruiter views.
                <Btn variant="secondary" style={{ marginLeft:"auto",padding:"4px 12px",fontSize:11,flexShrink:0 }} onClick={()=>openModal("addPortfolio")}>Add Portfolio</Btn>
              </div>

              {/* Recommended Jobs */}
              <div className="nk-card">
                <div className="nk-ch">
                  <h2>Recommended Jobs <span style={{ fontSize:13,fontWeight:400,color:N.textMid }}>({ALL_JOBS.length} jobs)</span></h2>
                  <span style={{ fontSize:13,color:N.textLink,cursor:"pointer" }} onClick={()=>openModal("modifyPrefs")}>Modify preferences</span>
                </div>
                {(moreJobs ? ALL_JOBS : ALL_JOBS.slice(0,4)).map(job=>(
                  <div key={job.id} className="nk-job-card">
                    <CompanyLogo letters={job.logo} color={job.logoColor} />
                    <div style={{ flex:1,minWidth:0 }}>
                      <div style={{ display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:8 }}>
                        <div>
                          <span className="nk-jt" onClick={()=>openModal("jobDetail",job)}>
                            {job.title}
                            {job.newBadge && <span style={{ background:"#e6f5e6",color:"#1a8a1a",border:"1px solid #a8d8a8",borderRadius:2,fontSize:10,fontWeight:700,padding:"1px 5px",marginLeft:6 }}>NEW</span>}
                            {job.premium && <span style={{ background:"#fff5e0",color:"#b8760a",border:"1px solid #f0c87e",borderRadius:2,fontSize:10,fontWeight:700,padding:"1px 5px",marginLeft:4 }}>PREMIUM</span>}
                          </span>
                          <div className="nk-jco">{job.company}</div>
                        </div>
                        <button onClick={()=>handleSave(job.id)} style={{ width:30,height:30,border:`1px solid ${savedJobs[job.id]?N.blue:N.cardBorder}`,background:savedJobs[job.id]?"#e8f0fb":"#fff",borderRadius:3,cursor:"pointer",fontSize:14,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0 }}>🔖</button>
                      </div>
                      <div className="nk-jm"><span>💼 {job.exp}</span><span style={{ margin:"0 6px" }}>|</span><span>₹ {job.salary}</span><span style={{ margin:"0 6px" }}>|</span><span>📍 {job.location}</span></div>
                      <div style={{ display:"flex",flexWrap:"wrap",gap:0,marginBottom:8 }}>
                        {job.skills.map(sk=><span key={sk} className="nk-tag">{sk}</span>)}
                      </div>
                      <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between" }}>
                        <span style={{ fontSize:11,color:N.textLight }}>🕐 {job.posted}</span>
                        {appliedJobs[job.id]
                          ? <span style={{ fontSize:12,color:N.green,fontWeight:600 }}>✓ Applied</span>
                          : <Btn variant="primary" style={{ padding:"5px 16px",fontSize:12 }} onClick={()=>handleApply(job)}>Apply</Btn>}
                      </div>
                    </div>
                  </div>
                ))}
                <div className="nk-view-all"><a onClick={()=>setMoreJobs(!moreJobs)}>{moreJobs?"Show Less":"View All Recommended Jobs →"}</a></div>
              </div>

              {/* Applied jobs table */}
              <div className="nk-card">
                <div className="nk-ch">
                  <h2>Applied Jobs</h2>
                  <span style={{ fontSize:13,color:N.textLink,cursor:"pointer" }} onClick={()=>setActiveTab("applied")}>View All Applied Jobs →</span>
                </div>
                <div style={{ overflowX:"auto" }}>
                  <table style={{ width:"100%",borderCollapse:"collapse" }}>
                    <thead><tr style={{ background:"#f9f9f9" }}>{["Company","Designation","Applied On","Status","Action"].map(h=><th key={h} style={{ padding:"10px 14px",textAlign:"left",fontSize:11,fontWeight:700,color:N.textMid,borderBottom:`1px solid ${N.divider}`,textTransform:"uppercase",letterSpacing:"0.04em",whiteSpace:"nowrap" }}>{h}</th>)}</tr></thead>
                    <tbody>
                      {applications.slice(0,4).map(app=>(
                        <tr key={app.id} onMouseEnter={e=>e.currentTarget.style.background="#f9f9f9"} onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                          <td style={{ padding:"12px 14px",borderBottom:`1px solid ${N.divider}` }}>
                            <div style={{ display:"flex",alignItems:"center",gap:8 }}><CompanyLogo letters={app.logo} color={app.lc} size={32}/><span style={{ fontWeight:600,fontSize:13 }}>{app.company}</span></div>
                          </td>
                          <td style={{ padding:"12px 14px",borderBottom:`1px solid ${N.divider}`,fontSize:13,color:N.textLink,cursor:"pointer",fontWeight:600 }} onClick={()=>openModal("appDetail",app)}>{app.title}</td>
                          <td style={{ padding:"12px 14px",borderBottom:`1px solid ${N.divider}`,color:N.textMid,fontSize:12,whiteSpace:"nowrap" }}>{app.appliedOn}</td>
                          <td style={{ padding:"12px 14px",borderBottom:`1px solid ${N.divider}` }}>
                            <span style={{ display:"inline-block",padding:"3px 10px",borderRadius:2,fontSize:11,fontWeight:700,background:app.statusColor+"18",color:app.statusColor,border:`1px solid ${app.statusColor}40` }}>{app.status}</span>
                          </td>
                          <td style={{ padding:"12px 14px",borderBottom:`1px solid ${N.divider}` }}>
                            <Btn variant="ghost" style={{ padding:"4px 10px",fontSize:11 }} onClick={()=>openModal("appDetail",app)}>View Details</Btn>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Skills */}
              <div className="nk-card">
                <div className="nk-ch">
                  <h2>Key Skills</h2>
                  <span style={{ fontSize:13,color:N.textLink,cursor:"pointer" }} onClick={()=>openModal("addSkills")}>+ Add Skills</span>
                </div>
                <div className="nk-cb">
                  {skills.map(sk=><span key={sk} className="nk-skill" style={{ cursor:"pointer" }} onClick={()=>openModal("addSkills")}>{sk}</span>)}
                </div>
              </div>
            </>}

            {activeTab==="jobs" && <JobsForYou jobs={ALL_JOBS} savedJobs={savedJobs} onSave={handleSave} onApply={handleApply} appliedJobs={appliedJobs} onViewJob={(j)=>openModal("jobDetail",j)} />}
            {activeTab==="applied" && <AppliedJobs applications={applications} onWithdraw={handleWithdraw} onViewDetails={(a)=>openModal("appDetail",a)} />}
            {activeTab==="saved" && <SavedJobsPage jobs={ALL_JOBS} savedJobs={savedJobs} onUnsave={handleSave} onApply={handleApply} appliedJobs={appliedJobs} onViewJob={(j)=>openModal("jobDetail",j)} />}
            {activeTab==="alerts" && <JobAlertsPage alerts={alerts} setAlerts={setAlerts} onToast={showToast} />}
          </div>

          {/* RIGHT ASIDE */}
          <aside className="nk-aside">
            {/* Profile Completeness */}
            <div className="nk-card">
              <div className="nk-ch"><h2 style={{ fontSize:14 }}>Profile Completeness</h2></div>
              <div className="nk-cb">
                <div style={{ marginBottom:14 }}>
                  <div style={{ display:"flex",justifyContent:"space-between",marginBottom:6,fontSize:13 }}>
                    <span style={{ color:N.blue,fontWeight:700 }}>Good</span>
                    <span style={{ fontWeight:700,color:N.blue }}>{profile.profileScore}%</span>
                  </div>
                  <div style={{ height:6,background:"#e0e0e0",borderRadius:3,overflow:"hidden" }}>
                    <div style={{ height:"100%",background:N.blue,borderRadius:3,width:`${profile.profileScore}%`,transition:"width 0.5s" }} />
                  </div>
                  <div style={{ fontSize:11,color:N.textMid,marginTop:5 }}>Complete your profile to increase visibility</div>
                </div>
                {PROFILE_SECTIONS.map((sec,i)=>(
                  <div key={i} className="nk-sec-item">
                    <div style={{ display:"flex",alignItems:"center",gap:6,fontSize:13,color:N.textDark }}>
                      <div className={`nk-tick${sec.complete?" done":" todo"}`}>{sec.complete?"✓":"!"}</div>
                      {sec.icon} {sec.label}
                    </div>
                    <span className="nk-edit-link" onClick={()=>openModal("section",sec)}>{sec.complete?"Edit":"Add"}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Career Preferences */}
            <div className="nk-card">
              <div className="nk-ch">
                <h2 style={{ fontSize:14 }}>Career Preferences</h2>
                <span className="nk-edit-link" onClick={()=>{ setEditPrefsForm({...profile}); openModal("editPrefs"); }}>Edit</span>
              </div>
              <div style={{ padding:"12px 16px" }}>
                {[
                  {label:"Current Role", val:profile.currentRole},
                  {label:"Current Salary", val:`₹${profile.currentSalary} PA`},
                  {label:"Expected Salary", val:`₹${profile.expectedSalary} PA`},
                  {label:"Notice Period", val:profile.noticePeriod},
                  {label:"Preferred Location", val:profile.preferredLocations?.join(", ")||"Hyderabad"},
                  {label:"Job Type", val:profile.jobType},
                ].map((r,i)=>(
                  <div key={i} style={{ display:"flex",justifyContent:"space-between",padding:"8px 0",borderBottom:`1px solid ${N.divider}`,gap:8 }}>
                    <span style={{ fontSize:12,color:N.textMid,flexShrink:0 }}>{r.label}</span>
                    <span style={{ fontSize:12,fontWeight:600,color:N.textDark,textAlign:"right" }}>{r.val}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Resume */}
            <div className="nk-card">
              <div className="nk-ch"><h2 style={{ fontSize:14 }}>Resume / CV</h2></div>
              <div style={{ padding:"14px 16px" }}>
                <div style={{ display:"flex",alignItems:"center",gap:10,marginBottom:12 }}>
                  <div style={{ width:36,height:44,background:"#e8f0fb",border:`1px solid ${N.blue}`,borderRadius:3,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,flexShrink:0 }}>📄</div>
                  <div>
                    <div style={{ fontSize:13,fontWeight:600,color:N.textLink }}>Aditya_Sharma_Resume.pdf</div>
                    <div style={{ fontSize:11,color:N.textLight }}>Updated: {profile.resumeUpdated}</div>
                  </div>
                </div>
                <div style={{ display:"flex",gap:8 }}>
                  <input type="file" ref={fileRef} style={{ display:"none" }} accept=".pdf,.doc,.docx" onChange={()=>{ showToast("Resume updated successfully!"); }} />
                  <Btn variant="ghost" style={{ flex:1 }} onClick={()=>fileRef.current.click()}>Update</Btn>
                  <Btn variant="ghost" style={{ flex:1 }} onClick={()=>{ showToast("Resume download started!","info"); }}>Download</Btn>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="nk-card">
              <div className="nk-ch"><h2 style={{ fontSize:14 }}>Quick Links</h2></div>
              <div style={{ padding:"8px 0" }}>
                {[
                  {label:"Set Job Alert", action:()=>setActiveTab("alerts")},
                  {label:"Resume Booster", action:()=>openModal("resumeBooster")},
                  {label:"View Saved Jobs", action:()=>setActiveTab("saved")},
                  {label:"Subscription Plans", action:()=>openModal("subscription")},
                  {label:"Manage Account", action:()=>openModal("account")},
                ].map((l,i)=>(
                  <div key={i} style={{ padding:"9px 16px",fontSize:13,cursor:"pointer",color:N.textLink,borderBottom:`1px solid ${N.divider}`,display:"flex",justifyContent:"space-between",alignItems:"center" }}
                    onMouseEnter={e=>e.currentTarget.style.background="#f5f5f5"} onMouseLeave={e=>e.currentTarget.style.background="transparent"}
                    onClick={l.action}>
                    {l.label} <span style={{ color:N.textLight }}>›</span>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>

        {/* FOOTER */}
        <div style={{ background:"#1a1a2e",color:"#aaa",padding:"14px 16px",marginTop:24,fontSize:12,textAlign:"center" }}>
          © 2026 Info Edge (India) Ltd. &nbsp;|&nbsp; About Naukri &nbsp;|&nbsp; Help Centre &nbsp;|&nbsp; Privacy Policy &nbsp;|&nbsp; Terms &amp; Conditions
        </div>

        {/* ════════════ MODALS ════════════ */}

        {/* EDIT PROFILE */}
        {modal?.type==="editProfile" && (
          <Modal title="Edit Basic Details" onClose={closeModal} width={600}>
            <FormRow label="Full Name"><Input value={editProfileForm.name} onChange={v=>setEditProfileForm(p=>({...p,name:v}))} /></FormRow>
            <FormRow label="Headline / Designation"><Input value={editProfileForm.headline} onChange={v=>setEditProfileForm(p=>({...p,headline:v}))} /></FormRow>
            <FormRow label="Location"><Input value={editProfileForm.location} onChange={v=>setEditProfileForm(p=>({...p,location:v}))} /></FormRow>
            <FormRow label="Email"><Input value={editProfileForm.email} onChange={v=>setEditProfileForm(p=>({...p,email:v}))} /></FormRow>
            <FormRow label="Mobile"><Input value={editProfileForm.mobile} onChange={v=>setEditProfileForm(p=>({...p,mobile:v}))} /></FormRow>
            <FormRow label="Current Company"><Input value={editProfileForm.currentCompany} onChange={v=>setEditProfileForm(p=>({...p,currentCompany:v}))} /></FormRow>
            <FormRow label="Total Experience"><Input value={editProfileForm.experience} onChange={v=>setEditProfileForm(p=>({...p,experience:v}))} /></FormRow>
            <FormRow label="Profile Summary">
              <textarea value={editProfileForm.summary||""} onChange={e=>setEditProfileForm(p=>({...p,summary:e.target.value}))} rows={4}
                style={{ width:"100%",padding:"8px 10px",border:`1px solid ${N.cardBorder}`,borderRadius:3,fontSize:13,fontFamily:"'Open Sans',sans-serif",outline:"none",resize:"vertical" }} />
            </FormRow>
            <div style={{ display:"flex",gap:10,justifyContent:"flex-end",marginTop:4 }}>
              <Btn variant="secondary" onClick={closeModal}>Cancel</Btn>
              <Btn variant="primary" onClick={saveProfile}>Save Changes</Btn>
            </div>
          </Modal>
        )}

        {/* EDIT CAREER PREFS */}
        {modal?.type==="editPrefs" && (
          <Modal title="Edit Career Preferences" onClose={closeModal} width={560}>
            <FormRow label="Current Role"><Input value={editPrefsForm.currentRole} onChange={v=>setEditPrefsForm(p=>({...p,currentRole:v}))} /></FormRow>
            <FormRow label="Current Salary (₹ PA)"><Input value={editPrefsForm.currentSalary} onChange={v=>setEditPrefsForm(p=>({...p,currentSalary:v}))} /></FormRow>
            <FormRow label="Expected Salary (₹ PA)"><Input value={editPrefsForm.expectedSalary} onChange={v=>setEditPrefsForm(p=>({...p,expectedSalary:v}))} /></FormRow>
            <FormRow label="Notice Period">
              <Select value={editPrefsForm.noticePeriod} onChange={v=>setEditPrefsForm(p=>({...p,noticePeriod:v}))} options={["Immediately","15 days","30 days","60 days","90 days"]} />
            </FormRow>
            <FormRow label="Job Type">
              <Select value={editPrefsForm.jobType} onChange={v=>setEditPrefsForm(p=>({...p,jobType:v}))} options={["Full Time","Part Time","Full Time, Remote","Contract","Freelance"]} />
            </FormRow>
            <div style={{ display:"flex",gap:10,justifyContent:"flex-end",marginTop:4 }}>
              <Btn variant="secondary" onClick={closeModal}>Cancel</Btn>
              <Btn variant="primary" onClick={savePrefs}>Save Preferences</Btn>
            </div>
          </Modal>
        )}

        {/* JOB DETAIL */}
        {modal?.type==="jobDetail" && modal.data && (
          <Modal title={modal.data.title} onClose={closeModal} width={640}>
            <div style={{ display:"flex",gap:14,marginBottom:20 }}>
              <CompanyLogo letters={modal.data.logo} color={modal.data.logoColor} size={56} />
              <div>
                <div style={{ fontSize:16,fontWeight:700,color:N.textDark }}>{modal.data.title}</div>
                <div style={{ fontSize:14,fontWeight:600,color:N.textMid,marginTop:2 }}>{modal.data.company}</div>
                <div style={{ fontSize:12,color:N.textMid,marginTop:4 }}>
                  💼 {modal.data.exp} | ₹ {modal.data.salary} | 📍 {modal.data.location}
                </div>
              </div>
            </div>
            <div style={{ display:"flex",gap:6,marginBottom:16,flexWrap:"wrap" }}>
              <span style={{ background:N.tagBg,color:N.tagText,border:`1px solid #c7ddf5`,borderRadius:2,padding:"3px 10px",fontSize:12 }}>{modal.data.type}</span>
              <span style={{ background:"#f5f5f5",color:N.textMid,borderRadius:2,padding:"3px 10px",fontSize:12,border:`1px solid ${N.cardBorder}` }}>{modal.data.openings} Openings</span>
            </div>
            <h4 style={{ fontSize:13,fontWeight:700,marginBottom:8,color:N.textDark }}>Job Description</h4>
            <p style={{ fontSize:13,color:N.textMid,lineHeight:1.7,marginBottom:16 }}>{modal.data.desc} The ideal candidate should have strong problem-solving skills, excellent communication, and a passion for building great user experiences. Experience with agile methodologies is a plus.</p>
            <h4 style={{ fontSize:13,fontWeight:700,marginBottom:8,color:N.textDark }}>Required Skills</h4>
            <div style={{ marginBottom:16 }}>{modal.data.skills.map(sk=><span key={sk} className="nk-tag" style={{ marginBottom:4 }}>{sk}</span>)}</div>
            <div style={{ borderTop:`1px solid ${N.divider}`,paddingTop:16,display:"flex",gap:10,justifyContent:"flex-end" }}>
              <Btn variant="secondary" onClick={()=>handleSave(modal.data.id)}>{savedJobs[modal.data.id]?"✓ Saved":"🔖 Save Job"}</Btn>
              {appliedJobs[modal.data.id]
                ? <span style={{ alignSelf:"center",fontSize:13,color:N.green,fontWeight:600 }}>✓ Already Applied</span>
                : <Btn variant="primary" onClick={()=>{ closeModal(); handleApply(modal.data); }}>Apply Now</Btn>}
            </div>
          </Modal>
        )}

        {/* APPLY MODAL — now a proper component, no hooks-in-IIFE */}
        {modal?.type==="apply" && modal.data && (
          <ApplyModal job={modal.data} onClose={closeModal} onConfirm={confirmApply} />
        )}

        {/* APPLICATION DETAIL */}
        {modal?.type==="appDetail" && modal.data && (
          <Modal title="Application Details" onClose={closeModal} width={560}>
            <div style={{ display:"flex",gap:14,marginBottom:20 }}>
              <CompanyLogo letters={modal.data.logo} color={modal.data.lc} size={52} />
              <div>
                <div style={{ fontSize:16,fontWeight:700,color:N.textDark }}>{modal.data.title}</div>
                <div style={{ fontSize:14,color:N.textMid,marginTop:2 }}>{modal.data.company}</div>
                <div style={{ fontSize:12,color:N.textMid,marginTop:4 }}>Applied on {modal.data.appliedOn}</div>
              </div>
            </div>
            {modal.data.stage>=0 && (
              <div style={{ marginBottom:20 }}>
                <div style={{ fontSize:13,fontWeight:700,color:N.textDark,marginBottom:12 }}>Application Stage</div>
                <div style={{ display:"flex",alignItems:"center",gap:0 }}>
                  {STAGES.map((s,i)=>(
                    <div key={i} style={{ display:"flex",alignItems:"center",flex:i<STAGES.length-1?1:"none" }}>
                      <div style={{ display:"flex",flexDirection:"column",alignItems:"center",gap:4 }}>
                        <div style={{ width:i===modal.data.stage?18:14,height:i===modal.data.stage?18:14,borderRadius:"50%",background:i<=modal.data.stage?N.blue:"#e0e0e0",border:i===modal.data.stage?`3px solid #b3d4f5`:"none",transition:"all 0.2s" }} />
                        <div style={{ fontSize:10,color:i<=modal.data.stage?N.blue:N.textMid,fontWeight:i===modal.data.stage?700:400,whiteSpace:"nowrap" }}>{s}</div>
                      </div>
                      {i<STAGES.length-1 && <div style={{ flex:1,height:2,background:i<modal.data.stage?N.blue:"#e0e0e0",margin:"0 3px",marginBottom:18 }} />}
                    </div>
                  ))}
                </div>
              </div>
            )}
            <div style={{ background:"#f9f9f9",border:`1px solid ${N.cardBorder}`,borderRadius:3,padding:"12px 14px",marginBottom:16 }}>
              <div style={{ fontSize:12,fontWeight:700,color:N.textMid,marginBottom:4,textTransform:"uppercase",letterSpacing:"0.04em" }}>Notes</div>
              <div style={{ fontSize:13,color:N.textDark }}>{modal.data.notes}</div>
            </div>
            <div style={{ display:"flex",gap:10,justifyContent:"flex-end" }}>
              <Btn variant="secondary" onClick={closeModal}>Close</Btn>
              {modal.data.status!=="Not Suitable" && (
                <Btn variant="danger" onClick={()=>{ handleWithdraw(modal.data.id); closeModal(); }}>Withdraw Application</Btn>
              )}
            </div>
          </Modal>
        )}

        {/* ADD SKILLS */}
        {modal?.type==="addSkills" && (
          <Modal title="Manage Key Skills" onClose={closeModal} width={520}>
            <div style={{ marginBottom:16 }}>
              <div style={{ display:"flex",gap:8,marginBottom:12 }}>
                <input value={newSkill} onChange={e=>setNewSkill(e.target.value)} onKeyDown={e=>e.key==="Enter"&&addSkill()} placeholder="Type a skill and press Enter or Add..."
                  style={{ flex:1,padding:"8px 10px",border:`1px solid ${N.cardBorder}`,borderRadius:3,fontSize:13,fontFamily:"'Open Sans',sans-serif",outline:"none" }} />
                <Btn variant="primary" onClick={addSkill}>Add</Btn>
              </div>
              <div>
                {skills.map(sk=>(
                  <span key={sk} className="nk-skill" style={{ cursor:"pointer",position:"relative" }}>
                    {sk} <span onClick={()=>removeSkill(sk)} style={{ marginLeft:4,color:N.red,fontWeight:700,cursor:"pointer" }}>×</span>
                  </span>
                ))}
              </div>
            </div>
            <div style={{ display:"flex",justifyContent:"flex-end" }}>
              <Btn variant="primary" onClick={()=>{ showToast("Skills saved!"); closeModal(); }}>Done</Btn>
            </div>
          </Modal>
        )}

        {/* PROFILE SCORE */}
        {modal?.type==="profileScore" && (
          <Modal title="Your Profile Score" onClose={closeModal} width={480}>
            <div style={{ textAlign:"center",padding:"12px 0 20px" }}>
              <svg width="90" height="90" viewBox="0 0 90 90" style={{ margin:"0 auto",display:"block" }}>
                <circle cx="45" cy="45" r="38" fill="none" stroke="#e0e0e0" strokeWidth="7"/>
                <circle cx="45" cy="45" r="38" fill="none" stroke={N.blue} strokeWidth="7" strokeDasharray={2*Math.PI*38} strokeDashoffset={2*Math.PI*38-(profile.profileScore/100)*2*Math.PI*38} strokeLinecap="round" style={{ transform:"rotate(-90deg)",transformOrigin:"center" }}/>
                <text x="45" y="52" textAnchor="middle" fontSize="20" fontWeight="700" fill={N.blue}>{profile.profileScore}%</text>
              </svg>
              <div style={{ fontSize:16,fontWeight:700,color:N.textDark,marginTop:8 }}>Good Profile</div>
              <div style={{ fontSize:13,color:N.textMid,marginTop:4 }}>Complete remaining sections to boost visibility by up to 4x</div>
            </div>
            {[
              {label:"Add Portfolio Link",pts:"+10 pts",done:false},
              {label:"Add 2 Certifications",pts:"+8 pts",done:false},
              {label:"Add Projects",pts:"+5 pts",done:false},
            ].map((item,idx)=>(
              <div key={idx} style={{ display:"flex",justifyContent:"space-between",padding:"10px 0",borderBottom:`1px solid ${N.divider}` }}>
                <span style={{ fontSize:13,color:N.textDark }}>➕ {item.label}</span>
                <span style={{ fontSize:12,fontWeight:700,color:N.green }}>{item.pts}</span>
              </div>
            ))}
            <div style={{ display:"flex",justifyContent:"flex-end",marginTop:16 }}>
              <Btn variant="primary" onClick={closeModal}>Got it</Btn>
            </div>
          </Modal>
        )}

        {/* UPDATE RESUME */}
        {modal?.type==="updateResume" && (
          <Modal title="Update Resume" onClose={closeModal} width={480}>
            <div style={{ border:`2px dashed ${N.cardBorder}`,borderRadius:4,padding:30,textAlign:"center",marginBottom:16,cursor:"pointer",background:"#fafafa" }} onClick={()=>fileRef.current.click()}>
              <div style={{ fontSize:36,marginBottom:8 }}>📤</div>
              <div style={{ fontSize:14,fontWeight:600,color:N.textDark,marginBottom:4 }}>Drop your resume here or click to upload</div>
              <div style={{ fontSize:12,color:N.textMid }}>Supports PDF, DOC, DOCX (Max 2 MB)</div>
              <input type="file" ref={fileRef} style={{ display:"none" }} accept=".pdf,.doc,.docx" onChange={()=>{ showToast("Resume updated successfully!"); closeModal(); }} />
            </div>
            <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",background:"#f9f9f9",border:`1px solid ${N.cardBorder}`,borderRadius:3,padding:"10px 14px" }}>
              <div style={{ display:"flex",gap:8,alignItems:"center" }}>
                <span style={{ fontSize:20 }}>📄</span>
                <div>
                  <div style={{ fontSize:13,fontWeight:600,color:N.textDark }}>Aditya_Sharma_Resume.pdf</div>
                  <div style={{ fontSize:11,color:N.textMid }}>Updated: {profile.resumeUpdated}</div>
                </div>
              </div>
              <Btn variant="ghost" style={{ padding:"4px 10px",fontSize:11 }} onClick={()=>{ showToast("Download started!","info"); }}>Download</Btn>
            </div>
            <div style={{ display:"flex",gap:10,justifyContent:"flex-end",marginTop:16 }}>
              <Btn variant="secondary" onClick={closeModal}>Cancel</Btn>
              <Btn variant="primary" onClick={()=>fileRef.current.click()}>Upload New Resume</Btn>
            </div>
          </Modal>
        )}

        {/* SECTION EDIT */}
        {modal?.type==="section" && modal.data && (
          <Modal title={`${modal.data.complete?"Edit":"Add"} ${modal.data.label}`} onClose={closeModal} width={500}>
            <div style={{ padding:"20px 0 10px",textAlign:"center" }}>
              <div style={{ fontSize:48,marginBottom:12 }}>{modal.data.icon}</div>
              <div style={{ fontSize:15,fontWeight:600,color:N.textDark,marginBottom:8 }}>{modal.data.complete?`Edit your ${modal.data.label}`:`Add ${modal.data.label} to your profile`}</div>
              <div style={{ fontSize:13,color:N.textMid,marginBottom:20 }}>This section helps recruiters evaluate your profile better.</div>
              <Btn variant="primary" onClick={()=>{ showToast(`${modal.data.label} ${modal.data.complete?"updated":"added"} successfully!`); closeModal(); }}>
                {modal.data.complete?"Save Changes":"Add Now"}
              </Btn>
            </div>
          </Modal>
        )}

        {/* RESUME BOOSTER */}
        {modal?.type==="resumeBooster" && (
          <Modal title="Resume Booster" onClose={closeModal} width={500}>
            <div style={{ textAlign:"center",padding:"16px 0" }}>
              <div style={{ fontSize:48,marginBottom:12 }}>🚀</div>
              <h3 style={{ fontSize:18,fontWeight:700,color:N.textDark,marginBottom:8 }}>Get 3x More Interview Calls</h3>
              <p style={{ fontSize:13,color:N.textMid,lineHeight:1.7,marginBottom:20 }}>Resume Booster highlights your profile at the top of recruiter search results for 30 days.</p>
              {[
                {plan:"Basic Booster",price:"₹499",features:["Top listing for 15 days","2x profile visibility"]},
                {plan:"Premium Booster",price:"₹999",features:["Top listing for 30 days","3x profile visibility","Featured badge"]},
              ].map((p,i)=>(
                <div key={i} style={{ border:`${i===1?"2px solid "+N.blue:"1px solid "+N.cardBorder}`,borderRadius:4,padding:16,marginBottom:12,textAlign:"left",background:i===1?"#f0f7ff":"#fff" }}>
                  <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8 }}>
                    <span style={{ fontSize:14,fontWeight:700,color:N.textDark }}>{p.plan}</span>
                    <span style={{ fontSize:16,fontWeight:700,color:N.blue }}>{p.price}</span>
                  </div>
                  {p.features.map((f,fi)=><div key={fi} style={{ fontSize:12,color:N.textMid,padding:"2px 0" }}>✓ {f}</div>)}
                  <Btn variant={i===1?"blue":"outline"} style={{ width:"100%",marginTop:10,padding:"8px" }} onClick={()=>{ showToast(`${p.plan} activated!`); closeModal(); }}>
                    Activate {p.plan}
                  </Btn>
                </div>
              ))}
            </div>
          </Modal>
        )}

        {/* SUBSCRIPTION */}
        {modal?.type==="subscription" && (
          <Modal title="Naukri Subscription Plans" onClose={closeModal} width={560}>
            <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:12 }}>
              {[
                {name:"Free",price:"₹0",color:"#666",features:["Basic Job Search","5 Applications/day","Email Alerts"]},
                {name:"Pro",price:"₹999/mo",color:N.blue,features:["Unlimited Applications","Priority Listing","Resume Highlights","Recruiter Insights"]},
              ].map((plan,i)=>(
                <div key={i} style={{ border:`${i===1?"2px solid "+N.blue:"1px solid "+N.cardBorder}`,borderRadius:4,padding:16,textAlign:"center",background:i===1?"#f0f7ff":"#fff" }}>
                  <div style={{ fontSize:16,fontWeight:700,color:plan.color }}>{plan.name}</div>
                  <div style={{ fontSize:22,fontWeight:700,color:N.textDark,margin:"8px 0" }}>{plan.price}</div>
                  {plan.features.map((f,fi)=><div key={fi} style={{ fontSize:12,color:N.textMid,padding:"4px 0" }}>✓ {f}</div>)}
                  <Btn variant={i===1?"blue":"secondary"} style={{ width:"100%",marginTop:12 }} onClick={()=>{ showToast(i===0?"You are on Free plan":"Pro plan activated!",i===0?"info":"success"); closeModal(); }}>
                    {i===0?"Current Plan":"Upgrade to Pro"}
                  </Btn>
                </div>
              ))}
            </div>
          </Modal>
        )}

        {/* ACCOUNT */}
        {modal?.type==="account" && (
          <Modal title="Manage Account" onClose={closeModal} width={480}>
            {[
              {label:"Change Password",icon:"🔒",action:()=>{ showToast("Password reset email sent!","info"); closeModal(); }},
              {label:"Notification Settings",icon:"🔔",action:()=>showToast("Notifications settings updated","info")},
              {label:"Privacy Settings",icon:"🛡️",action:()=>showToast("Privacy settings saved","info")},
              {label:"Linked Accounts",icon:"🔗",action:()=>showToast("LinkedIn linked successfully!")},
              {label:"Delete Account",icon:"🗑️",action:()=>{ showToast("Account deletion request submitted","info"); closeModal(); },red:true},
            ].map((item,i)=>(
              <div key={i} style={{ display:"flex",alignItems:"center",justifyContent:"space-between",padding:"12px 0",borderBottom:`1px solid ${N.divider}`,cursor:"pointer" }}
                onMouseEnter={e=>e.currentTarget.style.background="#f9f9f9"} onMouseLeave={e=>e.currentTarget.style.background="transparent"}
                onClick={item.action}>
                <div style={{ display:"flex",gap:10,alignItems:"center",fontSize:14,color:item.red?N.red:N.textDark }}>
                  <span>{item.icon}</span> {item.label}
                </div>
                <span style={{ color:N.textLight }}>›</span>
              </div>
            ))}
          </Modal>
        )}

        {/* ADD PORTFOLIO */}
        {modal?.type==="addPortfolio" && (
          <Modal title="Add Portfolio Link" onClose={closeModal} width={440}>
            <FormRow label="Portfolio URL">
              <Input placeholder="https://yourportfolio.com" value="" onChange={()=>{}} />
            </FormRow>
            <FormRow label="GitHub URL">
              <Input placeholder="https://github.com/username" value="" onChange={()=>{}} />
            </FormRow>
            <FormRow label="LinkedIn URL">
              <Input placeholder="https://linkedin.com/in/username" value="" onChange={()=>{}} />
            </FormRow>
            <div style={{ display:"flex",gap:10,justifyContent:"flex-end" }}>
              <Btn variant="secondary" onClick={closeModal}>Cancel</Btn>
              <Btn variant="primary" onClick={()=>{ showToast("Portfolio links saved! Profile score updated to 82%"); closeModal(); }}>Save Links</Btn>
            </div>
          </Modal>
        )}

        {/* MODIFY JOB PREFS */}
        {modal?.type==="modifyPrefs" && (
          <Modal title="Modify Job Preferences" onClose={closeModal} width={500}>
            <FormRow label="Preferred Roles">
              <Input placeholder="e.g. Frontend Developer, React Developer" value="React Developer, Frontend Lead" onChange={()=>{}} />
            </FormRow>
            <FormRow label="Expected Salary Range">
              <Select value="20-30 LPA" onChange={()=>{}} options={["10-15 LPA","15-20 LPA","20-30 LPA","30-50 LPA","50+ LPA"]} />
            </FormRow>
            <FormRow label="Work Mode">
              <Select value="All" onChange={()=>{}} options={["All","Remote Only","Hybrid Only","On-site Only"]} />
            </FormRow>
            <FormRow label="Experience Level">
              <Select value="Senior (5-8 Years)" onChange={()=>{}} options={["Junior (0-2 Years)","Mid (2-5 Years)","Senior (5-8 Years)","Lead (8+ Years)"]} />
            </FormRow>
            <div style={{ display:"flex",gap:10,justifyContent:"flex-end" }}>
              <Btn variant="secondary" onClick={closeModal}>Cancel</Btn>
              <Btn variant="primary" onClick={()=>{ showToast("Job preferences updated!"); closeModal(); }}>Save Preferences</Btn>
            </div>
          </Modal>
        )}

        {/* SIGN OUT */}
        {modal?.type==="signout" && (
          <Modal title="Sign Out" onClose={closeModal} width={380}>
            <div style={{ textAlign:"center",padding:"16px 0" }}>
              <div style={{ fontSize:40,marginBottom:12 }}>👋</div>
              <div style={{ fontSize:15,fontWeight:600,color:N.textDark,marginBottom:8 }}>Are you sure you want to sign out?</div>
              <div style={{ fontSize:13,color:N.textMid,marginBottom:24 }}>You will be logged out of your Naukri account.</div>
              <div style={{ display:"flex",gap:10,justifyContent:"center" }}>
                <Btn variant="secondary" onClick={closeModal}>Cancel</Btn>
                <Btn variant="danger" onClick={()=>{ closeModal(); showToast("You have been signed out","info"); }}>Sign Out</Btn>
              </div>
            </div>
          </Modal>
        )}

        {/* EDIT PHOTO */}
        {modal?.type==="editPhoto" && (
          <Modal title="Update Profile Photo" onClose={closeModal} width={400}>
            <div style={{ textAlign:"center",padding:"16px 0" }}>
              <div style={{ width:100,height:100,borderRadius:"50%",background:N.blue,color:"#fff",fontSize:36,fontWeight:700,display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 16px",border:"4px solid #e0e8f5" }}>AK</div>
              <p style={{ fontSize:13,color:N.textMid,marginBottom:20 }}>Upload a professional photo to get 40% more recruiter attention.</p>
              <div style={{ display:"flex",gap:10,justifyContent:"center" }}>
                <Btn variant="outline" onClick={()=>{ showToast("Photo upload opened","info"); closeModal(); }}>Upload Photo</Btn>
                <Btn variant="secondary" onClick={closeModal}>Cancel</Btn>
              </div>
            </div>
          </Modal>
        )}

      </div>
    </>
  );
}