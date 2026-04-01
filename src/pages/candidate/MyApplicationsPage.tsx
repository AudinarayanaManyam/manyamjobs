import { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { CANDIDATES } from '../../data/mockData';
import { LOCATIONS_LIST } from '../../data/mockData';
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

function CompanyLogo({ letters, color, size = 44 }) {
  return <div style={{ width: size, height: size, borderRadius: 4, background: color, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: size * 0.28, fontWeight: 700, fontFamily: "'Lato',sans-serif", flexShrink: 0, border: `1px solid ${N.cardBorder}` }}>{letters}</div>;
}

const STAGES = ["Applied", "Screening", "Interview", "HR Round", "Offer"];

const STATUS_COLORS: Record<string, string> = {
  applied: N.blue,
  under_review: "#f6a609",
  screening: "#f6a609",
  shortlisted: N.green,
  interview_scheduled: "#9b59b6",
  interviewed: "#9b59b6",
  offer_extended: "#e65100",
  rejected: N.red,
  withdrawn: N.red,
  selected: N.green,
};

const STATUS_LABELS: Record<string, string> = {
  applied: "Applied",
  under_review: "Under Review",
  screening: "Screening",
  shortlisted: "Shortlisted",
  interview_scheduled: "Interview Scheduled",
  interviewed: "Interviewed",
  offer_extended: "Offer Received",
  rejected: "Not Suitable",
  withdrawn: "Withdrawn",
  selected: "Selected",
};

export function MyApplicationsPage() {
  const { applications, setPage, currentUser } = useApp();
  const candidate = CANDIDATES.find(c => c.userId === currentUser?.id) || CANDIDATES[0];
  const myApps = applications.filter(a => a.candidateId === candidate.id);

  const [activeTab, setActiveTab] = useState("all");
  const [toast, setToast] = useState<{msg: string; type: string} | null>(null);
  const [detailModal, setDetailModal] = useState<any>(null);

  const showToastMsg = (msg: string, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  };

  const filtered = activeTab === "all" ? myApps : myApps.filter(a => {
    if (activeTab === "active") return !["rejected", "withdrawn", "selected"].includes(a.status);
    if (activeTab === "interviews") return ["interview_scheduled", "interviewed"].includes(a.status);
    if (activeTab === "offers") return a.status === "offer_extended" || a.status === "selected";
    if (activeTab === "rejected") return a.status === "rejected" || a.status === "withdrawn";
    return true;
  });

  const stats = {
    total: myApps.length,
    active: myApps.filter(a => !["rejected", "withdrawn", "selected"].includes(a.status)).length,
    shortlisted: myApps.filter(a => ["shortlisted", "offer_extended", "selected"].includes(a.status)).length,
    interviews: myApps.filter(a => ["interview_scheduled", "interviewed"].includes(a.status)).length,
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
    .nk-stat-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-bottom: 20px; }
    .nk-stat-card { background: #fff; border: 1px solid ${N.cardBorder}; border-radius: 4px; padding: 16px; border-top: 3px solid ${N.blue}; }
    .nk-stat-num { font-size: 24px; font-weight: 700; color: ${N.blue}; font-family: 'Lato', sans-serif; }
    .nk-stat-label { font-size: 12px; color: ${N.textMid}; margin-top: 4px; }
    .nk-app-row { padding: 14px 20px; border-bottom: 1px solid ${N.divider}; display: flex; gap: 14px; align-items: flex-start; cursor: pointer; transition: background .12s; }
    .nk-app-row:hover { background: #f9f9f9; }
    .nk-app-row:last-child { border-bottom: none; }
    .nk-tab-bar { display: flex; gap: 0; border-bottom: 1px solid ${N.divider}; background: #fff; }
    .nk-tab { padding: 12px 20px; font-size: 13px; font-weight: 600; color: ${N.textMid}; cursor: pointer; border-bottom: 2px solid transparent; white-space: nowrap; }
    .nk-tab:hover { color: ${N.blue}; }
    .nk-tab.active { color: ${N.blue}; border-bottom-color: ${N.blue}; }
    .nk-tab-count { display: inline-flex; align-items: center; justify-content: center; min-width: 20px; height: 20px; background: ${N.pageBg}; border-radius: 10px; font-size: 11px; font-weight: 700; margin-left: 6px; padding: 0 6px; }
    .nk-tab.active .nk-tab-count { background: ${N.blue}; color: #fff; }
    @media(max-width: 960px) { .nk-stat-grid { grid-template-columns: repeat(2, 1fr); } }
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
            <div key={t.id} className={`nk-st${t.id === "applied" ? " active" : ""}`} onClick={() => { 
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
        <div className="nk-stat-grid">
          <div className="nk-stat-card" style={{ borderTopColor: N.blue }}>
            <div className="nk-stat-num">{stats.total}</div>
            <div className="nk-stat-label">Total Applied</div>
          </div>
          <div className="nk-stat-card" style={{ borderTopColor: "#f6a609" }}>
            <div className="nk-stat-num" style={{ color: "#f6a609" }}>{stats.active}</div>
            <div className="nk-stat-label">Under Review</div>
          </div>
          <div className="nk-stat-card" style={{ borderTopColor: N.green }}>
            <div className="nk-stat-num" style={{ color: N.green }}>{stats.shortlisted}</div>
            <div className="nk-stat-label">Shortlisted / Offers</div>
          </div>
          <div className="nk-stat-card" style={{ borderTopColor: "#9b59b6" }}>
            <div className="nk-stat-num" style={{ color: "#9b59b6" }}>{stats.interviews}</div>
            <div className="nk-stat-label">Interviews</div>
          </div>
        </div>

        <div className="nk-card">
          <div className="nk-tab-bar">
            {[
              { id: "all", label: "All", count: stats.total },
              { id: "active", label: "Active", count: stats.active },
              { id: "interviews", label: "Interviews", count: stats.interviews },
              { id: "offers", label: "Offers", count: myApps.filter(a => ["offer_extended", "selected"].includes(a.status)).length },
              { id: "rejected", label: "Not Suitable", count: myApps.filter(a => ["rejected", "withdrawn"].includes(a.status)).length },
            ].map(tab => (
              <div key={tab.id} className={`nk-tab${activeTab === tab.id ? " active" : ""}`} onClick={() => setActiveTab(tab.id)}>
                {tab.label}<span className="nk-tab-count">{tab.count}</span>
              </div>
            ))}
          </div>

          {filtered.length === 0 ? (
            <div style={{ padding: 40, textAlign: "center" }}>
              <div style={{ fontSize: 48, marginBottom: 12 }}>📋</div>
              <h3 style={{ fontSize: 18, fontWeight: 700, color: N.textDark, marginBottom: 8 }}>No applications</h3>
              <p style={{ color: N.textMid, fontSize: 13, marginBottom: 16 }}>{activeTab === "all" ? "Start applying to jobs that match your skills" : "No applications in this category"}</p>
              <Button variant="primary" onClick={() => goToPage("candidate-jobs")}>Browse Jobs</Button>
            </div>
          ) : (
            filtered.map(app => (
              <div key={app.id} className="nk-app-row" onClick={() => setDetailModal(app)}>
                <CompanyLogo letters={app.companyName.substring(0, 2).toUpperCase()} color={STATUS_COLORS[app.status] || N.blue} size={44} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 8, flexWrap: "wrap" }}>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 600, color: N.textLink, marginBottom: 2, cursor: "pointer" }}>{app.jobTitle}</div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: N.textDark }}>{app.companyName}</div>
                    </div>
                    <span style={{ display: "inline-block", padding: "3px 10px", borderRadius: 2, fontSize: 11, fontWeight: 700, background: (STATUS_COLORS[app.status] || N.blue) + "18", color: STATUS_COLORS[app.status] || N.blue, border: `1px solid ${(STATUS_COLORS[app.status] || N.blue)}40` }}>
                      {STATUS_LABELS[app.status] || app.status}
                    </span>
                  </div>
                  <div style={{ fontSize: 12, color: N.textMid, marginTop: 4 }}>
                    Applied on {new Date(app.appliedAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}
                  </div>
                  {app.status === "offer_extended" && app.offerAmount && (
                    <div style={{ marginTop: 8, background: "#e6f5ef", border: "1px solid #b2dfcf", borderRadius: 3, padding: "8px 12px" }}>
                      <span style={{ fontSize: 13, fontWeight: 700, color: N.green }}>🎉 Offer: ₹{app.offerAmount} LPA</span>
                      <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                        <Button variant="primary" onClick={() => showToastMsg("Offer accepted!")} style={{ padding: "4px 12px", fontSize: 12 }}>Accept Offer</Button>
                        <Button variant="secondary" onClick={() => showToastMsg("Negotiation pending...")} style={{ padding: "4px 12px", fontSize: 12 }}>Negotiate</Button>
                      </div>
                    </div>
                  )}
                  {app.status === "interview_scheduled" && app.interviews && app.interviews.length > 0 && (
                    <div style={{ marginTop: 8, background: "#f3e8ff", border: "1px solid #d8b4fe", borderRadius: 3, padding: "8px 12px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      <div>
                        <span style={{ fontSize: 12, fontWeight: 700, color: "#7c3aed" }}>📅 Interview Scheduled</span>
                        <div style={{ fontSize: 11, color: "#6b21a8", marginTop: 2 }}>{new Date(app.interviews[0].scheduledAt).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}</div>
                      </div>
                      <Button variant="blue" onClick={() => showToastMsg("Opening meeting link...")} style={{ padding: "4px 12px", fontSize: 12 }}>Join</Button>
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <div style={{ background: "#1a1a2e", color: "#aaa", padding: "14px 16px", marginTop: 24, fontSize: 12, textAlign: "center" }}>
        © 2026 Info Edge (India) Ltd. | About Naukri | Help Centre | Privacy Policy | Terms & Conditions
      </div>

      {detailModal && (
        <ModalWrap title="Application Details" onClose={() => setDetailModal(null)} width={560}>
          <div style={{ display: "flex", gap: 14, marginBottom: 20 }}>
            <CompanyLogo letters={detailModal.companyName.substring(0, 2).toUpperCase()} color={STATUS_COLORS[detailModal.status] || N.blue} size={52} />
            <div>
              <div style={{ fontSize: 16, fontWeight: 700, color: N.textDark }}>{detailModal.jobTitle}</div>
              <div style={{ fontSize: 14, color: N.textMid, marginTop: 2 }}>{detailModal.companyName}</div>
              <div style={{ fontSize: 12, color: N.textMid, marginTop: 4 }}>Applied on {new Date(detailModal.appliedAt).toLocaleDateString("en-IN", { day: "2-digit", month: "long", year: "numeric" })}</div>
            </div>
          </div>

          <div style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: N.textDark, marginBottom: 12 }}>Application Stage</div>
            <div style={{ display: "flex", alignItems: "center", gap: 0 }}>
              {STAGES.map((s, i) => {
                const stageIndex = ["applied", "screening", "interview_scheduled", "offer_extended"].indexOf(detailModal.status);
                const currentIndex = stageIndex >= 0 ? stageIndex : 0;
                return (
                  <div key={i} style={{ display: "flex", alignItems: "center", flex: i < STAGES.length - 1 ? 1 : undefined }}>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                      <div style={{
                        width: i === currentIndex ? 18 : 14,
                        height: i === currentIndex ? 18 : 14,
                        borderRadius: "50%",
                        background: i <= currentIndex ? N.blue : "#e0e0e0",
                        border: i === currentIndex ? "3px solid #b3d4f5" : "none",
                        transition: "all 0.2s"
                      }} />
                      <div style={{ fontSize: 10, color: i <= currentIndex ? N.blue : N.textMid, fontWeight: i === currentIndex ? 700 : 400, whiteSpace: "nowrap" }}>{s}</div>
                    </div>
                    {i < STAGES.length - 1 && (
                      <div style={{ flex: 1, height: 2, background: i < currentIndex ? N.blue : "#e0e0e0", margin: "0 3px", marginBottom: 18 }} />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div style={{ background: "#f9f9f9", border: "1px solid #e2e2e2", borderRadius: 3, padding: "12px 14px", marginBottom: 16 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: N.textMid, marginBottom: 4, textTransform: "uppercase", letterSpacing: "0.04em" }}>Notes</div>
            <div style={{ fontSize: 13, color: N.textDark }}>{detailModal.notes || "No notes available"}</div>
          </div>

          <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
            <Button variant="secondary" onClick={() => setDetailModal(null)}>Close</Button>
            {!["rejected", "withdrawn", "selected", "offer_extended"].includes(detailModal.status) && (
              <Button variant="primary" onClick={() => { showToastMsg("Application withdrawn", "info"); setDetailModal(null); }}>Withdraw</Button>
            )}
          </div>
        </ModalWrap>
      )}
    </div>
  );
}
