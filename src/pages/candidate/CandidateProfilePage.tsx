import { useState, useEffect, useMemo, useRef } from 'react';
import { MapPin, Briefcase, Clock, Plus, BookOpen, Award, Link2, Upload, FileText, Download, Eye, Trash2, CheckCircle, Edit2, Save } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { LOCATIONS_LIST, CANDIDATES } from '../../data/mockData';
import type { Page, WorkHistory, Education, Certification } from '../../types';

const N = {
  orange: "#f16424",
  blue: "#4a90d9",
  green: "#0a8a4e",
  red: "#c0392b",
  pageBg: "#f2f2f2",
  cardBorder: "#e2e2e2",
  divider: "#ebebeb",
  textDark: "#333333",
  textMid: "#666666",
  textLight: "#999999",
  textLink: "#1a6abd",
};

const FONT_CSS = `@import url('https://fonts.googleapis.com/css2?family=Lato:wght@400;700&family=Open+Sans:wght@400;600;700&display=swap');`;
const GOOGLE_FONTS_URL = 'https://fonts.googleapis.com/css2?family=Lato:wght@400;700&family=Open+Sans:wght@400;600;700&display=swap';

function Button({ variant = "primary", onClick, children, style = {}, disabled = false }) {
  const base = { border: "none", borderRadius: 2, fontSize: 13, fontWeight: 700, cursor: disabled ? "not-allowed" : "pointer", fontFamily: "'Open Sans',sans-serif", padding: "7px 18px", opacity: disabled ? 0.6 : 1, transition: "background 0.15s", ...style };
  const variants: Record<string, React.CSSProperties> = {
    primary: { background: N.orange, color: "#fff" },
    outline: { background: "#fff", color: N.orange, border: `1px solid ${N.orange}` },
    blue: { background: N.blue, color: "#fff" },
    ghost: { background: "#fff", color: N.blue, border: `1px solid ${N.blue}` },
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
  const colors: Record<string, string> = { success: "#0a8a4e", error: N.red, info: N.blue };
  return (
    <div style={{ position: "fixed", top: 72, right: 20, zIndex: 2000, background: colors[type] || colors.success, color: "#fff", padding: "10px 20px", borderRadius: 4, fontSize: 13, fontWeight: 600, boxShadow: "0 4px 16px rgba(0,0,0,0.2)", display: "flex", alignItems: "center", gap: 10, maxWidth: 360 }}>
      {type === "success" ? "✓" : type === "error" ? "✕" : "ℹ"} {msg}
      <button onClick={onDone} style={{ background: "none", border: "none", color: "#fff", cursor: "pointer", marginLeft: "auto", fontSize: 16 }}>×</button>
    </div>
  );
}

const TEMPLATES = [
  { id: 1, name: 'Modern', color: 'from-blue-500 to-purple-600', icon: '📄' },
  { id: 2, name: 'Classic', color: 'from-gray-600 to-gray-800', icon: '📋' },
  { id: 3, name: 'Creative', color: 'from-pink-500 to-rose-600', icon: '🎨' },
  { id: 4, name: 'Tech', color: 'from-cyan-500 to-blue-600', icon: '💻' },
];

export function CandidateProfilePage() {
  const { currentUser, showToast } = useApp();
  const { setPage } = useApp();
  const candidate = CANDIDATES.find(c => c.userId === currentUser?.id) || CANDIDATES[0];

  const [activeTab, setActiveTab] = useState("overview");
  const [toast, setToast] = useState<{msg: string; type: string} | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [profileData, setProfileData] = useState({
    name: candidate.name,
    headline: candidate.headline,
    location: candidate.location,
    noticePeriod: candidate.noticePeriod,
    phone: candidate.phone,
    email: candidate.email,
    summary: candidate.summary,
  });

  const [skills, setSkills] = useState<string[]>(candidate.skills);
  const [newSkill, setNewSkill] = useState("");

  const [uploadedResume, setUploadedResume] = useState({
    name: candidate.resumeName || "Aditya_Sharma_Resume.pdf",
    size: "2.4 MB",
    uploadedAt: "2024-03-15",
  });

  const [experienceModal, setExperienceModal] = useState(false);
  const [educationModal, setEducationModal] = useState(false);
  const [certificationModal, setCertificationModal] = useState(false);

  const profileCompleteness = useMemo(() => {
    let score = 0;
    if (profileData.name) score += 15;
    if (profileData.headline) score += 15;
    if (profileData.summary && profileData.summary.length > 50) score += 20;
    if (candidate.workHistory.length > 0) score += 20;
    if (candidate.education.length > 0) score += 15;
    if (skills.length >= 3) score += 15;
    return score;
  }, [profileData, skills]);

  const showToastMsg = (msg: string, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  };

  const goToPage = (page: Page) => setPage(page);

  const handleSaveProfile = () => {
    showToastMsg("Profile updated successfully!");
    setIsEditing(false);
  };

  const addSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills([...skills, newSkill.trim()]);
      setNewSkill("");
      showToastMsg("Skill added!");
    }
  };

  const removeSkill = (skill: string) => {
    setSkills(skills.filter(s => s !== skill));
    showToastMsg("Skill removed", "info");
  };

  const simulateUpload = (fileName: string) => {
    setUploadProgress(0);
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setUploadedResume({
            name: fileName,
            size: `${(Math.random() * 3 + 0.5).toFixed(1)} MB`,
            uploadedAt: new Date().toISOString().split('T')[0],
          });
          showToastMsg("Resume uploaded successfully!", "success");
          return 100;
        }
        return prev + 10;
      });
    }, 150);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) simulateUpload(e.target.files[0].name);
  };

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
    .nk-tab-bar { display: flex; gap: 0; border-bottom: 1px solid ${N.divider}; background: #fff; }
    .nk-tab { padding: 12px 20px; font-size: 13px; font-weight: 600; color: ${N.textMid}; cursor: pointer; border-bottom: 2px solid transparent; }
    .nk-tab:hover { color: ${N.blue}; }
    .nk-tab.active { color: ${N.blue}; border-bottom-color: ${N.blue}; }
    .nk-tag { display: inline-flex; align-items: center; background: #e8f0fb; color: #1a6abd; border: 1px solid #c7ddf5; border-radius: 2px; padding: 2px 8px; font-size: 11px; margin: 2px 3px 2px 0; }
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
    <div className="nk-root">
      {toast && <Toast msg={toast.msg} type={toast.type} onDone={() => setToast(null)} />}

      <nav className="nk-nav">
        <div className="nk-nav-inner">
          <div className="nk-logo" onClick={() => goToPage("candidate-dashboard")}>naukri<span>.</span>com</div>
          <div className="nk-search-wrap">
            <input className="nk-search-input" placeholder="Enter skills / designations / companies" />
            <select style={{ border: "none", borderLeft: "1px solid #ccc", padding: "0 8px", fontSize: 12, background: "#fff", outline: "none", color: "#333" }}>
              <option>All India</option>
              {LOCATIONS_LIST.slice(0, 5).map(l => <option key={l}>{l}</option>)}
            </select>
            <button className="nk-search-btn" onClick={() => showToastMsg("Search feature coming soon!", "info")}>Search</button>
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
                  { label: "Saved Jobs", action: () => goToPage("candidate-jobs") },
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

      <div className="nk-subnav">
        <div className="nk-subnav-inner">
          {subNavTabs.map(t => (
            <div key={t.id} className={`nk-st${t.id === "home" ? " active" : ""}`} onClick={() => {
              if (t.id === "home") goToPage("candidate-dashboard");
              if (t.id === "jobs") goToPage("candidate-jobs");
              if (t.id === "applied") goToPage("candidate-applications");
              if (t.id === "saved") goToPage("candidate-jobs");
              if (t.id === "alerts") goToPage("candidate-alerts");
            }}>{t.label}</div>
          ))}
        </div>
      </div>

      <div className="nk-body">
        {/* Profile Header */}
        <div className="nk-card" style={{ padding: 20, marginBottom: 16 }}>
          <div style={{ display: "flex", gap: 16, alignItems: "flex-start", flexWrap: "wrap" }}>
            <div style={{ width: 80, height: 80, borderRadius: "50%", background: N.blue, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, fontWeight: 700, flexShrink: 0, border: "3px solid #e0e8f5", cursor: "pointer" }}>
              {profileData.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
            </div>
            <div style={{ flex: 1 }}>
              {isEditing ? (
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  <div>
                    <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: N.textMid, marginBottom: 4, textTransform: "uppercase" }}>Full Name</label>
                    <input value={profileData.name} onChange={e => setProfileData(p => ({ ...p, name: e.target.value }))} style={{ width: "100%", padding: "8px 10px", border: "1px solid #ccc", borderRadius: 3, fontSize: 13 }} />
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: N.textMid, marginBottom: 4, textTransform: "uppercase" }}>Headline</label>
                    <input value={profileData.headline} onChange={e => setProfileData(p => ({ ...p, headline: e.target.value }))} style={{ width: "100%", padding: "8px 10px", border: "1px solid #ccc", borderRadius: 3, fontSize: 13 }} />
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: N.textMid, marginBottom: 4, textTransform: "uppercase" }}>Location</label>
                    <select value={profileData.location} onChange={e => setProfileData(p => ({ ...p, location: e.target.value }))} style={{ width: "100%", padding: "8px 10px", border: "1px solid #ccc", borderRadius: 3, fontSize: 13 }}>
                      {LOCATIONS_LIST.map(l => <option key={l}>{l}</option>)}
                    </select>
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: N.textMid, marginBottom: 4, textTransform: "uppercase" }}>Notice Period</label>
                    <select value={profileData.noticePeriod} onChange={e => setProfileData(p => ({ ...p, noticePeriod: e.target.value }))} style={{ width: "100%", padding: "8px 10px", border: "1px solid #ccc", borderRadius: 3, fontSize: 13 }}>
                      <option>Immediate</option><option>15 days</option><option>30 days</option><option>60 days</option>
                    </select>
                  </div>
                  <div style={{ gridColumn: "1 / -1" }}>
                    <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: N.textMid, marginBottom: 4, textTransform: "uppercase" }}>Summary</label>
                    <textarea value={profileData.summary} onChange={e => setProfileData(p => ({ ...p, summary: e.target.value }))} rows={3} style={{ width: "100%", padding: "8px 10px", border: "1px solid #ccc", borderRadius: 3, fontSize: 13, resize: "vertical" }} />
                  </div>
                </div>
              ) : (
                <>
                  <h2 style={{ fontSize: 20, fontWeight: 700, color: N.textDark, marginBottom: 4 }}>{profileData.name}</h2>
                  <p style={{ fontSize: 13, color: N.textMid, marginBottom: 8 }}>{profileData.headline}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 14, fontSize: 12, color: N.textMid }}>
                    <span>📍 {profileData.location}</span>
                    <span>💼 {candidate.workHistory.length} experiences</span>
                    <span>📧 {profileData.email}</span>
                  </div>
                </>
              )}
            </div>
            <div style={{ textAlign: "center", flexShrink: 0 }}>
              <svg width="60" height="60" viewBox="0 0 60 60">
                <circle cx="30" cy="30" r="22" fill="none" stroke="#e0e0e0" strokeWidth="5"/>
                <circle cx="30" cy="30" r="22" fill="none" stroke={N.blue} strokeWidth="5" strokeDasharray={2 * Math.PI * 22} strokeDashoffset={2 * Math.PI * 22 - (profileCompleteness / 100) * 2 * Math.PI * 22} strokeLinecap="round" style={{ transform: "rotate(-90deg)", transformOrigin: "center" }}/>
                <text x="30" y="35" textAnchor="middle" fontSize="12" fontWeight="700" fill={N.blue}>{profileCompleteness}%</text>
              </svg>
              <div style={{ fontSize: 11, color: N.textMid, marginTop: 2 }}>Profile Score</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 8, marginTop: 16, flexWrap: "wrap" }}>
            {isEditing ? (
              <>
                <Button variant="primary" onClick={handleSaveProfile}>Save Changes</Button>
                <Button variant="secondary" onClick={() => setIsEditing(false)}>Cancel</Button>
              </>
            ) : (
              <>
                <Button variant="primary" onClick={() => setIsEditing(true)}>Edit Profile</Button>
                <Button variant="outline" onClick={() => goToPage("candidate-resume")}>Update Resume</Button>
              </>
            )}
          </div>
        </div>

        {/* Tabs */}
        <div className="nk-card">
          <div className="nk-tab-bar">
            {[{ id: "overview", label: "Overview" }, { id: "experience", label: "Experience" }, { id: "education", label: "Education" }, { id: "skills", label: "Skills" }, { id: "certifications", label: "Certifications" }, { id: "resume", label: "Resume" }].map(tab => (
              <div key={tab.id} className={`nk-tab${activeTab === tab.id ? " active" : ""}`} onClick={() => setActiveTab(tab.id)}>{tab.label}</div>
            ))}
          </div>

          <div style={{ padding: 20 }}>
            {activeTab === "overview" && (
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <div style={{ padding: 16, background: "#f9f9f9", borderRadius: 4 }}>
                  <h4 style={{ fontSize: 14, fontWeight: 700, color: N.textDark, marginBottom: 8 }}>Professional Summary</h4>
                  <p style={{ fontSize: 13, color: N.textMid, lineHeight: 1.6 }}>{profileData.summary || "Not provided"}</p>
                </div>
                <div style={{ padding: 16, background: "#f9f9f9", borderRadius: 4 }}>
                  <h4 style={{ fontSize: 14, fontWeight: 700, color: N.textDark, marginBottom: 8 }}>Contact Information</h4>
                  <p style={{ fontSize: 13, color: N.textMid, marginBottom: 4 }}>📧 {profileData.email}</p>
                  <p style={{ fontSize: 13, color: N.textMid, marginBottom: 4 }}>📱 {profileData.phone}</p>
                  <p style={{ fontSize: 13, color: N.textMid }}>📍 {profileData.location}</p>
                </div>
              </div>
            )}

            {activeTab === "experience" && (
              <div>
                <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 16 }}>
                  <Button variant="primary" onClick={() => setExperienceModal(true)}>Add Experience</Button>
                </div>
                {candidate.workHistory.length === 0 ? (
                  <div style={{ textAlign: "center", padding: 40 }}>
                    <div style={{ fontSize: 48, marginBottom: 12 }}>💼</div>
                    <h3 style={{ fontSize: 16, fontWeight: 700, color: N.textDark, marginBottom: 8 }}>No work experience added</h3>
                    <p style={{ fontSize: 13, color: N.textMid, marginBottom: 16 }}>Add your work history to make your profile stronger</p>
                    <Button variant="primary" onClick={() => setExperienceModal(true)}>Add Experience</Button>
                  </div>
                ) : (
                  candidate.workHistory.map((w, i) => (
                    <div key={i} style={{ display: "flex", gap: 14, padding: "16px 0", borderBottom: i < candidate.workHistory.length - 1 ? "1px solid #ebebeb" : "none" }}>
                      <div style={{ width: 44, height: 44, background: "#eff6ff", border: "1px solid #dbeafe", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                        <Briefcase size={20} color={N.blue} />
                      </div>
                      <div style={{ flex: 1 }}>
                        <h4 style={{ fontSize: 14, fontWeight: 700, color: N.textDark }}>{w.title}</h4>
                        <p style={{ fontSize: 13, color: N.blue, fontWeight: 600 }}>{w.company}</p>
                        <p style={{ fontSize: 12, color: N.textMid, marginTop: 2 }}>{w.from} – {w.current ? "Present" : w.to} · {w.location}</p>
                        <p style={{ fontSize: 13, color: N.textMid, marginTop: 8, lineHeight: 1.5 }}>{w.description}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {activeTab === "education" && (
              <div>
                <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 16 }}>
                  <Button variant="primary" onClick={() => setEducationModal(true)}>Add Education</Button>
                </div>
                {candidate.education.length === 0 ? (
                  <div style={{ textAlign: "center", padding: 40 }}>
                    <div style={{ fontSize: 48, marginBottom: 12 }}>🎓</div>
                    <h3 style={{ fontSize: 16, fontWeight: 700, color: N.textDark, marginBottom: 8 }}>No education added</h3>
                    <Button variant="primary" onClick={() => setEducationModal(true)}>Add Education</Button>
                  </div>
                ) : (
                  candidate.education.map((e, i) => (
                    <div key={i} style={{ display: "flex", gap: 14, padding: "16px 0", borderBottom: i < candidate.education.length - 1 ? "1px solid #ebebeb" : "none" }}>
                      <div style={{ width: 44, height: 44, background: "#fef3c7", border: "1px solid #fde68a", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                        <BookOpen size={20} color="#d97706" />
                      </div>
                      <div style={{ flex: 1 }}>
                        <h4 style={{ fontSize: 14, fontWeight: 700, color: N.textDark }}>{e.degree}{e.field ? ` in ${e.field}` : ""}</h4>
                        <p style={{ fontSize: 13, color: N.blue, fontWeight: 600 }}>{e.institution}</p>
                        <p style={{ fontSize: 12, color: N.textMid, marginTop: 2 }}>{e.from} – {e.to}</p>
                        {e.grade && <p style={{ fontSize: 12, color: N.green, fontWeight: 600, marginTop: 4 }}>Grade: {e.grade}</p>}
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {activeTab === "skills" && (
              <div>
                <div style={{ marginBottom: 16 }}>
                  <h4 style={{ fontSize: 14, fontWeight: 700, color: N.textDark, marginBottom: 12 }}>Your Skills</h4>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 16 }}>
                    {skills.map(s => (
                      <span key={s} style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#e8f0fb", color: "#1a6abd", border: "1px solid #c7ddf5", borderRadius: 2, padding: "4px 10px", fontSize: 12, fontWeight: 600 }}>
                        {s}
                        <button onClick={() => removeSkill(s)} style={{ background: "none", border: "none", cursor: "pointer", color: "#1a6abd", fontSize: 16, padding: 0, lineHeight: 1 }}>×</button>
                      </span>
                    ))}
                  </div>
                  <div style={{ display: "flex", gap: 8 }}>
                    <input value={newSkill} onChange={e => setNewSkill(e.target.value)} onKeyDown={e => e.key === "Enter" && addSkill()} placeholder="Type a skill and press Enter..." style={{ flex: 1, padding: "8px 10px", border: "1px solid #ccc", borderRadius: 3, fontSize: 13 }} />
                    <Button variant="primary" onClick={addSkill}>Add</Button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "certifications" && (
              <div>
                <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 16 }}>
                  <Button variant="primary" onClick={() => setCertificationModal(true)}>Add Certification</Button>
                </div>
                {candidate.certifications.length === 0 ? (
                  <div style={{ textAlign: "center", padding: 40 }}>
                    <div style={{ fontSize: 48, marginBottom: 12 }}>🏆</div>
                    <h3 style={{ fontSize: 16, fontWeight: 700, color: N.textDark, marginBottom: 8 }}>No certifications added</h3>
                    <Button variant="primary" onClick={() => setCertificationModal(true)}>Add Certification</Button>
                  </div>
                ) : (
                  candidate.certifications.map((c, i) => (
                    <div key={i} style={{ display: "flex", gap: 14, padding: "16px 0", borderBottom: i < candidate.certifications.length - 1 ? "1px solid #ebebeb" : "none" }}>
                      <div style={{ width: 44, height: 44, background: "#fef3c7", border: "1px solid #fde68a", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                        <Award size={20} color="#d97706" />
                      </div>
                      <div style={{ flex: 1 }}>
                        <h4 style={{ fontSize: 14, fontWeight: 700, color: N.textDark }}>{c.name}</h4>
                        <p style={{ fontSize: 13, color: N.textMid }}>{c.issuer} · {c.year}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {activeTab === "resume" && (
              <div>
                <div style={{ background: "#f0f7ff", border: "1px solid #c7ddf5", borderRadius: 4, padding: 20, marginBottom: 20 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                    <div style={{ width: 64, height: 64, background: "#fee2e2", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32 }}>📄</div>
                    <div style={{ flex: 1 }}>
                      <h3 style={{ fontSize: 16, fontWeight: 700, color: N.textDark }}>{uploadedResume.name}</h3>
                      <div style={{ display: "flex", gap: 16, marginTop: 4, fontSize: 12, color: N.textMid }}>
                        <span>📎 {uploadedResume.size}</span>
                        <span>PDF</span>
                        <span>Updated: {new Date(uploadedResume.uploadedAt).toLocaleDateString("en-IN")}</span>
                      </div>
                    </div>
                    <div style={{ display: "flex", gap: 8 }}>
                      <Button variant="secondary" onClick={() => showToastMsg("Preview opening...", "info")} style={{ padding: "6px 12px", fontSize: 12 }}>Preview</Button>
                      <Button variant="secondary" onClick={() => showToastMsg("Download started...", "info")} style={{ padding: "6px 12px", fontSize: 12 }}>Download</Button>
                    </div>
                  </div>
                </div>

                <div style={{ border: "2px dashed #e2e2e2", borderRadius: 4, padding: 30, textAlign: "center", cursor: "pointer", marginBottom: 16 }} onClick={() => fileInputRef.current?.click()}>
                  <div style={{ fontSize: 36, marginBottom: 8 }}>📤</div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: N.textDark, marginBottom: 4 }}>Drop your resume here or click to upload</div>
                  <div style={{ fontSize: 12, color: N.textMid }}>Supports PDF, DOC, DOCX (Max 2 MB)</div>
                  <input type="file" ref={fileInputRef} onChange={handleFileSelect} accept=".pdf,.doc,.docx" style={{ display: "none" }} />
                </div>

                {uploadProgress > 0 && uploadProgress < 100 && (
                  <div style={{ marginBottom: 16 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 4 }}>
                      <span style={{ color: N.textMid }}>Uploading...</span>
                      <span style={{ fontWeight: 600, color: N.blue }}>{uploadProgress}%</span>
                    </div>
                    <div style={{ height: 4, background: "#e0e0e0", borderRadius: 2, overflow: "hidden" }}>
                      <div style={{ height: "100%", background: N.blue, width: `${uploadProgress}%`, transition: "width 0.2s" }} />
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      <div style={{ background: "#1a1a2e", color: "#aaa", padding: "14px 16px", marginTop: 24, fontSize: 12, textAlign: "center" }}>
        © 2026 Info Edge (India) Ltd. | About Naukri | Help Centre | Privacy Policy | Terms & Conditions
      </div>

      {/* Experience Modal */}
      {experienceModal && (
        <ModalWrap title="Add Work Experience" onClose={() => setExperienceModal(false)}>
          <div style={{ display: "grid", gap: 16 }}>
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: N.textMid, marginBottom: 4 }}>Job Title *</label>
              <input placeholder="e.g. Senior Developer" style={{ width: "100%", padding: "8px 10px", border: "1px solid #ccc", borderRadius: 3, fontSize: 13 }} />
            </div>
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: N.textMid, marginBottom: 4 }}>Company *</label>
              <input placeholder="Company name" style={{ width: "100%", padding: "8px 10px", border: "1px solid #ccc", borderRadius: 3, fontSize: 13 }} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <div>
                <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: N.textMid, marginBottom: 4 }}>Start Date *</label>
                <input type="month" style={{ width: "100%", padding: "8px 10px", border: "1px solid #ccc", borderRadius: 3, fontSize: 13 }} />
              </div>
              <div>
                <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: N.textMid, marginBottom: 4 }}>End Date</label>
                <input type="month" style={{ width: "100%", padding: "8px 10px", border: "1px solid #ccc", borderRadius: 3, fontSize: 13 }} />
              </div>
            </div>
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: N.textMid, marginBottom: 4 }}>Description</label>
              <textarea rows={3} placeholder="Describe your responsibilities..." style={{ width: "100%", padding: "8px 10px", border: "1px solid #ccc", borderRadius: 3, fontSize: 13, resize: "vertical" }} />
            </div>
            <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
              <Button variant="secondary" onClick={() => setExperienceModal(false)}>Cancel</Button>
              <Button variant="primary" onClick={() => { showToastMsg("Experience added!"); setExperienceModal(false); }}>Save</Button>
            </div>
          </div>
        </ModalWrap>
      )}

      {/* Education Modal */}
      {educationModal && (
        <ModalWrap title="Add Education" onClose={() => setEducationModal(false)}>
          <div style={{ display: "grid", gap: 16 }}>
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: N.textMid, marginBottom: 4 }}>Degree *</label>
              <input placeholder="e.g. B.Tech" style={{ width: "100%", padding: "8px 10px", border: "1px solid #ccc", borderRadius: 3, fontSize: 13 }} />
            </div>
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: N.textMid, marginBottom: 4 }}>Institution *</label>
              <input placeholder="University name" style={{ width: "100%", padding: "8px 10px", border: "1px solid #ccc", borderRadius: 3, fontSize: 13 }} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
              <div>
                <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: N.textMid, marginBottom: 4 }}>Start Year</label>
                <input placeholder="2015" style={{ width: "100%", padding: "8px 10px", border: "1px solid #ccc", borderRadius: 3, fontSize: 13 }} />
              </div>
              <div>
                <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: N.textMid, marginBottom: 4 }}>End Year</label>
                <input placeholder="2019" style={{ width: "100%", padding: "8px 10px", border: "1px solid #ccc", borderRadius: 3, fontSize: 13 }} />
              </div>
              <div>
                <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: N.textMid, marginBottom: 4 }}>Grade</label>
                <input placeholder="8.5 CGPA" style={{ width: "100%", padding: "8px 10px", border: "1px solid #ccc", borderRadius: 3, fontSize: 13 }} />
              </div>
            </div>
            <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
              <Button variant="secondary" onClick={() => setEducationModal(false)}>Cancel</Button>
              <Button variant="primary" onClick={() => { showToastMsg("Education added!"); setEducationModal(false); }}>Save</Button>
            </div>
          </div>
        </ModalWrap>
      )}

      {/* Certification Modal */}
      {certificationModal && (
        <ModalWrap title="Add Certification" onClose={() => setCertificationModal(false)}>
          <div style={{ display: "grid", gap: 16 }}>
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: N.textMid, marginBottom: 4 }}>Certification Name *</label>
              <input placeholder="e.g. AWS Solutions Architect" style={{ width: "100%", padding: "8px 10px", border: "1px solid #ccc", borderRadius: 3, fontSize: 13 }} />
            </div>
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: N.textMid, marginBottom: 4 }}>Issuing Organization *</label>
              <input placeholder="e.g. Amazon Web Services" style={{ width: "100%", padding: "8px 10px", border: "1px solid #ccc", borderRadius: 3, fontSize: 13 }} />
            </div>
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: N.textMid, marginBottom: 4 }}>Year</label>
              <input placeholder="2024" style={{ width: "100%", padding: "8px 10px", border: "1px solid #ccc", borderRadius: 3, fontSize: 13 }} />
            </div>
            <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
              <Button variant="secondary" onClick={() => setCertificationModal(false)}>Cancel</Button>
              <Button variant="primary" onClick={() => { showToastMsg("Certification added!"); setCertificationModal(false); }}>Save</Button>
            </div>
          </div>
        </ModalWrap>
      )}
    </div>
  );
}
