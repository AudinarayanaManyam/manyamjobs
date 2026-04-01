import { useState, useMemo, useEffect } from 'react';
import { MapPin, Briefcase, BookmarkCheck, ArrowRight, Clock, CheckCircle, Share2, Copy, Mail, Linkedin, Twitter, Link2, Trash2, Calendar, Sparkles, ChevronDown } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { LOCATIONS_LIST, JOB_CATEGORIES, CANDIDATES } from '../../data/mockData';
import { StatusBadge, Modal, SearchInput, Select, Alert } from '../../components/ui';
import type { Page } from '../../types';

const N = {
  orange: "#f16424", orangeHover: "#d94f10",
  blue: "#4a90d9", blueHover: "#2a6db5",
  green: "#0a8a4e", greenBg: "#e6f5ef",
  red: "#c0392b", redBg: "#fdecea",
  pageBg: "#f2f2f2", white: "#ffffff",
  cardBorder: "#e2e2e2", divider: "#ebebeb",
  textDark: "#333333", textMid: "#666666", textLight: "#999999", textLink: "#1a6abd",
  tagBg: "#e8f0fb", tagText: "#1a6abd",
};

const FONT_CSS = `@import url('https://fonts.googleapis.com/css2?family=Lato:wght@400;700&family=Open+Sans:wght@400;600;700&display=swap');`;
const GOOGLE_FONTS_URL = 'https://fonts.googleapis.com/css2?family=Lato:wght@400;700&family=Open+Sans:wght@400;600;700&display=swap';

function Btn({ variant = "primary", onClick, children, style = {}, disabled = false }) {
  const base = { border: "none", borderRadius: 2, fontSize: 13, fontWeight: 700, cursor: disabled ? "not-allowed" : "pointer", fontFamily: "'Open Sans',sans-serif", padding: "7px 18px", opacity: disabled ? 0.6 : 1, transition: "background 0.15s", ...style };
  const variants = {
    primary: { background: N.orange, color: "#fff" },
    outline: { background: "#fff", color: N.orange, border: `1px solid ${N.orange}` },
    blue: { background: N.blue, color: "#fff" },
    ghost: { background: "#fff", color: N.blue, border: `1px solid ${N.blue}` },
    danger: { background: N.red, color: "#fff" },
    secondary: { background: "#f5f5f5", color: N.textDark, border: `1px solid ${N.cardBorder}` },
  };
  return <button style={{ ...base, ...variants[variant], ...style }} onClick={disabled ? undefined : onClick}>{children}</button>;
}

function ModalWrap({ title, onClose, children, width = 560 }) {
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }} onClick={onClose}>
      <div style={{ background: "#fff", borderRadius: 4, width: "100%", maxWidth: width, maxHeight: "90vh", overflowY: "auto", boxShadow: "0 8px 40px rgba(0,0,0,0.2)" }} onClick={e => e.stopPropagation()}>
        <div style={{ padding: "16px 20px", borderBottom: `1px solid ${N.divider}`, display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, background: "#fff", zIndex: 1 }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, color: N.textDark }}>{title}</h3>
          <button onClick={onClose} style={{ background: "none", border: "none", fontSize: 20, cursor: "pointer", color: N.textMid, lineHeight: 1 }}>×</button>
        </div>
        <div style={{ padding: "20px" }}>{children}</div>
      </div>
    </div>
  );
}

function Toast({ msg, type = "success", onDone }) {
  const colors = { success: "#0a8a4e", error: N.red, info: N.blue };
  return (
    <div style={{ position: "fixed", top: 72, right: 20, zIndex: 2000, background: colors[type] || colors.success, color: "#fff", padding: "10px 20px", borderRadius: 4, fontSize: 13, fontWeight: 600, boxShadow: "0 4px 16px rgba(0,0,0,0.2)", display: "flex", alignItems: "center", gap: 10, maxWidth: 360 }}>
      {type === "success" ? "✓" : type === "error" ? "✕" : "ℹ"} {msg}
      <button onClick={onDone} style={{ background: "none", border: "none", color: "#fff", cursor: "pointer", marginLeft: "auto", fontSize: 16 }}>×</button>
    </div>
  );
}

function CompanyLogo({ letters, color, size = 44 }) {
  return <div style={{ width: size, height: size, borderRadius: 4, background: color, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: size * 0.28, fontWeight: 700, fontFamily: "'Lato',sans-serif", flexShrink: 0, border: `1px solid ${N.cardBorder}` }}>{letters}</div>;
}

export function BrowseJobsPage() {
  const { jobs, applications, showToast, currentUser, createApplication } = useApp();
  const { setPage } = useApp();
  const candidate = CANDIDATES.find(c => c.userId === currentUser?.id) || CANDIDATES[0];
  
  const [activeTab, setActiveTab] = useState("jobs");
  const [search, setSearch] = useState('');
  const [location, setLocation] = useState('');
  const [cat, setCat] = useState('');
  const [expMax, setExpMax] = useState('');
  const [salMin, setSalMin] = useState('');
  const [applyOpen, setApplyOpen] = useState(null);
  const [coverLetter, setCoverLetter] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [appliedJobTitle, setAppliedJobTitle] = useState('');
  const [toast, setToast] = useState(null);
  const [profileOpen, setProfileOpen] = useState(false);

  const [savedJobs, setSavedJobs] = useState(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('savedJobs');
      return stored ? JSON.parse(stored) : [];
    }
    return [];
  });

  const showToastMsg = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  };

  const saveSavedJobsToStorage = (jobsList) => {
    localStorage.setItem('savedJobs', JSON.stringify(jobsList));
  };

  const filtered = useMemo(() => jobs.filter(j => {
    const ms = !search || j.title.toLowerCase().includes(search.toLowerCase()) || j.companyName.toLowerCase().includes(search.toLowerCase()) || j.skillsRequired.some(s => s.toLowerCase().includes(search.toLowerCase()));
    const ml = !location || j.location.toLowerCase().includes(location.toLowerCase()) || j.isRemote;
    const mc = !cat || j.category === cat;
    const me = !expMax || j.experienceMin <= parseInt(expMax);
    const msal = !salMin || j.salaryMax >= parseInt(salMin);
    return ms && ml && mc && me && msal && j.status === 'active';
  }), [jobs, search, location, cat, expMax, salMin]);

  const appliedIds = new Set(applications.map(a => a.jobId));
  const selectedJob = jobs.find(j => j.id === applyOpen);

  const applyJob = () => {
    if (!selectedJob) return;

    createApplication({
      jobId: selectedJob.id,
      candidateId: candidate.id,
      candidateName: candidate.name,
      candidateEmail: candidate.email,
      candidatePhone: candidate.phone,
      jobTitle: selectedJob.title,
      companyId: selectedJob.companyId,
      companyName: selectedJob.companyName,
      recruiterId: selectedJob.recruiterId,
      recruiterName: selectedJob.recruiterName,
      experience: candidate.experience,
      currentCTC: candidate.currentCTC,
      expectedCTC: candidate.expectedCTC,
      noticePeriod: candidate.noticePeriod,
      coverLetter: coverLetter,
      resumeUrl: candidate.resumeUrl,
    });

    setAppliedJobTitle(selectedJob.title);
    setApplyOpen(null);
    setShowSuccess(true);
    setCoverLetter('');
    showToastMsg(`Application submitted to ${selectedJob.companyName}!`);
  };

  const toggleSaveJob = (jobId) => {
    if (savedJobs.includes(jobId)) {
      const updated = savedJobs.filter(id => id !== jobId);
      setSavedJobs(updated);
      saveSavedJobsToStorage(updated);
      showToastMsg('Job removed from saved list');
    } else {
      const updated = [...savedJobs, jobId];
      setSavedJobs(updated);
      saveSavedJobsToStorage(updated);
      showToastMsg('Job saved to your list!', 'success');
    }
  };

  const goToPage = (page: Page) => setPage(page);

  const CSS = `
    ${FONT_CSS}
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    .nk-root { font-family: 'Open Sans', sans-serif; background: ${N.pageBg}; color: ${N.textDark}; font-size: 13px; min-height: 100vh; }
    .nk-nav { background: #fff; border-bottom: 1px solid ${N.cardBorder}; position: sticky; top: 0; z-index: 200; }
    .nk-nav-inner { max-width: 1200px; margin: 0 auto; display: flex; align-items: center; height: 56px; padding: 0 16px; }
    .nk-logo { font-family: 'Lato', sans-serif; font-size: 26px; font-weight: 700; color: #4a0e8f; margin-right: 24px; cursor: pointer; flex-shrink: 0; letter-spacing: -0.5px; }
    .nk-logo span { color: ${N.orange}; }
    .nk-search-wrap { flex: 1; display: flex; max-width: 520px; margin-right: 20px; border: 1px solid #ccc; border-radius: 2px; overflow: hidden; background: #fff; }
    .nk-search-input { flex: 1; padding: 8px 12px; border: none; outline: none; font-size: 13px; font-family: 'Open Sans', sans-serif; }
    .nk-search-btn { background: ${N.orange}; color: #fff; border: none; padding: 0 18px; font-size: 13px; font-weight: 700; cursor: pointer; white-space: nowrap; font-family: 'Open Sans', sans-serif; }
    .nk-search-btn:hover { background: ${N.orangeHover}; }
    .nk-nav-links { display: flex; align-items: center; margin-left: auto; }
    .nk-nav-link { padding: 0 14px; height: 56px; display: flex; align-items: center; font-size: 13px; font-weight: 600; color: ${N.textDark}; cursor: pointer; border-bottom: 3px solid transparent; }
    .nk-nav-link:hover { border-bottom-color: ${N.orange}; color: ${N.orange}; }
    .nk-nav-profile { display: flex; align-items: center; gap: 6px; padding: 0 10px; cursor: pointer; height: 56px; position: relative; }
    .nk-nav-profile:hover .nk-pd { display: block; }
    .nk-avatar { width: 32px; height: 32px; border-radius: 50%; background: ${N.blue}; color: #fff; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 700; flex-shrink: 0; }
    .nk-pd { display: none; position: absolute; top: 56px; right: 0; background: #fff; border: 1px solid ${N.cardBorder}; border-radius: 3px; min-width: 200px; box-shadow: 0 4px 12px rgba(0,0,0,.12); z-index: 300; }
    .nk-dd { padding: 10px 16px; font-size: 13px; color: ${N.textDark}; cursor: pointer; border-bottom: 1px solid ${N.divider}; }
    .nk-dd:hover { background: #f5f5f5; }
    .nk-subnav { background: #fff; border-bottom: 1px solid ${N.cardBorder}; }
    .nk-subnav-inner { max-width: 1200px; margin: 0 auto; display: flex; align-items: center; padding: 0 16px; height: 44px; }
    .nk-st { padding: 0 14px; height: 44px; display: flex; align-items: center; font-size: 13px; color: ${N.textMid}; cursor: pointer; border-bottom: 2px solid transparent; white-space: nowrap; }
    .nk-st:hover { color: ${N.blue}; border-bottom-color: ${N.blue}; }
    .nk-st.active { color: ${N.blue}; border-bottom-color: ${N.blue}; font-weight: 600; }
    .nk-body { max-width: 1200px; margin: 0 auto; padding: 20px 16px; }
    .nk-card { background: #fff; border: 1px solid ${N.cardBorder}; border-radius: 4px; }
    .nk-ch { padding: 12px 20px; border-bottom: 1px solid ${N.divider}; display: flex; align-items: center; justify-content: space-between; }
    .nk-ch h2 { font-size: 16px; font-weight: 700; color: ${N.textDark}; }
    .nk-cb { padding: 16px 20px; }
    .nk-tag { display: inline-flex; align-items: center; background: ${N.tagBg}; color: ${N.tagText}; border: 1px solid #c7ddf5; border-radius: 2px; padding: 2px 8px; font-size: 11px; margin: 2px 3px 2px 0; }
    .nk-job-card { padding: 16px 20px; border-bottom: 1px solid ${N.divider}; display: flex; gap: 14px; cursor: pointer; transition: background .12s; }
    .nk-job-card:last-child { border-bottom: none; }
    .nk-job-card:hover { background: #f9f9f9; }
    .nk-jt { font-size: 14px; font-weight: 600; color: ${N.textLink}; margin-bottom: 3px; }
    .nk-jco { font-size: 13px; font-weight: 600; color: ${N.textDark}; margin-bottom: 4px; }
    .nk-jm { font-size: 12px; color: ${N.textMid}; display: flex; flex-wrap: wrap; gap: 0; margin-bottom: 6px; }
    .nk-view-all { text-align: center; padding: 12px; border-top: 1px solid ${N.divider}; }
    .nk-view-all a { font-size: 13px; font-weight: 600; color: ${N.blue}; cursor: pointer; }
    .nk-view-all a:hover { text-decoration: underline; }
    .nk-filter-bar { background: #fff; border: 1px solid ${N.cardBorder}; border-radius: 4px; padding: 14px 20px; margin-bottom: 16px; display: flex; gap: 10px; flex-wrap: wrap; align-items: center; }
    .nk-filter-input { flex: 1; min-width: 200px; padding: 7px 12px; border: 1px solid ${N.cardBorder}; border-radius: 3px; font-size: 13px; outline: none; font-family: 'Open Sans', sans-serif; }
    .nk-filter-btn { padding: 6px 14px; border-radius: 2px; font-size: 12px; font-weight: 600; cursor: pointer; font-family: 'Open Sans', sans-serif; border: 1px solid ${N.cardBorder}; background: #fff; color: ${N.textMid}; transition: all 0.15s; }
    .nk-filter-btn:hover { border-color: ${N.blue}; color: ${N.blue}; }
    .nk-filter-btn.active { background: ${N.blue}; color: #fff; border-color: ${N.blue}; }
    .nk-save-btn { width: 32px; height: 32px; border: 1px solid ${N.cardBorder}; background: #fff; border-radius: 3px; cursor: pointer; font-size: 14px; display: flex; align-items: center; justify-content: center; }
    .nk-save-btn.saved { background: #e8f0fb; border-color: ${N.blue}; }
    .nk-stat-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-bottom: 20px; }
    .nk-stat-card { background: #fff; border: 1px solid ${N.cardBorder}; border-radius: 4px; padding: 16px; border-top: 3px solid ${N.blue}; }
    .nk-stat-num { font-size: 24px; font-weight: 700; color: ${N.blue}; font-family: 'Lato', sans-serif; }
    .nk-stat-label { font-size: 12px; color: ${N.textMid}; margin-top: 4px; }
    @media(max-width: 960px) { .nk-filter-bar { flex-direction: column; align-items: stretch; } .nk-stat-grid { grid-template-columns: repeat(2, 1fr); } }
  `;

  const subNavTabs = [
    { id: "home", label: "My Naukri" },
    { id: "jobs", label: "Jobs For You" },
    { id: "applied", label: "Applied Jobs" },
    { id: "saved", label: "Saved Jobs" },
    { id: "alerts", label: "Job Alerts" },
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
        {toast && <Toast msg={toast.msg} type={toast.type} onDone={() => setToast(null)} />}

        {/* TOP NAV */}
        <nav className="nk-nav">
          <div className="nk-nav-inner">
            <div className="nk-logo" onClick={() => goToPage("candidate-dashboard")}>naukri<span>.</span>com</div>
            <div className="nk-search-wrap">
              <input className="nk-search-input" placeholder="Enter skills / designations / companies" value={search} onChange={e => setSearch(e.target.value)} />
              <select style={{ border: "none", borderLeft: "1px solid #ccc", padding: "0 8px", fontSize: 12, background: "#fff", outline: "none", color: "#333" }}>
                <option>All India</option>
                {LOCATIONS_LIST.slice(0, 5).map(l => <option key={l}>{l}</option>)}
              </select>
              <button className="nk-search-btn" onClick={() => showToastMsg("Showing jobs for your search", "info")}>Search</button>
            </div>
            <div className="nk-nav-links">
              {["Jobs", "Companies", "Services", "Courses"].map(l => (
                <div key={l} className="nk-nav-link" onClick={() => showToastMsg(`${l} section coming soon!`, "info")}>{l}</div>
              ))}
              <div className="nk-nav-profile">
                <div className="nk-avatar">AK</div>
                <span style={{ fontSize: 13, fontWeight: 600, color: N.textDark }}>Aditya ▾</span>
                <div className="nk-pd">
                  {[
                    { label: "My Naukri", action: () => goToPage("candidate-dashboard") },
                    { label: "Applied Jobs", action: () => goToPage("candidate-applications") },
                    { label: "Saved Jobs", action: () => { setActiveTab("saved"); } },
                    { label: "Job Alerts", action: () => goToPage("candidate-alerts") },
                    { label: "My Profile", action: () => goToPage("candidate-profile") },
                    { label: "Sign Out", action: () => showToastMsg("Signed out successfully", "info"), red: true },
                  ].map((item, i) => (
                    <div key={i} className="nk-dd" onClick={item.action} style={{ color: item.red ? N.red : N.textDark }}>{item.label}</div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </nav>

        {/* SUB NAV */}
        <div className="nk-subnav">
          <div className="nk-subnav-inner">
            {subNavTabs.map(t => (
              <div key={t.id} className={`nk-st${activeTab === t.id ? " active" : ""}`} onClick={() => { setActiveTab(t.id); if (t.id === "home") goToPage("candidate-dashboard"); if (t.id === "applied") goToPage("candidate-applications"); if (t.id === "alerts") goToPage("candidate-alerts"); }}>{t.label}</div>
            ))}
          </div>
        </div>

        {/* BODY */}
        <div className="nk-body">
          {activeTab === "jobs" && (
            <>
              <div className="nk-filter-bar">
                <input className="nk-filter-input" placeholder="Search job title or company..." value={search} onChange={e => setSearch(e.target.value)} />
                <select className="nk-filter-input" value={location} onChange={e => setLocation(e.target.value)} style={{ minWidth: 140 }}>
                  <option value="">All Locations</option>
                  {LOCATIONS_LIST.map(l => <option key={l} value={l}>{l}</option>)}
                </select>
                <select className="nk-filter-input" value={cat} onChange={e => setCat(e.target.value)} style={{ minWidth: 140 }}>
                  <option value="">All Categories</option>
                  {JOB_CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
                <select className="nk-filter-input" value={expMax} onChange={e => setExpMax(e.target.value)} style={{ minWidth: 100 }}>
                  <option value="">Experience</option>
                  <option value="1">0-1 yrs</option>
                  <option value="3">0-3 yrs</option>
                  <option value="5">0-5 yrs</option>
                  <option value="8">0-8 yrs</option>
                </select>
                {(search || location || cat || expMax) && (
                  <button className="nk-filter-btn" style={{ color: N.red, borderColor: N.red }} onClick={() => { setSearch(''); setLocation(''); setCat(''); setExpMax(''); }}>Clear all</button>
                )}
              </div>

              <div style={{ marginBottom: 12, fontSize: 13, color: N.textMid }}>{filtered.length} jobs found</div>

              <div className="nk-card">
                {filtered.length === 0 ? (
                  <div style={{ padding: 40, textAlign: "center" }}>
                    <div style={{ fontSize: 48, marginBottom: 12 }}>🔍</div>
                    <h3 style={{ fontSize: 18, fontWeight: 700, color: N.textDark, marginBottom: 8 }}>No jobs found</h3>
                    <p style={{ color: N.textMid, fontSize: 13 }}>Try different keywords or clear filters</p>
                  </div>
                ) : (
                  filtered.map(job => {
                    const matchSkills = job.skillsRequired.filter(s => candidate.skills.includes(s));
                    const matchScore = job.skillsRequired.length > 0 ? Math.round((matchSkills.length / job.skillsRequired.length) * 100) : 0;
                    const isApplied = appliedIds.has(job.id);
                    const isSaved = savedJobs.includes(job.id);
                    return (
                      <div key={job.id} className="nk-job-card">
                        <CompanyLogo letters={job.companyName.substring(0, 2).toUpperCase()} color={N.blue} size={48} />
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 8 }}>
                            <div>
                              <div className="nk-jt">{job.title}</div>
                              <div className="nk-jco">{job.companyName}</div>
                            </div>
                            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                              {matchScore > 0 && (
                                <div style={{ textAlign: "center" }}>
                                  <span style={{ fontSize: 18, fontWeight: 700, color: matchScore >= 70 ? N.green : matchScore >= 40 ? "#f6a609" : N.red }}>{matchScore}%</span>
                                  <div style={{ fontSize: 10, color: N.textMid }}>match</div>
                                </div>
                              )}
                              <button className={`nk-save-btn${isSaved ? " saved" : ""}`} onClick={() => toggleSaveJob(job.id)} title={isSaved ? "Saved" : "Save"}>
                                🔖
                              </button>
                            </div>
                          </div>
                          <div className="nk-jm">
                            <span>💼 {job.experienceMin}-{job.experienceMax} Yrs</span>
                            <span style={{ margin: "0 6px" }}>|</span>
                            <span>₹ {job.salaryMin}-{job.salaryMax} LPA</span>
                            <span style={{ margin: "0 6px" }}>|</span>
                            <span>📍 {job.location}</span>
                          </div>
                          <div style={{ display: "flex", flexWrap: "wrap", gap: 0, marginBottom: 8 }}>
                            {job.skillsRequired.slice(0, 5).map(sk => (
                              <span key={sk} className="nk-tag">{sk}</span>
                            ))}
                          </div>
                          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
                            <span style={{ fontSize: 11, color: N.textLight }}>🕐 Recently posted • {job.openings} openings</span>
                            {isApplied ? (
                              <span style={{ fontSize: 12, color: N.green, fontWeight: 600 }}>✓ Applied</span>
                            ) : (
                              <Btn variant="primary" style={{ padding: "5px 16px", fontSize: 12 }} onClick={() => setApplyOpen(job.id)}>Apply</Btn>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </>
          )}

          {activeTab === "saved" && (
            <>
              <div className="nk-card">
                <div className="nk-ch">
                  <h2>Saved Jobs ({savedJobs.length})</h2>
                </div>
                {savedJobs.length === 0 ? (
                  <div style={{ padding: 40, textAlign: "center" }}>
                    <div style={{ fontSize: 48, marginBottom: 12 }}>🔖</div>
                    <h3 style={{ fontSize: 18, fontWeight: 700, color: N.textDark, marginBottom: 8 }}>No Saved Jobs</h3>
                    <p style={{ color: N.textMid, fontSize: 13 }}>Save jobs you're interested in to review them later.</p>
                  </div>
                ) : (
                  jobs.filter(j => savedJobs.includes(j.id)).map(job => (
                    <div key={job.id} className="nk-job-card">
                      <CompanyLogo letters={job.companyName.substring(0, 2).toUpperCase()} color={N.blue} size={48} />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 8 }}>
                          <div>
                            <div className="nk-jt">{job.title}</div>
                            <div className="nk-jco">{job.companyName}</div>
                          </div>
                          <button className="nk-save-btn saved" onClick={() => toggleSaveJob(job.id)}>✕</button>
                        </div>
                        <div className="nk-jm">
                          <span>💼 {job.experienceMin}-{job.experienceMax} Yrs</span>
                          <span style={{ margin: "0 6px" }}>|</span>
                          <span>₹ {job.salaryMin}-{job.salaryMax} LPA</span>
                          <span style={{ margin: "0 6px" }}>|</span>
                          <span>📍 {job.location}</span>
                        </div>
                        <div style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 8 }}>
                          {appliedIds.has(job.id) ? (
                            <span style={{ fontSize: 12, color: N.green, fontWeight: 600 }}>✓ Applied</span>
                          ) : (
                            <Btn variant="primary" style={{ padding: "5px 14px", fontSize: 12 }} onClick={() => setApplyOpen(job.id)}>Apply</Btn>
                          )}
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </>
          )}
        </div>

        {/* FOOTER */}
        <div style={{ background: "#1a1a2e", color: "#aaa", padding: "14px 16px", marginTop: 24, fontSize: 12, textAlign: "center" }}>
          © 2026 Info Edge (India) Ltd. | About Naukri | Help Centre | Privacy Policy | Terms & Conditions
        </div>

        {/* APPLY MODAL */}
        {applyOpen && selectedJob && (
          <ModalWrap title="Apply for this Job" onClose={() => setApplyOpen(null)} width={520}>
            <div style={{ background: "#f9f9f9", border: `1px solid ${N.cardBorder}`, borderRadius: 3, padding: "12px 14px", marginBottom: 16 }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: N.textDark }}>{selectedJob.title}</div>
              <div style={{ fontSize: 13, color: N.textMid, marginTop: 2 }}>{selectedJob.companyName} • {selectedJob.location}</div>
            </div>
            <div style={{ background: N.greenBg, border: `1px solid #b2dfcf`, borderRadius: 3, padding: "10px 14px", fontSize: 12, color: N.green, marginBottom: 16 }}>
              ✓ Your resume <strong>{candidate.resumeName || "Aditya_Sharma_Resume.pdf"}</strong> will be shared with this employer.
            </div>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: N.textMid, marginBottom: 5, textTransform: "uppercase", letterSpacing: "0.04em" }}>Cover Note (Optional)</label>
              <textarea value={coverLetter} onChange={e => setCoverLetter(e.target.value)} rows={4} placeholder="Write a brief message to the employer..."
                style={{ width: "100%", padding: "8px 10px", border: `1px solid ${N.cardBorder}`, borderRadius: 3, fontSize: 13, fontFamily: "'Open Sans',sans-serif", outline: "none", resize: "vertical" }} />
            </div>
            <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", marginTop: 4 }}>
              <Btn variant="secondary" onClick={() => setApplyOpen(null)}>Cancel</Btn>
              <Btn variant="primary" onClick={applyJob}>Submit Application</Btn>
            </div>
          </ModalWrap>
        )}

        {/* SUCCESS MODAL */}
        {showSuccess && (
          <ModalWrap title="" onClose={() => setShowSuccess(false)} width={480}>
            <div style={{ textAlign: "center", padding: "20px 0" }}>
              <div style={{ width: 80, height: 80, background: N.greenBg, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px", fontSize: 40 }}>✓</div>
              <h3 style={{ fontSize: 20, fontWeight: 700, color: N.textDark, marginBottom: 8 }}>Application Submitted!</h3>
              <p style={{ fontSize: 13, color: N.textMid, marginBottom: 20 }}>Your application for <strong>{appliedJobTitle}</strong> has been sent successfully.</p>
              <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
                <Btn variant="secondary" onClick={() => { setShowSuccess(false); setActiveTab("applied"); goToPage("candidate-applications"); }}>View Applications</Btn>
                <Btn variant="primary" onClick={() => setShowSuccess(false)}>Continue Browsing</Btn>
              </div>
            </div>
          </ModalWrap>
        )}
      </div>
    </>
  );
}
