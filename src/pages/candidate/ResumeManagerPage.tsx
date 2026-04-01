import { useState, useEffect, useRef } from 'react';
import { Download, Upload, Eye, Edit2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { CANDIDATES, LOCATIONS_LIST } from '../../data/mockData';
import type { Page } from '../../types';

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

function Button({ variant = "primary", onClick, children, style = {} }) {
  const base = { border: "none", borderRadius: 2, fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "'Open Sans',sans-serif", padding: "7px 18px", transition: "background 0.15s", ...style };
  const variants: Record<string, React.CSSProperties> = {
    primary: { background: N.orange, color: "#fff" },
    outline: { background: "#fff", color: N.orange, border: `1px solid ${N.orange}` },
    blue: { background: N.blue, color: "#fff" },
    secondary: { background: "#f5f5f5", color: N.textDark, border: `1px solid ${N.cardBorder}` },
  };
  return <button style={{ ...base, ...variants[variant], ...style }} onClick={onClick}>{children}</button>;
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
  { id: 5, name: 'Minimal', color: 'from-teal-500 to-green-600', icon: '📃' },
  { id: 6, name: 'Executive', color: 'from-amber-500 to-red-600', icon: '👔' },
];

export function ResumeManagerPage() {
  const { currentUser, showToast } = useApp();
  const { setPage } = useApp();
  const candidate = CANDIDATES.find(c => c.userId === currentUser?.id) || CANDIDATES[0];

  const [toast, setToast] = useState<{msg: string; type: string} | null>(null);
  const [selectedTemplate, setSelectedTemplate] = useState(0);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [uploadedResume, setUploadedResume] = useState({
    name: candidate.resumeName || "Aditya_Sharma_Resume.pdf",
    size: "2.4 MB",
    uploadedAt: "2024-03-15",
    type: "pdf"
  });

  const showToastMsg = (msg: string, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  };

  const goToPage = (page: Page) => setPage(page);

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
            type: 'pdf'
          });
          showToastMsg("Resume uploaded successfully!", "success");
          return 100;
        }
        return prev + 10;
      });
    }, 150);
  };

  const handleDragOver = (e: React.DragEvent) => { e.preventDefault(); setIsDragging(true); };
  const handleDragLeave = () => setIsDragging(false);
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) simulateUpload(files[0].name);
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
    .nk-resume-preview { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 8px; padding: 24px; color: #fff; }
    .nk-template-card { border-radius: 8px; overflow: hidden; border: 2px solid ${N.cardBorder}; cursor: pointer; transition: all .15s; }
    .nk-template-card:hover { border-color: ${N.blue}; transform: translateY(-2px); }
    .nk-template-card.selected { border-color: ${N.blue}; box-shadow: 0 4px 12px rgba(37, 99, 235, 0.2); }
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
        <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 20, alignItems: "start" }}>
          {/* Main Content */}
          <div>
            {/* Current Resume */}
            <div className="nk-card" style={{ marginBottom: 20 }}>
              <div style={{ padding: 20 }}>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: N.textDark, marginBottom: 16 }}>Current Resume</h3>
                <div style={{ background: "#f0f7ff", border: "1px solid #c7ddf5", borderRadius: 4, padding: 20 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 16 }}>
                    <div style={{ width: 64, height: 80, background: "#fee2e2", border: "1px solid #fecaca", borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32 }}>📄</div>
                    <div style={{ flex: 1 }}>
                      <h4 style={{ fontSize: 15, fontWeight: 700, color: N.textDark }}>{uploadedResume.name}</h4>
                      <div style={{ display: "flex", gap: 16, marginTop: 4, fontSize: 12, color: N.textMid }}>
                        <span>📎 {uploadedResume.size}</span>
                        <span>PDF</span>
                        <span>Updated: {new Date(uploadedResume.uploadedAt).toLocaleDateString("en-IN")}</span>
                      </div>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 8 }}>
                    <Button variant="primary" onClick={() => showToastMsg("Preview opening...", "info")} style={{ display: "flex", alignItems: "center", gap: 6 }}><Eye size={14}/>Preview</Button>
                    <Button variant="secondary" onClick={() => showToastMsg("Download started...", "info")} style={{ display: "flex", alignItems: "center", gap: 6 }}><Download size={14}/>Download</Button>
                    <Button variant="outline" onClick={() => fileInputRef.current?.click()} style={{ display: "flex", alignItems: "center", gap: 6 }}><Upload size={14}/>Update</Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Upload New */}
            <div className="nk-card" style={{ marginBottom: 20 }}>
              <div style={{ padding: 20 }}>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: N.textDark, marginBottom: 16 }}>Upload New Resume</h3>
                <div
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  style={{
                    border: `2px dashed ${isDragging ? N.blue : N.cardBorder}`,
                    borderRadius: 4,
                    padding: 30,
                    textAlign: "center",
                    cursor: "pointer",
                    background: isDragging ? "#eff6ff" : "#fafafa",
                    transition: "all .15s"
                  }}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <div style={{ fontSize: 36, marginBottom: 8 }}>📤</div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: N.textDark, marginBottom: 4 }}>Drop your resume here or click to upload</div>
                  <div style={{ fontSize: 12, color: N.textMid }}>Supports PDF, DOC, DOCX (Max 5MB)</div>
                  <input type="file" ref={fileInputRef} onChange={handleFileSelect} accept=".pdf,.doc,.docx" style={{ display: "none" }} />
                </div>

                {uploadProgress > 0 && uploadProgress < 100 && (
                  <div style={{ marginTop: 16 }}>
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
            </div>

            {/* Resume Builder */}
            <div className="nk-card">
              <div style={{ padding: 20 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                  <h3 style={{ fontSize: 16, fontWeight: 700, color: N.textDark }}>Resume Builder</h3>
                  <Button variant="primary" onClick={() => showToastMsg("Resume builder coming soon!", "info")} style={{ display: "flex", alignItems: "center", gap: 6 }}><Edit2 size={14}/>Create New</Button>
                </div>
                <p style={{ fontSize: 13, color: N.textMid, marginBottom: 16 }}>Choose a template to create a professional resume</p>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
                  {TEMPLATES.map((t, i) => (
                    <div key={t.id} className={`nk-template-card${selectedTemplate === i ? " selected" : ""}`} onClick={() => setSelectedTemplate(i)}>
                      <div className={`bg-gradient-to-br ${t.color}`} style={{ height: 80, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32 }}>{t.icon}</div>
                      <div style={{ padding: "8px 12px", textAlign: "center", background: "#fff" }}>
                        <span style={{ fontSize: 12, fontWeight: 600, color: N.textDark }}>{t.name}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Preview Sidebar */}
          <div style={{ position: "sticky", top: 80 }}>
            <div className="nk-card">
              <div style={{ padding: 16 }}>
                <h4 style={{ fontSize: 14, fontWeight: 700, color: N.textDark, marginBottom: 12 }}>Resume Preview</h4>
                <div className="nk-resume-preview" style={{ marginBottom: 16 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                    <div style={{ width: 48, height: 48, background: "rgba(255,255,255,0.2)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, fontWeight: 700 }}>AK</div>
                    <div>
                      <div style={{ fontSize: 16, fontWeight: 700 }}>{candidate.name}</div>
                      <div style={{ fontSize: 11, opacity: 0.9 }}>{candidate.headline}</div>
                    </div>
                  </div>
                  <div style={{ fontSize: 10, opacity: 0.8, marginBottom: 8 }}>
                    📍 {candidate.location} | 📧 {candidate.email}
                  </div>
                  <div style={{ fontSize: 10, fontWeight: 600, marginBottom: 4 }}>SUMMARY</div>
                  <div style={{ fontSize: 9, opacity: 0.9, marginBottom: 8, lineHeight: 1.5 }}>{candidate.summary?.substring(0, 100)}...</div>
                  <div style={{ fontSize: 10, fontWeight: 600, marginBottom: 4 }}>EXPERIENCE</div>
                  <div style={{ fontSize: 9, opacity: 0.9, marginBottom: 2 }}>{candidate.workHistory[0]?.title}</div>
                  <div style={{ fontSize: 9, opacity: 0.8 }}>{candidate.workHistory[0]?.company}</div>
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <Button variant="primary" onClick={() => showToastMsg("PDF download started...", "success")} style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}><Download size={14}/>Download PDF</Button>
                </div>
                <Button variant="secondary" onClick={() => showToastMsg("Draft saved!")} style={{ width: "100%", marginTop: 8 }}>Save Draft</Button>
              </div>
            </div>

            {/* ATS Tips */}
            <div className="nk-card" style={{ marginTop: 16 }}>
              <div style={{ padding: 16, background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: 4 }}>
                <h4 style={{ fontSize: 13, fontWeight: 700, color: N.green, marginBottom: 8 }}>💡 ATS Optimization Tips</h4>
                <ul style={{ fontSize: 12, color: N.textMid, paddingLeft: 16, lineHeight: 1.8 }}>
                  <li>Use standard section headings</li>
                  <li>Include keywords from job descriptions</li>
                  <li>Avoid tables and graphics</li>
                  <li>Use clean fonts (Arial, Calibri)</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ background: "#1a1a2e", color: "#aaa", padding: "14px 16px", marginTop: 24, fontSize: 12, textAlign: "center" }}>
        © 2026 Info Edge (India) Ltd. | About Naukri | Help Centre | Privacy Policy | Terms & Conditions
      </div>
    </div>
  );
}
