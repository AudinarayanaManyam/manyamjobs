// import { useState } from 'react';
// import { Plus, Download, Send, CheckCircle, MoreVertical } from 'lucide-react';
// import { useApp } from '../../context/AppContext';
// import { INVOICES, BILLING_PLANS } from '../../data/mockData';
// import { StatCard, StatusBadge, SearchInput, Alert } from '../../components/ui';

// export function InvoicesPage() {
//   const { showToast } = useApp();
//   const [tab, setTab] = useState('all');
//   const [search, setSearch] = useState('');

//   const filtered = INVOICES.filter(inv => {
//     const ms = !search || inv.companyName.toLowerCase().includes(search.toLowerCase()) || inv.invoiceNumber.toLowerCase().includes(search.toLowerCase());
//     const mt = tab === 'all' || inv.paymentStatus === tab || (tab === 'overdue' && inv.status === 'overdue');
//     return ms && mt;
//   });

//   const totalBilled = INVOICES.reduce((s,i) => s+i.total, 0);
//   const totalPaid = INVOICES.reduce((s,i) => s+i.amountPaid, 0);
//   const totalDue = INVOICES.reduce((s,i) => s+i.balanceDue, 0);
//   const overdueCount = INVOICES.filter(i => i.status === 'overdue').length;

//   return (
//     <div className="space-y-5">
//       <div className="page-header">
//         <div><h1 className="page-title">Invoices</h1><p className="page-subtitle">Track payments and billing history</p></div>
//         <button onClick={() => showToast('New invoice created!')} className="btn-primary flex items-center gap-2"><Plus size={15}/>Create Invoice</button>
//       </div>

//       <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
//         <StatCard title="Total Billed" value={`₹${(totalBilled/100000).toFixed(1)}L`} icon="💰" color="brand"/>
//         <StatCard title="Total Collected" value={`₹${(totalPaid/100000).toFixed(1)}L`} icon="✅" color="green" trend={{value:22,label:'vs last month'}}/>
//         <StatCard title="Outstanding" value={`₹${(totalDue/100000).toFixed(1)}L`} icon="⏳" color="yellow"/>
//         <StatCard title="Overdue" value={overdueCount} subtitle="invoices past due" icon="🚨" color="red"/>
//       </div>

//       {overdueCount > 0 && (
//         <Alert type="warning" title={`${overdueCount} Overdue Invoice(s)`} message="GlobalMart's invoice INV-2024-002 is overdue by 3 days. Consider sending a follow-up." onClose={() => {}}/>
//       )}

//       <div className="card">
//         <div className="flex flex-wrap gap-3 p-4 border-b border-gray-100">
//           <SearchInput value={search} onChange={setSearch} placeholder="Search invoices..." className="flex-1 min-w-48"/>
//           <div className="flex border border-gray-200 rounded-lg overflow-hidden">
//             {[{v:'all',l:'All'},{v:'paid',l:'Paid'},{v:'pending',l:'Pending'},{v:'partial',l:'Partial'},{v:'overdue',l:'Overdue'}].map(t => (
//               <button key={t.v} onClick={() => setTab(t.v)} className={`px-3 py-2 text-xs font-semibold ${tab===t.v?'bg-brand-600 text-white':'text-gray-500 hover:bg-gray-50'}`}>{t.l}</button>
//             ))}
//           </div>
//         </div>

//         <table className="table">
//           <thead className="table-head"><tr>
//             <th className="table-th">Invoice #</th>
//             <th className="table-th">Company</th>
//             <th className="table-th">Amount</th>
//             <th className="table-th">Paid / Due</th>
//             <th className="table-th">Due Date</th>
//             <th className="table-th">Payment Status</th>
//             <th className="table-th">Actions</th>
//           </tr></thead>
//           <tbody>
//             {filtered.map(inv => (
//               <tr key={inv.id} className={`table-row ${inv.status==='overdue'?'bg-red-50/50':''}`}>
//                 <td className="table-td"><p className="font-mono font-bold text-brand-600 text-sm">{inv.invoiceNumber}</p><p className="text-xs text-gray-400">{new Date(inv.createdAt).toLocaleDateString('en-IN')}</p>{inv.quotationId&&<p className="text-xs text-gray-300">From {inv.quotationId.replace('q','QUO-2024-00')}</p>}</td>
//                 <td className="table-td"><p className="font-semibold text-gray-900">{inv.companyName}</p></td>
//                 <td className="table-td"><p className="font-bold text-gray-900">₹{inv.total.toLocaleString('en-IN')}</p>{inv.discount>0&&<p className="text-xs text-emerald-600">Disc: ₹{inv.discount.toLocaleString('en-IN')}</p>}</td>
//                 <td className="table-td">
//                   <p className="text-sm text-emerald-600 font-semibold">Paid: ₹{inv.amountPaid.toLocaleString('en-IN')}</p>
//                   {inv.balanceDue>0&&<p className="text-sm text-red-600 font-semibold">Due: ₹{inv.balanceDue.toLocaleString('en-IN')}</p>}
//                 </td>
//                 <td className="table-td">
//                   <p className={`text-sm font-medium ${inv.status==='overdue'?'text-red-600 font-bold':''}`}>{new Date(inv.dueDate).toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'})}</p>
//                   {inv.status==='overdue'&&<p className="text-xs text-red-500 font-bold">⚠️ OVERDUE</p>}
//                 </td>
//                 <td className="table-td"><StatusBadge status={inv.paymentStatus}/>{inv.paidAt&&<p className="text-xs text-gray-400 mt-0.5">Paid: {new Date(inv.paidAt).toLocaleDateString('en-IN')}</p>}</td>
//                 <td className="table-td">
//                   <div className="flex gap-1">
//                     <button onClick={() => showToast(`PDF downloaded`,'info')} className="btn-icon" title="Download"><Download size={15}/></button>
//                     <button onClick={() => showToast(`Reminder sent to ${inv.companyName}`)} className="btn-icon" title="Send reminder"><Send size={15}/></button>
//                     {inv.paymentStatus !== 'paid' && <button onClick={() => showToast('Payment recorded!')} className="btn-sm btn-success flex items-center gap-1"><CheckCircle size={12}/>Mark Paid</button>}
//                   </div>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       <div className="card p-5">
//         <h3 className="font-display font-bold text-gray-900 mb-4">💼 Billing Plans</h3>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//           {BILLING_PLANS.map(plan => (
//             <div key={plan.id} className={`rounded-xl border-2 p-5 ${plan.name==='Professional'?'border-brand-500 bg-brand-50/30':'border-gray-200'}`}>
//               {plan.name==='Professional'&&<div className="text-xs font-bold bg-brand-600 text-white px-2 py-0.5 rounded-full inline-block mb-2">MOST POPULAR</div>}
//               <h4 className="font-display font-bold text-lg text-gray-900">{plan.name}</h4>
//               <p className="font-display font-bold text-3xl text-gray-900 my-2">₹{plan.price.toLocaleString('en-IN')}<span className="text-sm text-gray-400 font-normal">/mo</span></p>
//               <ul className="space-y-2 mt-3">
//                 {plan.features.map(f => <li key={f} className="flex items-center gap-2 text-xs text-gray-600"><CheckCircle size={12} className="text-emerald-500 flex-shrink-0"/>{f}</li>)}
//               </ul>
//               <button className={`mt-4 w-full btn-sm ${plan.name==='Professional'?'btn-primary':'btn-secondary'}`}>
//                 Select {plan.name}
//               </button>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }
import { useState, useEffect } from 'react';
import {
  Plus, Download, Send, CheckCircle, X, ChevronRight,
  Building2, Calendar, Tag, Percent, Hash, Trash2, AlertCircle,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { INVOICES, BILLING_PLANS } from '../../data/mockData';
import { StatCard, StatusBadge, SearchInput, Alert } from '../../components/ui';

// ─── Types ────────────────────────────────────────────────────────────────────

interface LineItem {
  id: string;
  description: string;
  quantity: number;
  rate: number;
}

interface InvoiceFormData {
  companyName: string;
  companyEmail: string;
  companyAddress: string;
  invoiceNumber: string;
  issueDate: string;
  dueDate: string;
  items: LineItem[];
  discount: number;
  taxRate: number;
  notes: string;
  paymentTerms: string;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function newItem(): LineItem {
  return { id: Math.random().toString(36).slice(2), description: '', quantity: 1, rate: 0 };
}

function todayStr() {
  return new Date().toISOString().split('T')[0];
}

function futureDateStr(days: number) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().split('T')[0];
}

function nextInvoiceNumber() {
  const n = INVOICES.length + 1;
  return `INV-${new Date().getFullYear()}-${String(n + 10).padStart(3, '0')}`;
}

// ─── Create Invoice Modal ─────────────────────────────────────────────────────

function CreateInvoiceModal({
  isOpen,
  onClose,
  onSubmit,
}: {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: InvoiceFormData) => void;
}) {
  const initialForm = {
    companyName: '',
    companyEmail: '',
    companyAddress: '',
    invoiceNumber: nextInvoiceNumber(),
    issueDate: todayStr(),
    dueDate: futureDateStr(30),
    items: [newItem()],
    discount: 0,
    taxRate: 18,
    notes: '',
    paymentTerms: 'net30',
  };
  
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [form, setForm] = useState<InvoiceFormData>(initialForm);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Reset form when modal opens
  useEffect(() => {
    if (isOpen) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setStep(1);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setErrors({});
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setForm(initialForm);
    }
  }, [isOpen]);
  
  // Esc key
  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', h);
    return () => document.removeEventListener('keydown', h);
  }, [onClose]);

  // Body scroll lock
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  // ── Calculations ──────────────────────────────────────────────────────────
  const subtotal = form.items.reduce((s, i) => s + i.quantity * i.rate, 0);
  const discountAmt = (subtotal * form.discount) / 100;
  const taxable = subtotal - discountAmt;
  const taxAmt = (taxable * form.taxRate) / 100;
  const total = taxable + taxAmt;

  // ── Line item helpers ─────────────────────────────────────────────────────
  const setItem = (id: string, field: keyof LineItem, value: string | number) => {
    setForm(f => ({ ...f, items: f.items.map(i => i.id === id ? { ...i, [field]: value } : i) }));
  };
  const addItem = () => setForm(f => ({ ...f, items: [...f.items, newItem()] }));
  const removeItem = (id: string) => setForm(f => ({ ...f, items: f.items.filter(i => i.id !== id) }));

  // ── Validation ────────────────────────────────────────────────────────────
  const validateStep1 = () => {
    const e: Record<string, string> = {};
    if (!form.companyName.trim()) e.companyName = 'Company name is required';
    if (!form.companyEmail.trim()) e.companyEmail = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.companyEmail)) e.companyEmail = 'Invalid email';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const validateStep2 = () => {
    const e: Record<string, string> = {};
    const hasItems = form.items.some(i => i.description.trim() && i.quantity > 0 && i.rate > 0);
    if (!hasItems) e.items = 'Add at least one valid line item';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleNext = () => {
    if (step === 1 && validateStep1()) setStep(2);
    if (step === 2 && validateStep2()) setStep(3);
  };

  const handleSubmit = () => {
    onSubmit(form);
    onClose();
  };

  const STEPS = ['Client Details', 'Line Items', 'Review & Send'];

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px] transition-opacity duration-200"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div
          className="w-full max-w-3xl bg-white rounded-2xl shadow-2xl flex flex-col max-h-[92vh]"
          style={{ border: '1px solid #e5e7eb' }}
          onClick={e => e.stopPropagation()}
        >
          {/* ── Modal Header ── */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50 rounded-t-2xl flex-shrink-0">
            <div className="flex items-center gap-2 text-xs text-gray-400 font-medium">
              <span>Invoices</span><ChevronRight size={12} /><span className="text-gray-700 font-semibold">Create Invoice</span>
            </div>
            <button onClick={onClose} className="p-1.5 rounded-md text-gray-400 hover:text-gray-700 hover:bg-gray-200 transition-colors"><X size={16} /></button>
          </div>

          {/* ── Step Progress ── */}
          <div className="px-6 py-4 border-b border-gray-100 flex-shrink-0">
            <div className="flex items-center gap-0">
              {STEPS.map((label, idx) => {
                const s = idx + 1;
                const done = step > s;
                const active = step === s;
                return (
                  <div key={label} className="flex items-center flex-1 last:flex-none">
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${done ? 'bg-emerald-500 text-white' : active ? 'bg-brand-600 text-white' : 'bg-gray-100 text-gray-400'}`}>
                        {done ? <CheckCircle size={14} /> : s}
                      </div>
                      <span className={`text-xs font-semibold hidden sm:block ${active ? 'text-brand-600' : done ? 'text-emerald-600' : 'text-gray-400'}`}>{label}</span>
                    </div>
                    {idx < STEPS.length - 1 && (
                      <div className={`flex-1 h-0.5 mx-3 rounded-full ${done ? 'bg-emerald-400' : 'bg-gray-200'}`} />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* ── Body ── */}
          <div className="flex-1 overflow-y-auto px-6 py-5">

            {/* STEP 1 — Client Details */}
            {step === 1 && (
              <div className="space-y-5">
                <div>
                  <h2 className="text-base font-bold text-gray-900 mb-1">Client Details</h2>
                  <p className="text-xs text-gray-400">Who is this invoice for?</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5">Company Name <span className="text-red-400">*</span></label>
                    <div className="relative">
                      <Building2 size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type="text" value={form.companyName}
                        onChange={e => setForm(f => ({ ...f, companyName: e.target.value }))}
                        placeholder="Acme Corp"
                        className={`w-full pl-9 pr-3 py-2.5 text-sm border rounded-xl outline-none transition-all ${errors.companyName ? 'border-red-400 bg-red-50' : 'border-gray-200 focus:border-brand-400 focus:ring-2 focus:ring-brand-100'}`}
                      />
                    </div>
                    {errors.companyName && <p className="text-xs text-red-500 mt-1 flex items-center gap-1"><AlertCircle size={11} />{errors.companyName}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5">Email Address <span className="text-red-400">*</span></label>
                    <input
                      type="email" value={form.companyEmail}
                      onChange={e => setForm(f => ({ ...f, companyEmail: e.target.value }))}
                      placeholder="billing@acme.com"
                      className={`w-full px-3 py-2.5 text-sm border rounded-xl outline-none transition-all ${errors.companyEmail ? 'border-red-400 bg-red-50' : 'border-gray-200 focus:border-brand-400 focus:ring-2 focus:ring-brand-100'}`}
                    />
                    {errors.companyEmail && <p className="text-xs text-red-500 mt-1 flex items-center gap-1"><AlertCircle size={11} />{errors.companyEmail}</p>}
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5">Billing Address</label>
                    <textarea
                      value={form.companyAddress}
                      onChange={e => setForm(f => ({ ...f, companyAddress: e.target.value }))}
                      placeholder="123 Business Park, Mumbai, MH 400001"
                      rows={2}
                      className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-xl outline-none resize-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100 transition-all"
                    />
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-5">
                  <h3 className="text-sm font-bold text-gray-700 mb-3">Invoice Details</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1.5">Invoice Number</label>
                      <div className="relative">
                        <Hash size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input type="text" value={form.invoiceNumber}
                          onChange={e => setForm(f => ({ ...f, invoiceNumber: e.target.value }))}
                          className="w-full pl-8 pr-3 py-2.5 text-sm border border-gray-200 rounded-xl outline-none font-mono focus:border-brand-400 focus:ring-2 focus:ring-brand-100 transition-all"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1.5">Issue Date</label>
                      <div className="relative">
                        <Calendar size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input type="date" value={form.issueDate}
                          onChange={e => setForm(f => ({ ...f, issueDate: e.target.value }))}
                          className="w-full pl-8 pr-3 py-2.5 text-sm border border-gray-200 rounded-xl outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100 transition-all"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1.5">Due Date</label>
                      <div className="relative">
                        <Calendar size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input type="date" value={form.dueDate}
                          onChange={e => setForm(f => ({ ...f, dueDate: e.target.value }))}
                          className="w-full pl-8 pr-3 py-2.5 text-sm border border-gray-200 rounded-xl outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100 transition-all"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="mt-4">
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5">Payment Terms</label>
                    <div className="flex flex-wrap gap-2">
                      {[{v:'net15',l:'Net 15'},{v:'net30',l:'Net 30'},{v:'net45',l:'Net 45'},{v:'immediate',l:'Immediate'}].map(t => (
                        <button key={t.v} onClick={() => setForm(f => ({ ...f, paymentTerms: t.v }))}
                          className={`px-4 py-2 text-xs font-semibold rounded-xl border transition-all ${form.paymentTerms===t.v?'bg-brand-600 text-white border-brand-600':'bg-white text-gray-600 border-gray-200 hover:border-brand-300'}`}>
                          {t.l}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 2 — Line Items */}
            {step === 2 && (
              <div className="space-y-5">
                <div>
                  <h2 className="text-base font-bold text-gray-900 mb-1">Line Items</h2>
                  <p className="text-xs text-gray-400">Add services or products to bill</p>
                </div>

                {errors.items && (
                  <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-600 font-medium">
                    <AlertCircle size={14} />{errors.items}
                  </div>
                )}

                {/* Table header */}
                <div className="hidden sm:grid grid-cols-12 gap-2 px-3 text-xs font-bold text-gray-400 uppercase tracking-wider">
                  <div className="col-span-6">Description</div>
                  <div className="col-span-2 text-center">Qty</div>
                  <div className="col-span-2 text-right">Rate (₹)</div>
                  <div className="col-span-1 text-right">Amount</div>
                  <div className="col-span-1" />
                </div>

                <div className="space-y-2">
                  {form.items.map((item, idx) => (
                    <div key={item.id} className="grid grid-cols-12 gap-2 items-center p-3 bg-gray-50 rounded-xl border border-gray-100 hover:border-gray-200 transition-all">
                      <div className="col-span-12 sm:col-span-6">
                        <input type="text" value={item.description}
                          onChange={e => setItem(item.id, 'description', e.target.value)}
                          placeholder={`Service description ${idx + 1}`}
                          className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg outline-none bg-white focus:border-brand-400 focus:ring-1 focus:ring-brand-100 transition-all"
                        />
                      </div>
                      <div className="col-span-4 sm:col-span-2">
                        <input type="number" value={item.quantity} min={1}
                          onChange={e => setItem(item.id, 'quantity', Number(e.target.value))}
                          className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg outline-none bg-white text-center focus:border-brand-400 focus:ring-1 focus:ring-brand-100 transition-all"
                        />
                      </div>
                      <div className="col-span-4 sm:col-span-2">
                        <input type="number" value={item.rate} min={0}
                          onChange={e => setItem(item.id, 'rate', Number(e.target.value))}
                          placeholder="0"
                          className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg outline-none bg-white text-right focus:border-brand-400 focus:ring-1 focus:ring-brand-100 transition-all"
                        />
                      </div>
                      <div className="col-span-3 sm:col-span-1 text-right">
                        <span className="text-sm font-bold text-gray-800">₹{(item.quantity * item.rate).toLocaleString('en-IN')}</span>
                      </div>
                      <div className="col-span-1 flex justify-end">
                        <button onClick={() => removeItem(item.id)} disabled={form.items.length === 1}
                          className="p-1.5 rounded-lg text-gray-300 hover:text-red-500 hover:bg-red-50 disabled:opacity-0 transition-all">
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <button onClick={addItem} className="flex items-center gap-2 text-sm font-semibold text-brand-600 hover:text-brand-700 px-3 py-2 rounded-xl hover:bg-brand-50 transition-all border border-dashed border-brand-300 w-full justify-center">
                  <Plus size={15} /> Add Line Item
                </button>

                {/* Totals */}
                <div className="border-t border-gray-100 pt-4">
                  <div className="ml-auto max-w-xs space-y-2">
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>Subtotal</span>
                      <span className="font-semibold">₹{subtotal.toLocaleString('en-IN')}</span>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-1.5 text-sm text-gray-600">
                        <Tag size={12} />
                        <span>Discount</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <input type="number" value={form.discount} min={0} max={100}
                          onChange={e => setForm(f => ({ ...f, discount: Number(e.target.value) }))}
                          className="w-16 px-2 py-1 text-xs border border-gray-200 rounded-lg text-right outline-none focus:border-brand-400 transition-all"
                        />
                        <span className="text-xs text-gray-400">%</span>
                        <span className="text-sm font-semibold text-emerald-600 ml-1">-₹{discountAmt.toLocaleString('en-IN')}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-1.5 text-sm text-gray-600">
                        <Percent size={12} />
                        <span>GST</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <input type="number" value={form.taxRate} min={0} max={100}
                          onChange={e => setForm(f => ({ ...f, taxRate: Number(e.target.value) }))}
                          className="w-16 px-2 py-1 text-xs border border-gray-200 rounded-lg text-right outline-none focus:border-brand-400 transition-all"
                        />
                        <span className="text-xs text-gray-400">%</span>
                        <span className="text-sm font-semibold text-gray-700 ml-1">₹{taxAmt.toLocaleString('en-IN')}</span>
                      </div>
                    </div>

                    <div className="flex justify-between text-base font-bold text-gray-900 pt-2 border-t border-gray-200">
                      <span>Total</span>
                      <span className="text-brand-600">₹{Math.round(total).toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5">Notes / Payment Instructions</label>
                  <textarea value={form.notes} onChange={e => setForm(f => ({ ...f, notes: e.target.value }))}
                    placeholder="Bank transfer preferred. NEFT/RTGS to Acc No: XXXX..."
                    rows={2}
                    className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-xl outline-none resize-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100 transition-all"
                  />
                </div>
              </div>
            )}

            {/* STEP 3 — Review */}
            {step === 3 && (
              <div className="space-y-5">
                <div>
                  <h2 className="text-base font-bold text-gray-900 mb-1">Review Invoice</h2>
                  <p className="text-xs text-gray-400">Confirm details before sending</p>
                </div>

                {/* Invoice preview card */}
                <div className="border border-gray-200 rounded-2xl overflow-hidden">
                  {/* Invoice header */}
                  <div className="bg-gradient-to-r from-brand-600 to-brand-700 px-6 py-5 text-white">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-brand-200 text-xs font-semibold uppercase tracking-widest">Invoice</p>
                        <p className="font-mono font-bold text-xl mt-0.5">{form.invoiceNumber}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-brand-200 text-xs">Issue Date</p>
                        <p className="font-semibold text-sm">{new Date(form.issueDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</p>
                        <p className="text-brand-200 text-xs mt-1">Due Date</p>
                        <p className="font-semibold text-sm">{new Date(form.dueDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</p>
                      </div>
                    </div>
                  </div>

                  {/* Billed to */}
                  <div className="px-6 py-4 border-b border-gray-100 bg-gray-50">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Billed To</p>
                    <p className="font-bold text-gray-900">{form.companyName}</p>
                    <p className="text-sm text-gray-500">{form.companyEmail}</p>
                    {form.companyAddress && <p className="text-xs text-gray-400 mt-0.5 whitespace-pre-line">{form.companyAddress}</p>}
                  </div>

                  {/* Line items */}
                  <div className="px-6 py-4">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-gray-100">
                          <th className="text-left text-xs font-bold text-gray-400 uppercase pb-2">Description</th>
                          <th className="text-center text-xs font-bold text-gray-400 uppercase pb-2">Qty</th>
                          <th className="text-right text-xs font-bold text-gray-400 uppercase pb-2">Rate</th>
                          <th className="text-right text-xs font-bold text-gray-400 uppercase pb-2">Amount</th>
                        </tr>
                      </thead>
                      <tbody>
                        {form.items.filter(i => i.description.trim()).map(item => (
                          <tr key={item.id} className="border-b border-gray-50">
                            <td className="py-2.5 text-gray-700">{item.description}</td>
                            <td className="py-2.5 text-center text-gray-500">{item.quantity}</td>
                            <td className="py-2.5 text-right text-gray-500">₹{item.rate.toLocaleString('en-IN')}</td>
                            <td className="py-2.5 text-right font-semibold text-gray-800">₹{(item.quantity * item.rate).toLocaleString('en-IN')}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>

                    {/* Summary */}
                    <div className="mt-4 space-y-1.5 ml-auto max-w-xs">
                      <div className="flex justify-between text-sm text-gray-500"><span>Subtotal</span><span>₹{subtotal.toLocaleString('en-IN')}</span></div>
                      {form.discount > 0 && <div className="flex justify-between text-sm text-emerald-600"><span>Discount ({form.discount}%)</span><span>-₹{Math.round(discountAmt).toLocaleString('en-IN')}</span></div>}
                      <div className="flex justify-between text-sm text-gray-500"><span>GST ({form.taxRate}%)</span><span>₹{Math.round(taxAmt).toLocaleString('en-IN')}</span></div>
                      <div className="flex justify-between text-base font-bold text-gray-900 pt-2 border-t border-gray-200">
                        <span>Total Due</span>
                        <span className="text-brand-600">₹{Math.round(total).toLocaleString('en-IN')}</span>
                      </div>
                    </div>

                    {form.notes && (
                      <div className="mt-4 p-3 bg-amber-50 border border-amber-100 rounded-xl">
                        <p className="text-xs font-bold text-amber-700 mb-1">Payment Notes</p>
                        <p className="text-xs text-amber-600">{form.notes}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* ── Footer ── */}
          <div className="flex-shrink-0 border-t border-gray-100 px-6 py-4 bg-gray-50 rounded-b-2xl flex items-center justify-between gap-3">
            <button onClick={step === 1 ? onClose : () => setStep(s => (s - 1) as 1 | 2 | 3)}
              className="px-5 py-2 text-sm font-semibold text-gray-600 bg-white border border-gray-200 rounded-xl hover:bg-gray-100 transition-all">
              {step === 1 ? 'Cancel' : '← Back'}
            </button>

            <div className="flex items-center gap-2">
              {step < 3 ? (
                <button onClick={handleNext}
                  className="px-6 py-2 text-sm font-bold text-white bg-brand-600 hover:bg-brand-700 rounded-xl transition-all shadow-sm">
                  Continue →
                </button>
              ) : (
                <div className="flex gap-2">
                  <button onClick={() => { onSubmit(form); onClose(); }}
                    className="flex items-center gap-2 px-5 py-2 text-sm font-bold text-brand-700 bg-brand-50 hover:bg-brand-100 border border-brand-200 rounded-xl transition-all">
                    <Download size={14} /> Save as Draft
                  </button>
                  <button onClick={handleSubmit}
                    className="flex items-center gap-2 px-6 py-2 text-sm font-bold text-white bg-brand-600 hover:bg-brand-700 rounded-xl transition-all shadow-sm">
                    <Send size={14} /> Send Invoice
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

// ─── Invoices Page ────────────────────────────────────────────────────────────

export function InvoicesPage() {
  const { showToast } = useApp();
  const [tab, setTab] = useState('all');
  const [search, setSearch] = useState('');
  const [createOpen, setCreateOpen] = useState(false);

  const filtered = INVOICES.filter(inv => {
    const ms = !search || inv.companyName.toLowerCase().includes(search.toLowerCase()) || inv.invoiceNumber.toLowerCase().includes(search.toLowerCase());
    const mt = tab === 'all' || inv.paymentStatus === tab || (tab === 'overdue' && inv.status === 'overdue');
    return ms && mt;
  });

  const totalBilled = INVOICES.reduce((s, i) => s + i.total, 0);
  const totalPaid = INVOICES.reduce((s, i) => s + i.amountPaid, 0);
  const totalDue = INVOICES.reduce((s, i) => s + i.balanceDue, 0);
  const overdueCount = INVOICES.filter(i => i.status === 'overdue').length;

  const handleCreateInvoice = (data: InvoiceFormData) => {
    showToast(`Invoice ${data.invoiceNumber} created for ${data.companyName}!`, 'success');
  };

  return (
    <>
      <div className="space-y-5">
        <div className="page-header">
          <div><h1 className="page-title">Invoices</h1><p className="page-subtitle">Track payments and billing history</p></div>
          <button
            onClick={() => setCreateOpen(true)}
            className="btn-primary flex items-center gap-2"
          >
            <Plus size={15} /> Create Invoice
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="Total Billed" value={`₹${(totalBilled / 100000).toFixed(1)}L`} icon="💰" color="brand" />
          <StatCard title="Total Collected" value={`₹${(totalPaid / 100000).toFixed(1)}L`} icon="✅" color="green" trend={{ value: 22, label: 'vs last month' }} />
          <StatCard title="Outstanding" value={`₹${(totalDue / 100000).toFixed(1)}L`} icon="⏳" color="yellow" />
          <StatCard title="Overdue" value={overdueCount} subtitle="invoices past due" icon="🚨" color="red" />
        </div>

        {overdueCount > 0 && (
          <Alert type="warning" title={`${overdueCount} Overdue Invoice(s)`} message="GlobalMart's invoice INV-2024-002 is overdue by 3 days. Consider sending a follow-up." onClose={() => {}} />
        )}

        <div className="card">
          <div className="flex flex-wrap gap-3 p-4 border-b border-gray-100">
            <SearchInput value={search} onChange={setSearch} placeholder="Search invoices..." className="flex-1 min-w-48" />
            <div className="flex border border-gray-200 rounded-lg overflow-hidden">
              {[{ v: 'all', l: 'All' }, { v: 'paid', l: 'Paid' }, { v: 'pending', l: 'Pending' }, { v: 'partial', l: 'Partial' }, { v: 'overdue', l: 'Overdue' }].map(t => (
                <button key={t.v} onClick={() => setTab(t.v)} className={`px-3 py-2 text-xs font-semibold ${tab === t.v ? 'bg-brand-600 text-white' : 'text-gray-500 hover:bg-gray-50'}`}>{t.l}</button>
              ))}
            </div>
          </div>

          <table className="table">
            <thead className="table-head"><tr>
              <th className="table-th">Invoice #</th>
              <th className="table-th">Company</th>
              <th className="table-th">Amount</th>
              <th className="table-th">Paid / Due</th>
              <th className="table-th">Due Date</th>
              <th className="table-th">Payment Status</th>
              <th className="table-th">Actions</th>
            </tr></thead>
            <tbody>
              {filtered.map(inv => (
                <tr key={inv.id} className={`table-row ${inv.status === 'overdue' ? 'bg-red-50/50' : ''}`}>
                  <td className="table-td">
                    <p className="font-mono font-bold text-brand-600 text-sm">{inv.invoiceNumber}</p>
                    <p className="text-xs text-gray-400">{new Date(inv.createdAt).toLocaleDateString('en-IN')}</p>
                    {inv.quotationId && <p className="text-xs text-gray-300">From {inv.quotationId.replace('q', 'QUO-2024-00')}</p>}
                  </td>
                  <td className="table-td"><p className="font-semibold text-gray-900">{inv.companyName}</p></td>
                  <td className="table-td">
                    <p className="font-bold text-gray-900">₹{inv.total.toLocaleString('en-IN')}</p>
                    {inv.discount > 0 && <p className="text-xs text-emerald-600">Disc: ₹{inv.discount.toLocaleString('en-IN')}</p>}
                  </td>
                  <td className="table-td">
                    <p className="text-sm text-emerald-600 font-semibold">Paid: ₹{inv.amountPaid.toLocaleString('en-IN')}</p>
                    {inv.balanceDue > 0 && <p className="text-sm text-red-600 font-semibold">Due: ₹{inv.balanceDue.toLocaleString('en-IN')}</p>}
                  </td>
                  <td className="table-td">
                    <p className={`text-sm font-medium ${inv.status === 'overdue' ? 'text-red-600 font-bold' : ''}`}>
                      {new Date(inv.dueDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                    </p>
                    {inv.status === 'overdue' && <p className="text-xs text-red-500 font-bold">⚠️ OVERDUE</p>}
                  </td>
                  <td className="table-td">
                    <StatusBadge status={inv.paymentStatus} />
                    {inv.paidAt && <p className="text-xs text-gray-400 mt-0.5">Paid: {new Date(inv.paidAt).toLocaleDateString('en-IN')}</p>}
                  </td>
                  <td className="table-td">
                    <div className="flex gap-1">
                      <button onClick={() => showToast('PDF downloaded', 'info')} className="btn-icon" title="Download"><Download size={15} /></button>
                      <button onClick={() => showToast(`Reminder sent to ${inv.companyName}`)} className="btn-icon" title="Send reminder"><Send size={15} /></button>
                      {inv.paymentStatus !== 'paid' && (
                        <button onClick={() => showToast('Payment recorded!')} className="btn-sm btn-success flex items-center gap-1"><CheckCircle size={12} />Mark Paid</button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="card p-5">
          <h3 className="font-display font-bold text-gray-900 mb-4">💼 Billing Plans</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {BILLING_PLANS.map(plan => (
              <div key={plan.id} className={`rounded-xl border-2 p-5 ${plan.name === 'Professional' ? 'border-brand-500 bg-brand-50/30' : 'border-gray-200'}`}>
                {plan.name === 'Professional' && <div className="text-xs font-bold bg-brand-600 text-white px-2 py-0.5 rounded-full inline-block mb-2">MOST POPULAR</div>}
                <h4 className="font-display font-bold text-lg text-gray-900">{plan.name}</h4>
                <p className="font-display font-bold text-3xl text-gray-900 my-2">₹{plan.price.toLocaleString('en-IN')}<span className="text-sm text-gray-400 font-normal">/mo</span></p>
                <ul className="space-y-2 mt-3">
                  {plan.features.map(f => <li key={f} className="flex items-center gap-2 text-xs text-gray-600"><CheckCircle size={12} className="text-emerald-500 flex-shrink-0" />{f}</li>)}
                </ul>
                <button className={`mt-4 w-full btn-sm ${plan.name === 'Professional' ? 'btn-primary' : 'btn-secondary'}`}>Select {plan.name}</button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Create Invoice Modal — inlined, no separate file */}
      <CreateInvoiceModal
        isOpen={createOpen}
        onClose={() => setCreateOpen(false)}
        onSubmit={handleCreateInvoice}
      />
    </>
  );
}