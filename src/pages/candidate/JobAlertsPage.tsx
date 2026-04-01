import { useState, useEffect } from 'react';
import { Plus, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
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
    secondary: { background: "#f5f5f5", color: N.textDark, border: `1px solid ${N.cardBorder}` },
  };
  return <button style={{ ...base, ...variants[variant], ...style }} onClick={onClick}>{children}</button>;
}

function ModalWrap({ title, onClose, children, width = 480 }) {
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

interface Alert {
  id: string;
  keyword: string;
  location: string;
  frequency: string;
  active: boolean;
  matches: number;
}

export function JobAlertsPage() {
  const { showToast } = useApp();
  const { setPage } = useApp();
  const [toast, setToast] = useState<{msg: string; type: string} | null>(null);
  const [alerts, setAlerts] = useState<Alert[]>([
    { id: 'a1', keyword: 'React Developer', location: 'Bangalore', frequency: 'Daily', active: true, matches: 12 },
    { id: 'a2', keyword: 'Senior Engineer', location: 'Remote', frequency: 'Weekly', active: true, matches: 8 },
    { id: 'a3', keyword: 'Full Stack Developer', location: 'Hyderabad', frequency: 'Instant', active: false, matches: 5 },
  ]);
  const [addOpen, setAddOpen] = useState(false);
  const [form, setForm] = useState({ keyword: '', location: '', frequency: 'Daily' });

  const showToastMsg = (msg: string, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  };

  const goToPage = (page: Page) => setPage(page);

  const addAlert = () => {
    if (!form.keyword) return;
    setAlerts([...alerts, { id: `a${Date.now()}`, ...form, active: true, matches: 0 }]);
    setAddOpen(false);
    setForm({ keyword: '', location: '', frequency: 'Daily' });
    showToastMsg('Job alert created!');
  };

  const toggleAlert = (id: string) => {
    setAlerts(alerts.map(a => a.id === id ? { ...a, active: !a.active } : a));
    showToastMsg("Alert updated");
  };

  const deleteAlert = (id: string) => {
    setAlerts(alerts.filter(a => a.id !== id));
    showToastMsg("Alert deleted", "info");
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
    .nk-body { max-width: 800px; margin: 0 auto; padding: 20px 16px; }
    .nk-card { background: #fff; border: 1px solid ${N.cardBorder}; border-radius: 4px; }
    .nk-alert-row { padding: 16px 20px; border-bottom: 1px solid ${N.divider}; display: flex; align-items: center; gap: 14px; }
    .nk-alert-row:last-child { border-bottom: none; }
    .nk-alert-row.inactive { opacity: 0.6; }
    .nk-toggle { width: 40px; height: 22px; border-radius: 11px; background: ${N.blue}; position: relative; cursor: pointer; transition: background .2s; }
    .nk-toggle.off { background: #ccc; }
    .nk-toggle::after { content: ''; width: 18px; height: 18px; border-radius: 50%; background: #fff; position: absolute; top: 2px; left: 20px; transition: left .2s; box-shadow: 0 1px 3px rgba(0,0,0,.2); }
    .nk-toggle.off::after { left: 2px; }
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

  const activeCount = alerts.filter(a => a.active).length;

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
            <div key={t.id} className={`nk-st${t.id === "alerts" ? " active" : ""}`} onClick={() => {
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
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <div>
            <h2 style={{ fontSize: 20, fontWeight: 700, color: N.textDark }}>My Job Alerts ({alerts.length})</h2>
            <p style={{ fontSize: 13, color: N.textMid, marginTop: 4 }}>{activeCount} active alerts</p>
          </div>
          <Button variant="primary" onClick={() => setAddOpen(true)} style={{ display: "flex", alignItems: "center", gap: 6 }}><Plus size={14}/>New Alert</Button>
        </div>

        {/* Info Banner */}
        {activeCount > 0 && (
          <div style={{ background: "#e8f5e9", border: "1px solid #c8e6c9", borderRadius: 4, padding: "12px 16px", marginBottom: 16, display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 20 }}>💡</span>
            <span style={{ fontSize: 13, color: N.green }}>You have <strong>{activeCount} active job alert{activeCount > 1 ? "s" : ""}</strong>. We'll notify you via email when matching jobs are posted.</span>
          </div>
        )}

        {/* Alerts List */}
        <div className="nk-card">
          {alerts.length === 0 ? (
            <div style={{ padding: 40, textAlign: "center" }}>
              <div style={{ fontSize: 48, marginBottom: 12 }}>🔔</div>
              <h3 style={{ fontSize: 18, fontWeight: 700, color: N.textDark, marginBottom: 8 }}>No Job Alerts</h3>
              <p style={{ fontSize: 13, color: N.textMid, marginBottom: 16 }}>Create job alerts to get notified when matching jobs are posted</p>
              <Button variant="primary" onClick={() => setAddOpen(true)}>Create Alert</Button>
            </div>
          ) : (
            alerts.map(a => (
              <div key={a.id} className={`nk-alert-row${a.active ? "" : " inactive"}`}>
                <div style={{ width: 44, height: 44, background: "#fff3e0", border: "1px solid #ffe0b2", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>🔔</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: N.textDark, marginBottom: 2 }}>{a.keyword}</div>
                  <div style={{ fontSize: 12, color: N.textMid }}>
                    📍 {a.location || "All India"} &nbsp;|&nbsp; 🔔 {a.frequency}
                  </div>
                  <div style={{ fontSize: 12, color: N.blue, fontWeight: 600, marginTop: 4 }}>
                    {a.matches} matching jobs now
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div className={`nk-toggle${a.active ? "" : " off"}`} onClick={() => toggleAlert(a.id)} />
                  <button onClick={() => deleteAlert(a.id)} style={{ background: "none", border: "none", cursor: "pointer", color: N.red, padding: 8 }}>
                    <X size={18} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <div style={{ background: "#1a1a2e", color: "#aaa", padding: "14px 16px", marginTop: 24, fontSize: 12, textAlign: "center" }}>
        © 2026 Info Edge (India) Ltd. | About Naukri | Help Centre | Privacy Policy | Terms & Conditions
      </div>

      {/* Add Modal */}
      {addOpen && (
        <ModalWrap title="Create Job Alert" onClose={() => setAddOpen(false)}>
          <div style={{ display: "grid", gap: 16 }}>
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: N.textMid, marginBottom: 5, textTransform: "uppercase", letterSpacing: "0.04em" }}>Keywords / Job Title *</label>
              <input value={form.keyword} onChange={e => setForm(p => ({ ...p, keyword: e.target.value }))} placeholder="e.g. React Developer, Frontend Engineer" style={{ width: "100%", padding: "8px 10px", border: "1px solid #ccc", borderRadius: 3, fontSize: 13 }} />
            </div>
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: N.textMid, marginBottom: 5, textTransform: "uppercase", letterSpacing: "0.04em" }}>Location</label>
              <select value={form.location} onChange={e => setForm(p => ({ ...p, location: e.target.value }))} style={{ width: "100%", padding: "8px 10px", border: "1px solid #ccc", borderRadius: 3, fontSize: 13, background: "#fff" }}>
                <option value="">Any Location</option>
                {LOCATIONS_LIST.map(l => <option key={l}>{l}</option>)}
              </select>
            </div>
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: N.textMid, marginBottom: 5, textTransform: "uppercase", letterSpacing: "0.04em" }}>Frequency</label>
              <select value={form.frequency} onChange={e => setForm(p => ({ ...p, frequency: e.target.value }))} style={{ width: "100%", padding: "8px 10px", border: "1px solid #ccc", borderRadius: 3, fontSize: 13, background: "#fff" }}>
                <option>Instant</option>
                <option>Daily</option>
                <option>Weekly</option>
              </select>
            </div>
            <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", marginTop: 8 }}>
              <Button variant="secondary" onClick={() => setAddOpen(false)}>Cancel</Button>
              <Button variant="primary" onClick={addAlert}>Create Alert</Button>
            </div>
          </div>
        </ModalWrap>
      )}
    </div>
  );
}
