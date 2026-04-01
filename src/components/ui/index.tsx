import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown, ChevronUp, Search, X, Check, AlertCircle } from 'lucide-react';

// ── Modal ──────────────────────────────────────────────────────────────────────
export function Modal({ open, onClose, title, children, size = 'md', footer }: {
  open: boolean; onClose: () => void; title?: string; children: React.ReactNode;
  size?: 'sm'|'md'|'lg'|'xl'|'full'; footer?: React.ReactNode;
}) {
  if (!open) return null;
  const widths = { sm:'max-w-sm', md:'max-w-lg', lg:'max-w-2xl', xl:'max-w-4xl', full:'max-w-6xl' };
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm" onClick={onClose}>
      <div className={`bg-white rounded-2xl shadow-2xl w-full ${widths[size]} max-h-[90vh] flex flex-col animate-in`} onClick={e => e.stopPropagation()}>
        {title && (
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 flex-shrink-0">
            <h2 className="font-display font-bold text-lg text-gray-900">{title}</h2>
            <button onClick={onClose} className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-gray-600 transition-colors text-xl leading-none">×</button>
          </div>
        )}
        <div className="overflow-y-auto flex-1 p-6">{children}</div>
        {footer && <div className="border-t border-gray-100 px-6 py-4 flex-shrink-0">{footer}</div>}
      </div>
    </div>
  );
}

// ── Confirm Dialog ─────────────────────────────────────────────────────────────
export function ConfirmDialog({ open, onClose, onConfirm, title, message, confirmLabel = 'Confirm', danger = false }: {
  open: boolean; onClose: () => void; onConfirm: () => void; title: string; message: string; confirmLabel?: string; danger?: boolean;
}) {
  return (
    <Modal open={open} onClose={onClose} size="sm">
      <div className="text-center">
        <div className={`w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4 ${danger ? 'bg-red-100' : 'bg-brand-100'}`}>
          <AlertCircle size={28} className={danger ? 'text-red-600' : 'text-brand-600'} />
        </div>
        <h3 className="font-display font-bold text-lg text-gray-900 mb-2">{title}</h3>
        <p className="text-sm text-gray-500 mb-6">{message}</p>
        <div className="flex gap-3">
          <button onClick={onClose} className="flex-1 btn-secondary">Cancel</button>
          <button onClick={() => { onConfirm(); onClose(); }} className={`flex-1 btn ${danger ? 'btn-danger' : 'btn-primary'}`}>{confirmLabel}</button>
        </div>
      </div>
    </Modal>
  );
}

// ── Search Input ───────────────────────────────────────────────────────────────
export function SearchInput({ value, onChange, placeholder = 'Search...', className = '', debounceMs = 0 }: {
  value: string; onChange: (v: string) => void; placeholder?: string; className?: string; debounceMs?: number;
}) {
  const [localValue, setLocalValue] = useState(value);
  
  useEffect(() => { setLocalValue(value); }, [value]);
  
  const debounceRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  
  const handleChange = (v: string) => {
    setLocalValue(v);
    if (debounceMs > 0) {
      if (debounceRef.current) clearTimeout(debounceRef.current);
      debounceRef.current = setTimeout(() => onChange(v), debounceMs);
    } else {
      onChange(v);
    }
  };
  
  useEffect(() => () => { if (debounceRef.current) clearTimeout(debounceRef.current); }, []);
  
  return (
    <div className={`relative ${className}`}>
      <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
      <input value={localValue} onChange={e => handleChange(e.target.value)} placeholder={placeholder}
        className="form-input pl-9 pr-9" />
      {localValue && <button onClick={() => { setLocalValue(''); onChange(''); }} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"><X size={14}/></button>}
    </div>
  );
}

// ── Select ─────────────────────────────────────────────────────────────────────
export function Select({ label, value, onChange, options, placeholder, className = '' }: {
  label?: string; value: string; onChange: (v: string) => void;
  options: { value: string; label: string }[]; placeholder?: string; className?: string;
}) {
  return (
    <div className={className}>
      {label && <label className="form-label">{label}</label>}
      <select value={value} onChange={e => onChange(e.target.value)} className="form-select">
        {placeholder && <option value="">{placeholder}</option>}
        {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  );
}

// ── Score Ring ─────────────────────────────────────────────────────────────────
export function ScoreRing({ score, size = 60, label, color }: { score: number; size?: number; label?: string; color?: string }) {
  const r = (size - 8) / 2;
  const circumference = 2 * Math.PI * r;
  const offset = circumference - (score / 100) * circumference;
  const col = color || (score >= 80 ? '#10b981' : score >= 60 ? '#f59e0b' : '#ef4444');
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#e5e7eb" strokeWidth="6"/>
          <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={col} strokeWidth="6"
            strokeDasharray={circumference} strokeDashoffset={offset} strokeLinecap="round" style={{transition:'stroke-dashoffset 0.5s ease'}}/>
        </svg>
        <span className="absolute inset-0 flex items-center justify-center font-display font-bold text-gray-900" style={{fontSize: size * 0.22}}>{score}</span>
      </div>
      {label && <span className="text-xs text-gray-500 font-medium">{label}</span>}
    </div>
  );
}

// ── Progress Bar ───────────────────────────────────────────────────────────────
export function ProgressBar({ value, max = 100, color = 'bg-brand-500', showLabel = false, label }: {
  value: number; max?: number; color?: string; showLabel?: boolean; label?: string;
}) {
  const pct = Math.min(100, Math.round((value / max) * 100));
  return (
    <div>
      {(showLabel || label) && (
        <div className="flex justify-between text-xs mb-1">
          <span className="text-gray-500">{label}</span>
          <span className="font-bold text-gray-700">{pct}%</span>
        </div>
      )}
      <div className="progress">
        <div className={`progress-bar ${color}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

// ── Status Badge ───────────────────────────────────────────────────────────────
const STATUS_STYLES: Record<string, string> = {
  applied: 'badge-blue', screening: 'badge-purple', shortlisted: 'badge-brand',
  interview_scheduled: 'badge-yellow', interviewed: 'badge-orange', technical_round: 'badge-purple',
  offer_extended: 'badge-green', selected: 'badge-green', rejected: 'badge-red',
  withdrawn: 'badge-gray', on_hold: 'badge-yellow',
  active: 'badge-green', paused: 'badge-yellow', closed: 'badge-gray',
  draft: 'badge-gray', filled: 'badge-green',
  paid: 'badge-green', pending: 'badge-yellow', overdue: 'badge-red',
  partial: 'badge-orange', cancelled: 'badge-gray',
  sent: 'badge-blue', accepted: 'badge-green', rejected_q: 'badge-red', expired: 'badge-gray',
  full_time: 'badge-blue', part_time: 'badge-purple', contract: 'badge-orange',
  internship: 'badge-brand', remote: 'badge-green',
  urgent: 'badge-red', high: 'badge-orange', medium: 'badge-yellow', low: 'badge-gray',
  completed: 'badge-green', scheduled: 'badge-blue', rescheduled: 'badge-yellow',
};

const STATUS_LABELS: Record<string, string> = {
  applied: 'Applied', screening: 'Screening', shortlisted: 'Shortlisted',
  interview_scheduled: 'Interview Scheduled', interviewed: 'Interviewed', technical_round: 'Technical Round',
  offer_extended: 'Offer Extended', selected: '✓ Selected', rejected: '✗ Rejected',
  withdrawn: 'Withdrawn', on_hold: 'On Hold',
  active: 'Active', paused: 'Paused', closed: 'Closed', draft: 'Draft', filled: 'Filled',
  paid: 'Paid', pending: 'Pending', overdue: 'Overdue', partial: 'Partial', cancelled: 'Cancelled',
  sent: 'Sent', accepted: 'Accepted', expired: 'Expired',
  full_time: 'Full Time', part_time: 'Part Time', contract: 'Contract', internship: 'Internship', remote: 'Remote',
  urgent: '🔥 Urgent', high: 'High', medium: 'Medium', low: 'Low',
  completed: 'Completed', scheduled: 'Scheduled', rescheduled: 'Rescheduled',
};

export function StatusBadge({ status }: { status: string }) {
  return <span className={STATUS_STYLES[status] || 'badge-gray'}>{STATUS_LABELS[status] || status}</span>;
}

// ── Tabs ───────────────────────────────────────────────────────────────────────
export function Tabs({ tabs, activeTab, onChange }: {
  tabs: { id: string; label: string; icon?: React.ReactNode; count?: number }[];
  activeTab: string; onChange: (id: string) => void;
}) {
  return (
    <div className="flex border-b border-gray-200 overflow-x-auto">
      {tabs.map(tab => (
        <button key={tab.id} onClick={() => onChange(tab.id)}
          className={`flex items-center gap-2 px-5 py-3 text-sm font-semibold border-b-2 transition-all whitespace-nowrap flex-shrink-0 ${
            activeTab === tab.id ? 'border-brand-600 text-brand-700 bg-brand-50/50' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
          }`}>
          {tab.icon}{tab.label}
          {tab.count !== undefined && (
            <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${activeTab === tab.id ? 'bg-brand-100 text-brand-700' : 'bg-gray-100 text-gray-500'}`}>{tab.count}</span>
          )}
        </button>
      ))}
    </div>
  );
}

// ── Empty State ────────────────────────────────────────────────────────────────
export function EmptyState({ icon = '📭', title, description, action }: {
  icon?: string; title: string; description?: string; action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
      <div className="text-5xl mb-4">{icon}</div>
      <h3 className="font-display font-bold text-lg text-gray-900 mb-2">{title}</h3>
      {description && <p className="text-sm text-gray-500 mb-5 max-w-sm">{description}</p>}
      {action}
    </div>
  );
}

// ── Avatar ─────────────────────────────────────────────────────────────────────
export function Avatar({ name, size = 'md', color }: { name: string; size?: 'xs'|'sm'|'md'|'lg'|'xl'; color?: string }) {
  const sizes = { xs:'w-6 h-6 text-xs', sm:'w-8 h-8 text-sm', md:'w-10 h-10 text-sm', lg:'w-12 h-12 text-base', xl:'w-16 h-16 text-xl' };
  const colors = ['bg-brand-500','bg-emerald-500','bg-amber-500','bg-rose-500','bg-purple-500','bg-cyan-500','bg-indigo-500'];
  const bgColor = color || colors[name.charCodeAt(0) % colors.length];
  return (
    <div className={`${sizes[size]} ${bgColor} rounded-full flex items-center justify-center text-white font-bold flex-shrink-0`}>
      {name.charAt(0).toUpperCase()}
    </div>
  );
}

// ── Stat Card ──────────────────────────────────────────────────────────────────
export function StatCard({ title, value, subtitle, icon, trend, color = 'brand', onClick }: {
  title: string; value: string | number; subtitle?: string; icon?: string | React.ReactNode;
  trend?: { value: number; label: string }; color?: string; onClick?: () => void;
}) {
  const colorMap: Record<string, string> = {
    brand:'bg-brand-50 text-brand-600', green:'bg-emerald-50 text-emerald-600',
    yellow:'bg-amber-50 text-amber-600', red:'bg-red-50 text-red-600',
    purple:'bg-purple-50 text-purple-600', blue:'bg-blue-50 text-blue-600',
  };
  return (
    <div className={`stat-card ${onClick ? 'cursor-pointer hover:shadow-md hover:border-brand-200 transition-all' : ''}`} onClick={onClick}>
      <div>
        <p className="text-sm font-medium text-gray-500 mb-1">{title}</p>
        <p className="font-display font-bold text-3xl text-gray-900">{value}</p>
        {subtitle && <p className="text-xs text-gray-400 mt-1">{subtitle}</p>}
        {trend && (
          <div className={`flex items-center gap-1 mt-1.5 text-xs font-semibold ${trend.value >= 0 ? 'text-emerald-600' : 'text-red-500'}`}>
            {trend.value >= 0 ? '↑' : '↓'} {Math.abs(trend.value)}% {trend.label}
          </div>
        )}
      </div>
      {icon && (
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${colorMap[color] || colorMap.brand}`}>
          {typeof icon === 'string' ? <span className="text-xl">{icon}</span> : icon}
        </div>
      )}
    </div>
  );
}

// ── Dropdown ───────────────────────────────────────────────────────────────────
export function Dropdown({ trigger, items, align = 'right' }: {
  trigger: React.ReactNode;
  items: { label: string; icon?: React.ReactNode; onClick: () => void; danger?: boolean; divider?: boolean }[];
  align?: 'left' | 'right';
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <div onClick={() => setOpen(!open)}>{trigger}</div>
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className={`absolute top-full mt-1 ${align === 'right' ? 'right-0' : 'left-0'} bg-white border border-gray-200 rounded-xl shadow-xl z-50 min-w-[180px] py-1.5 animate-in`}>
            {items.map((item, i) => (
              item.divider ? <div key={i} className="border-t border-gray-100 my-1"/> : (
                <button key={i} onClick={() => { item.onClick(); setOpen(false); }}
                  className={`flex items-center gap-3 w-full px-4 py-2.5 text-sm transition-colors text-left ${item.danger ? 'text-red-600 hover:bg-red-50' : 'text-gray-700 hover:bg-gray-50'}`}>
                  {item.icon}{item.label}
                </button>
              )
            ))}
          </div>
        </>
      )}
    </div>
  );
}

// ── Collapsible ────────────────────────────────────────────────────────────────
export function Collapsible({ title, children, defaultOpen = false }: {
  title: React.ReactNode; children: React.ReactNode; defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden">
      <button onClick={() => setOpen(!open)} className="flex items-center justify-between w-full px-5 py-4 text-sm font-semibold text-gray-800 hover:bg-gray-50 transition-colors">
        {title}{open ? <ChevronUp size={16} className="text-gray-400"/> : <ChevronDown size={16} className="text-gray-400"/>}
      </button>
      {open && <div className="px-5 pb-4 border-t border-gray-100">{children}</div>}
    </div>
  );
}

// ── Stepper ────────────────────────────────────────────────────────────────────
export function Stepper({ steps, currentStep }: {
  steps: string[]; currentStep: number;
}) {
  return (
    <div className="flex items-center">
      {steps.map((step, i) => (
        <React.Fragment key={step}>
          <div className="flex items-center gap-2">
            <div className={`step-dot ${i < currentStep ? 'step-dot-done' : i === currentStep ? 'step-dot-active' : 'step-dot-idle'}`}>
              {i < currentStep ? <Check size={14}/> : i + 1}
            </div>
            <span className={`text-sm font-semibold hidden sm:block ${i <= currentStep ? 'text-gray-900' : 'text-gray-400'}`}>{step}</span>
          </div>
          {i < steps.length - 1 && <div className={`flex-1 h-0.5 mx-2 ${i < currentStep ? 'bg-emerald-400' : 'bg-gray-200'}`}/>}
        </React.Fragment>
      ))}
    </div>
  );
}

// ── Alert ──────────────────────────────────────────────────────────────────────
export function Alert({ type = 'info', title, message, onClose }: {
  type?: 'success'|'error'|'warning'|'info'; title?: string; message: string; onClose?: () => void;
}) {
  const styles = {
    success: 'bg-emerald-50 border-emerald-200 text-emerald-800',
    error: 'bg-red-50 border-red-200 text-red-800',
    warning: 'bg-amber-50 border-amber-200 text-amber-800',
    info: 'bg-blue-50 border-blue-200 text-blue-800',
  };
  const icons = { success:'✅', error:'❌', warning:'⚠️', info:'ℹ️' };
  return (
    <div className={`flex items-start gap-3 p-4 rounded-xl border text-sm ${styles[type]}`}>
      <span className="flex-shrink-0">{icons[type]}</span>
      <div className="flex-1"><p className="font-semibold">{title}</p><p className="mt-0.5">{message}</p></div>
      {onClose && <button onClick={onClose} className="flex-shrink-0 opacity-60 hover:opacity-100">×</button>}
    </div>
  );
}

// ── Loading Spinner ────────────────────────────────────────────────────────────
export function Spinner({ size = 'md' }: { size?: 'sm'|'md'|'lg' }) {
  const s = { sm:'w-4 h-4', md:'w-8 h-8', lg:'w-12 h-12' }[size];
  return <div className={`${s} border-2 border-gray-200 border-t-brand-600 rounded-full spin`}/>;
}

// ── Pagination ─────────────────────────────────────────────────────────────────
export function Pagination({ page, total, perPage, onChange }: {
  page: number; total: number; perPage: number; onChange: (p: number) => void;
}) {
  const totalPages = Math.ceil(total / perPage);
  if (totalPages <= 1) return null;
  const pages = Array.from({ length: Math.min(totalPages, 7) }, (_, i) => {
    if (totalPages <= 7) return i + 1;
    if (i === 0) return 1;
    if (i === 6) return totalPages;
    return page - 2 + i;
  }).filter(p => p >= 1 && p <= totalPages);
  return (
    <div className="flex items-center justify-between text-sm text-gray-500 pt-4">
      <span>Showing {Math.min((page-1)*perPage+1, total)}–{Math.min(page*perPage, total)} of {total}</span>
      <div className="flex gap-1">
        <button disabled={page === 1} onClick={() => onChange(page-1)} className="btn-ghost btn-sm disabled:opacity-40">← Prev</button>
        {pages.map(p => <button key={p} onClick={() => onChange(p)} className={`w-8 h-8 rounded-lg text-sm font-semibold ${p === page ? 'bg-brand-600 text-white' : 'hover:bg-gray-100 text-gray-600'}`}>{p}</button>)}
        <button disabled={page === totalPages} onClick={() => onChange(page+1)} className="btn-ghost btn-sm disabled:opacity-40">Next →</button>
      </div>
    </div>
  );
}

// ── Tag Input ──────────────────────────────────────────────────────────────────
export function TagInput({ tags, onChange, placeholder = 'Add tag...' }: {
  tags: string[]; onChange: (tags: string[]) => void; placeholder?: string;
}) {
  const [input, setInput] = useState('');
  const add = () => {
    const t = input.trim();
    if (t && !tags.includes(t)) onChange([...tags, t]);
    setInput('');
  };
  return (
    <div className="form-input min-h-[42px] flex flex-wrap gap-1.5 p-2 cursor-text" onClick={e => (e.currentTarget.querySelector('input') as HTMLInputElement)?.focus()}>
      {tags.map(t => (
        <span key={t} className="badge badge-brand flex items-center gap-1">
          {t}<button onClick={() => onChange(tags.filter(x => x !== t))} className="hover:text-red-500">×</button>
        </span>
      ))}
      <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), add())}
        placeholder={placeholder} className="flex-1 outline-none min-w-[100px] text-sm bg-transparent"/>
    </div>
  );
}

// ── File Upload ────────────────────────────────────────────────────────────────
export function FileUpload({ accept, multiple, onFiles, label, hint }: {
  accept?: string; multiple?: boolean; onFiles: (files: FileList) => void; label?: string; hint?: string;
}) {
  const [dragging, setDragging] = useState(false);
  return (
    <label className={`flex flex-col items-center justify-center border-2 border-dashed rounded-xl p-8 cursor-pointer transition-all ${dragging ? 'border-brand-400 bg-brand-50' : 'border-gray-300 hover:border-brand-400 hover:bg-gray-50'}`}
      onDragOver={e => { e.preventDefault(); setDragging(true); }}
      onDragLeave={() => setDragging(false)}
      onDrop={e => { e.preventDefault(); setDragging(false); if (e.dataTransfer.files) onFiles(e.dataTransfer.files); }}>
      <input type="file" className="sr-only" accept={accept} multiple={multiple} onChange={e => e.target.files && onFiles(e.target.files)} />
      <div className="text-4xl mb-3">📁</div>
      <p className="text-sm font-semibold text-gray-700">{label || 'Click to upload or drag & drop'}</p>
      {hint && <p className="text-xs text-gray-400 mt-1">{hint}</p>}
    </label>
  );
}
