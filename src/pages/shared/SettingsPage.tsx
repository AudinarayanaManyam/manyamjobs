// import { useState } from 'react';
// import { useApp } from '../../context/AppContext';
// import { Avatar, Tabs, Alert } from '../../components/ui';
// import { User, Shield, Bell, Settings } from 'lucide-react';

// export function SettingsPage() {
//   const { currentUser, showToast } = useApp();
//   const [tab, setTab] = useState('profile');

//   return (
//     <div className="space-y-5 max-w-3xl mx-auto">
//       <div className="page-header">
//         <div><h1 className="page-title">Settings</h1><p className="page-subtitle">Manage your account and preferences</p></div>
//       </div>

//       <div className="card">
//         <Tabs tabs={[{id:'profile',label:'Profile',icon:<User size={14}/>},{id:'security',label:'Security',icon:<Shield size={14}/>},{id:'notifications',label:'Alerts',icon:<Bell size={14}/>},{id:'system',label:'System',icon:<Settings size={14}/>}]} activeTab={tab} onChange={setTab}/>
//         <div className="p-6 space-y-5">
//           {tab === 'profile' && (
//             <>
//               <div className="flex items-center gap-5">
//                 <Avatar name={currentUser?.name||'User'} size="xl"/>
//                 <div>
//                   <button className="btn-secondary btn-sm">Change Photo</button>
//                   <p className="text-xs text-gray-400 mt-1">JPG, PNG up to 2MB</p>
//                 </div>
//               </div>
//               <div className="grid grid-cols-2 gap-4">
//                 {[{l:'Full Name',v:currentUser?.name||''},{l:'Email',v:currentUser?.email||''},{l:'Phone',v:currentUser?.phone||''},{l:'Role',v:currentUser?.role||''}].map(f => (
//                   <div key={f.l}><label className="form-label">{f.l}</label><input defaultValue={f.v} className="form-input" disabled={f.l==='Role'}/></div>
//                 ))}
//               </div>
//               <button onClick={() => showToast('Profile saved!')} className="btn-primary">Save Changes</button>
//             </>
//           )}
//           {tab === 'security' && (
//             <div className="space-y-4">
//               <div><label className="form-label">Current Password</label><input type="password" className="form-input" placeholder="••••••••"/></div>
//               <div><label className="form-label">New Password</label><input type="password" className="form-input" placeholder="Min. 8 characters"/></div>
//               <div><label className="form-label">Confirm New Password</label><input type="password" className="form-input" placeholder="Repeat new password"/></div>
//               <Alert type="info" message="Use a strong password with uppercase, numbers, and special characters."/>
//               <button onClick={() => showToast('Password updated!')} className="btn-primary">Update Password</button>
//               <div className="pt-4 border-t border-gray-100">
//                 <h4 className="font-bold text-sm text-gray-800 mb-3">Two-Factor Authentication</h4>
//                 <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
//                   <div><p className="font-semibold text-sm text-gray-800">SMS Authentication</p><p className="text-xs text-gray-400">Receive OTP on your phone</p></div>
//                   <button onClick={() => showToast('2FA enabled!')} className="btn-secondary btn-sm">Enable</button>
//                 </div>
//               </div>
//             </div>
//           )}
//           {tab === 'notifications' && (
//             <div className="space-y-4">
//               {[{l:'New Applications',d:'When a candidate applies for your job postings',on:true},{l:'Interview Reminders',d:'24 hours before scheduled interviews',on:true},{l:'Offer Acceptances',d:'When a candidate accepts your offer',on:true},{l:'AI Insights',d:'Weekly AI-generated hiring recommendations',on:false},{l:'Billing Alerts',d:'Invoice due dates and payment reminders',on:true},{l:'System Updates',d:'Platform updates and maintenance windows',on:false}].map(n => (
//                 <div key={n.l} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
//                   <div><p className="font-semibold text-sm text-gray-800">{n.l}</p><p className="text-xs text-gray-400">{n.d}</p></div>
//                   <div className={`w-11 h-6 rounded-full transition-all cursor-pointer relative ${n.on?'bg-brand-500':'bg-gray-200'}`} onClick={() => showToast('Setting updated')}>
//                     <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-all shadow ${n.on?'left-6':'left-1'}`}/>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           )}
//           {tab === 'system' && (
//             <div className="space-y-4">
//               <div><label className="form-label">Language</label><select className="form-select"><option>English (India)</option><option>Hindi</option></select></div>
//               <div><label className="form-label">Timezone</label><select className="form-select"><option>IST (UTC+5:30)</option><option>UTC</option></select></div>
//               <div><label className="form-label">Date Format</label><select className="form-select"><option>DD/MM/YYYY</option><option>MM/DD/YYYY</option><option>YYYY-MM-DD</option></select></div>
//               <button onClick={() => showToast('System preferences saved!')} className="btn-primary">Save Preferences</button>
//               <div className="pt-4 border-t border-gray-100">
//                 <h4 className="font-bold text-sm text-red-600 mb-2">Danger Zone</h4>
//                 <button onClick={() => showToast('Account deactivation requires admin confirmation.','warning')} className="btn-danger btn-sm">Deactivate Account</button>
//               </div>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }
import { useState, useRef, useCallback } from 'react';
import { useApp } from '../../context/AppContext';
import { Avatar, Tabs, Alert } from '../../components/ui';
import { User, Shield, Bell, Settings, Upload, X, ZoomIn, ZoomOut, RotateCw, Check, Camera } from 'lucide-react';

// ── Photo Upload Modal ────────────────────────────────────────────────────────
function PhotoUploadModal({ onClose, onSave, currentName }: {
  onClose: () => void;
  onSave: (dataUrl: string) => void;
  currentName: string;
}) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [fileName, setFileName] = useState('');
  const [error, setError] = useState('');
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [saving, setSaving] = useState(false);

  const MAX_SIZE_MB = 2;

  const processFile = (file: File) => {
    setError('');
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setError('Only JPG, PNG, or WebP files are supported.');
      return;
    }
    if (file.size > MAX_SIZE_MB * 1024 * 1024) {
      setError(`File size must be under ${MAX_SIZE_MB}MB.`);
      return;
    }
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = (e) => {
      setPreview(e.target?.result as string);
      setZoom(1);
      setRotation(0);
    };
    reader.readAsDataURL(file);
  };

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) processFile(file);
  }, []);

  const handleDragOver = (e: React.DragEvent) => { e.preventDefault(); setIsDragging(true); };
  const handleDragLeave = () => setIsDragging(false);

  const renderCroppedCanvas = (): string => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext('2d')!;
    const size = 256;
    canvas.width = size;
    canvas.height = size;

    const img = new window.Image();
    img.src = preview!;

    ctx.clearRect(0, 0, size, size);
    ctx.save();
    ctx.translate(size / 2, size / 2);
    ctx.rotate((rotation * Math.PI) / 180);
    ctx.scale(zoom, zoom);

    const minSide = Math.min(img.width, img.height);
    const sx = (img.width - minSide) / 2;
    const sy = (img.height - minSide) / 2;

    ctx.drawImage(img, sx, sy, minSide, minSide, -size / 2, -size / 2, size, size);
    ctx.restore();

    return canvas.toDataURL('image/jpeg', 0.9);
  };

  const handleSave = () => {
    if (!preview) return;
    setSaving(true);
    // slight delay for UX feedback
    setTimeout(() => {
      try {
        const dataUrl = renderCroppedCanvas();
        onSave(dataUrl);
      } catch {
        setError('Failed to process image. Please try again.');
        setSaving(false);
      }
    }, 400);
  };

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={onClose}>
        {/* Modal */}
        <div
          className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in"
          onClick={e => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 bg-brand-50 rounded-lg flex items-center justify-center">
                <Camera size={15} className="text-brand-600" />
              </div>
              <h2 className="font-bold text-[15px] text-gray-900">Update Profile Photo</h2>
            </div>
            <button onClick={onClose} className="btn-icon"><X size={16} /></button>
          </div>

          <div className="p-6 space-y-5">
            {/* Drop zone or preview */}
            {!preview ? (
              <div
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onClick={() => fileInputRef.current?.click()}
                className={`
                  relative border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center gap-3
                  cursor-pointer transition-all duration-200 select-none
                  ${isDragging
                    ? 'border-brand-400 bg-brand-50 scale-[1.01]'
                    : 'border-gray-200 bg-gray-50 hover:border-brand-300 hover:bg-brand-50/40'
                  }
                `}
              >
                <div className={`w-14 h-14 rounded-full flex items-center justify-center transition-colors ${isDragging ? 'bg-brand-100' : 'bg-white border border-gray-200'}`}>
                  <Upload size={22} className={isDragging ? 'text-brand-500' : 'text-gray-400'} />
                </div>
                <div className="text-center">
                  <p className="font-semibold text-sm text-gray-700">
                    {isDragging ? 'Drop your photo here' : 'Click or drag to upload'}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">JPG, PNG, WebP · Max {MAX_SIZE_MB}MB</p>
                </div>
              </div>
            ) : (
              /* Preview + crop controls */
              <div className="space-y-4">
                {/* Image preview with circle crop indicator */}
                <div className="relative flex items-center justify-center bg-gray-100 rounded-xl overflow-hidden" style={{ height: 220 }}>
                  <img
                    src={preview}
                    alt="Preview"
                    style={{
                      maxHeight: 200,
                      maxWidth: '100%',
                      transform: `scale(${zoom}) rotate(${rotation}deg)`,
                      transition: 'transform 0.15s ease',
                      borderRadius: 8,
                      objectFit: 'cover',
                    }}
                  />
                  {/* Circle crop overlay */}
                  <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                    <div className="w-36 h-36 rounded-full border-2 border-white/80 shadow-[0_0_0_9999px_rgba(0,0,0,0.35)]" />
                  </div>
                </div>

                {/* Controls row */}
                <div className="flex items-center justify-between gap-3">
                  {/* Zoom */}
                  <div className="flex items-center gap-2 flex-1">
                    <button
                      onClick={() => setZoom(z => Math.max(0.5, +(z - 0.1).toFixed(1)))}
                      className="btn-icon" title="Zoom out"
                    >
                      <ZoomOut size={15} />
                    </button>
                    <input
                      type="range" min={0.5} max={3} step={0.05}
                      value={zoom}
                      onChange={e => setZoom(+e.target.value)}
                      className="flex-1 accent-brand-500 h-1.5 cursor-pointer"
                    />
                    <button
                      onClick={() => setZoom(z => Math.min(3, +(z + 0.1).toFixed(1)))}
                      className="btn-icon" title="Zoom in"
                    >
                      <ZoomIn size={15} />
                    </button>
                  </div>
                  {/* Rotate */}
                  <button
                    onClick={() => setRotation(r => (r + 90) % 360)}
                    className="btn-icon" title="Rotate 90°"
                  >
                    <RotateCw size={15} />
                  </button>
                  {/* Change image */}
                  <button
                    onClick={() => { setPreview(null); setFileName(''); fileInputRef.current?.click(); }}
                    className="btn-secondary btn-sm whitespace-nowrap"
                  >
                    Change
                  </button>
                </div>

                {fileName && (
                  <p className="text-xs text-gray-400 truncate text-center">{fileName}</p>
                )}
              </div>
            )}

            {/* Hidden canvas for final crop render */}
            <canvas ref={canvasRef} className="hidden" />

            {/* Error */}
            {error && (
              <div className="flex items-center gap-2 text-red-600 text-sm bg-red-50 rounded-lg px-3 py-2">
                <X size={14} className="flex-shrink-0" />
                {error}
              </div>
            )}

            {/* Hidden file input */}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="hidden"
              onChange={handleFile}
            />
          </div>

          {/* Footer */}
          <div className="px-6 pb-6 flex items-center justify-end gap-3">
            <button onClick={onClose} className="btn-secondary">Cancel</button>
            <button
              onClick={handleSave}
              disabled={!preview || saving}
              className="btn-primary flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed min-w-[110px] justify-center"
            >
              {saving ? (
                <>
                  <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                  </svg>
                  Saving…
                </>
              ) : (
                <><Check size={15} />Save Photo</>
              )}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

// ── Settings Page ─────────────────────────────────────────────────────────────
export function SettingsPage() {
  const { currentUser, showToast } = useApp();
  const [tab, setTab] = useState('profile');
  const [photoModalOpen, setPhotoModalOpen] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);

  const handlePhotoSave = (dataUrl: string) => {
    setAvatarUrl(dataUrl);
    setPhotoModalOpen(false);
    showToast('Profile photo updated!');
  };

  return (
    <div className="space-y-5 max-w-3xl mx-auto">
      <div className="page-header">
        <div>
          <h1 className="page-title">Settings</h1>
          <p className="page-subtitle">Manage your account and preferences</p>
        </div>
      </div>

      <div className="card">
        <Tabs
          tabs={[
            { id: 'profile', label: 'Profile', icon: <User size={14} /> },
            { id: 'security', label: 'Security', icon: <Shield size={14} /> },
            { id: 'notifications', label: 'Alerts', icon: <Bell size={14} /> },
            { id: 'system', label: 'System', icon: <Settings size={14} /> },
          ]}
          activeTab={tab}
          onChange={setTab}
        />

        <div className="p-6 space-y-5">
          {/* ── Profile Tab ──────────────────────────────────────── */}
          {tab === 'profile' && (
            <>
              <div className="flex items-center gap-5">
                {/* Avatar with overlay */}
                <div className="relative group flex-shrink-0">
                  {avatarUrl ? (
                    <img
                      src={avatarUrl}
                      alt={currentUser?.name}
                      className="w-16 h-16 rounded-full object-cover ring-2 ring-gray-100"
                    />
                  ) : (
                    <Avatar name={currentUser?.name || 'User'} size="xl" />
                  )}
                  {/* Hover overlay */}
                  <button
                    onClick={() => setPhotoModalOpen(true)}
                    className="absolute inset-0 rounded-full bg-black/0 group-hover:bg-black/40 flex items-center justify-center transition-all duration-200"
                    title="Change photo"
                  >
                    <Camera size={16} className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                  </button>
                </div>

                <div>
                  <button
                    onClick={() => setPhotoModalOpen(true)}
                    className="btn-secondary btn-sm"
                  >
                    Change Photo
                  </button>
                  <p className="text-xs text-gray-400 mt-1">JPG, PNG, WebP · Max 2MB</p>
                  {avatarUrl && (
                    <button
                      onClick={() => { setAvatarUrl(null); showToast('Photo removed'); }}
                      className="text-xs text-red-500 hover:text-red-600 mt-1 block transition-colors"
                    >
                      Remove photo
                    </button>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { l: 'Full Name', v: currentUser?.name || '' },
                  { l: 'Email', v: currentUser?.email || '' },
                  { l: 'Phone', v: currentUser?.phone || '' },
                  { l: 'Role', v: currentUser?.role || '' },
                ].map(f => (
                  <div key={f.l}>
                    <label className="form-label">{f.l}</label>
                    <input defaultValue={f.v} className="form-input" disabled={f.l === 'Role'} />
                  </div>
                ))}
              </div>

              <button onClick={() => showToast('Profile saved!')} className="btn-primary">
                Save Changes
              </button>
            </>
          )}

          {/* ── Security Tab ─────────────────────────────────────── */}
          {tab === 'security' && (
            <div className="space-y-4">
              <div><label className="form-label">Current Password</label><input type="password" className="form-input" placeholder="••••••••" /></div>
              <div><label className="form-label">New Password</label><input type="password" className="form-input" placeholder="Min. 8 characters" /></div>
              <div><label className="form-label">Confirm New Password</label><input type="password" className="form-input" placeholder="Repeat new password" /></div>
              <Alert type="info" message="Use a strong password with uppercase, numbers, and special characters." />
              <button onClick={() => showToast('Password updated!')} className="btn-primary">Update Password</button>
              <div className="pt-4 border-t border-gray-100">
                <h4 className="font-bold text-sm text-gray-800 mb-3">Two-Factor Authentication</h4>
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                  <div><p className="font-semibold text-sm text-gray-800">SMS Authentication</p><p className="text-xs text-gray-400">Receive OTP on your phone</p></div>
                  <button onClick={() => showToast('2FA enabled!')} className="btn-secondary btn-sm">Enable</button>
                </div>
              </div>
            </div>
          )}

          {/* ── Notifications Tab ────────────────────────────────── */}
          {tab === 'notifications' && (
            <div className="space-y-4">
              {[
                { l: 'New Applications', d: 'When a candidate applies for your job postings', on: true },
                { l: 'Interview Reminders', d: '24 hours before scheduled interviews', on: true },
                { l: 'Offer Acceptances', d: 'When a candidate accepts your offer', on: true },
                { l: 'AI Insights', d: 'Weekly AI-generated hiring recommendations', on: false },
                { l: 'Billing Alerts', d: 'Invoice due dates and payment reminders', on: true },
                { l: 'System Updates', d: 'Platform updates and maintenance windows', on: false },
              ].map(n => (
                <div key={n.l} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
                  <div><p className="font-semibold text-sm text-gray-800">{n.l}</p><p className="text-xs text-gray-400">{n.d}</p></div>
                  <div
                    className={`w-11 h-6 rounded-full transition-all cursor-pointer relative ${n.on ? 'bg-brand-500' : 'bg-gray-200'}`}
                    onClick={() => showToast('Setting updated')}
                  >
                    <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-all shadow ${n.on ? 'left-6' : 'left-1'}`} />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ── System Tab ───────────────────────────────────────── */}
          {tab === 'system' && (
            <div className="space-y-4">
              <div><label className="form-label">Language</label><select className="form-select"><option>English (India)</option><option>Hindi</option></select></div>
              <div><label className="form-label">Timezone</label><select className="form-select"><option>IST (UTC+5:30)</option><option>UTC</option></select></div>
              <div><label className="form-label">Date Format</label><select className="form-select"><option>DD/MM/YYYY</option><option>MM/DD/YYYY</option><option>YYYY-MM-DD</option></select></div>
              <button onClick={() => showToast('System preferences saved!')} className="btn-primary">Save Preferences</button>
              <div className="pt-4 border-t border-gray-100">
                <h4 className="font-bold text-sm text-red-600 mb-2">Danger Zone</h4>
                <button onClick={() => showToast('Account deactivation requires admin confirmation.', 'warning')} className="btn-danger btn-sm">Deactivate Account</button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Photo upload modal */}
      {photoModalOpen && (
        <PhotoUploadModal
          onClose={() => setPhotoModalOpen(false)}
          onSave={handlePhotoSave}
          currentName={currentUser?.name || 'User'}
        />
      )}
    </div>
  );
}