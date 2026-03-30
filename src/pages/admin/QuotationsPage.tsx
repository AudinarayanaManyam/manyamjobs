import { useState } from 'react';
import { Plus, Download, Send, Eye, Trash2, FileText, Receipt, MoreVertical, Building2, Calendar, Percent, Mail, Printer, Copy } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { QUOTATIONS, COMPANIES } from '../../data/mockData';
import type { Quotation, BillingItem } from '../../types';
import { StatCard, StatusBadge, Modal, Dropdown, SearchInput, Alert } from '../../components/ui';

export function QuotationsPage() {
  const { showToast } = useApp();
  const [search, setSearch] = useState('');
  const [createOpen, setCreateOpen] = useState(false);
  const [previewOpen, setPreviewOpen] = useState<Quotation|null>(null);
  const [invoiceModal, setInvoiceModal] = useState<Quotation|null>(null);
  const [duplicateModal, setDuplicateModal] = useState<Quotation|null>(null);
  const [deleteModal, setDeleteModal] = useState<Quotation|null>(null);
  const [sendConfirm, setSendConfirm] = useState<Quotation|null>(null);
  const [items, setItems] = useState<BillingItem[]>([
    { id:'1', description:'ATS License - Annual', quantity:1, unitPrice:96000, total:96000, category:'Software' },
  ]);
  const [sendEmailForm, setSendEmailForm] = useState({ to:'', subject:'', message:'' });
  const [createForm, setCreateForm] = useState({ companyId: '', validUntil: '', notes: '' });
  const [createErrors, setCreateErrors] = useState<Record<string, string>>({});
  const [duplicateNum] = useState(() => `QT-${Date.now().toString().slice(-6)}`);

  const filtered = QUOTATIONS.filter(q => !search || q.companyName.toLowerCase().includes(search.toLowerCase()) || q.quotationNumber.toLowerCase().includes(search.toLowerCase()));

  const addItem = () => setItems(p => [...p, { id:Date.now().toString(), description:'', quantity:1, unitPrice:0, total:0, category:'Services' }]);
  const removeItem = (id: string) => setItems(p => p.filter(i => i.id !== id));
  const updateItem = (id: string, field: keyof BillingItem, val: string | number) => {
    setItems(p => p.map(item => {
      if (item.id !== id) return item;
      const updated = { ...item, [field]: val };
      updated.total = updated.quantity * updated.unitPrice;
      return updated;
    }));
  };

  const subtotal = items.reduce((s, i) => s + i.total, 0);
  const tax = Math.round(subtotal * 0.18);
  const total = subtotal + tax;

  const totalRevenue = QUOTATIONS.filter(q=>q.status==='accepted').reduce((s,q)=>s+q.total,0);
  const pendingValue = QUOTATIONS.filter(q=>q.status==='sent').reduce((s,q)=>s+q.total,0);

  const handleCreateQuotation = () => {
    const errors: Record<string, string> = {};
    
    if (!createForm.companyId) errors.companyId = 'Please select a client company';
    if (!createForm.validUntil) errors.validUntil = 'Please set a validity date';
    
    const hasItemsWithDescription = items.some(i => i.description.trim());
    if (!hasItemsWithDescription) errors.items = 'Please add at least one line item';
    
    if (Object.keys(errors).length > 0) {
      setCreateErrors(errors);
      showToast('Please fix the validation errors', 'warning');
      return;
    }
    
    setCreateErrors({});
    setCreateOpen(false);
    showToast('Quotation created and sent!', 'success');
    setItems([{ id:'1', description:'ATS License - Annual', quantity:1, unitPrice:96000, total:96000, category:'Software' }]);
    setCreateForm({ companyId: '', validUntil: '', notes: '' });
  };

  const handleDownloadPDF = (quotation: Quotation) => {
    showToast(`Generating PDF for ${quotation.quotationNumber}...`, 'info');
    setTimeout(() => {
      showToast(`PDF downloaded for ${quotation.quotationNumber}`, 'success');
    }, 1500);
  };

  const handleSend = (quotation: Quotation) => {
    setSendEmailForm({ to:'', subject:`Quotation ${quotation.quotationNumber} from HireFlow ATS`, message:'' });
    setSendConfirm(quotation);
  };

  const handleSendEmail = () => {
    showToast(`Quotation sent to ${sendConfirm?.companyName}!`, 'success');
    setSendConfirm(null);
  };

  const handleConvertToInvoice = () => {
    showToast('Invoice created from quotation!', 'success');
    setInvoiceModal(null);
  };

  const handleDuplicate = () => {
    showToast('Quotation duplicated successfully!', 'success');
    setDuplicateModal(null);
  };

  const handleDelete = () => {
    showToast('Quotation deleted', 'warning');
    setDeleteModal(null);
  };

  return (
    <div className="space-y-5">
      <div className="page-header">
        <div><h1 className="page-title">Quotations</h1><p className="page-subtitle">Manage client quotations and proposals</p></div>
        <button onClick={() => setCreateOpen(true)} className="btn-primary flex items-center gap-2"><Plus size={15}/>Create Quotation</button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Quotations" value={QUOTATIONS.length} icon="📄" color="brand"/>
        <StatCard title="Accepted Value" value={`₹${(totalRevenue/100000).toFixed(1)}L`} icon="✅" color="green" trend={{value:15,label:'vs last month'}}/>
        <StatCard title="Pending Value" value={`₹${(pendingValue/100000).toFixed(1)}L`} icon="⏳" color="yellow"/>
        <StatCard title="Conversion Rate" value="67%" icon="📊" color="purple" trend={{value:8,label:'vs last month'}}/>
      </div>

      <div className="card p-4"><SearchInput value={search} onChange={setSearch} placeholder="Search by company or quotation number..."/></div>

      <div className="table-container">
        <table className="table">
          <thead className="table-head"><tr>
            <th className="table-th">Quotation #</th>
            <th className="table-th">Company</th>
            <th className="table-th">Items</th>
            <th className="table-th">Amount</th>
            <th className="table-th">Valid Until</th>
            <th className="table-th">Status</th>
            <th className="table-th">Actions</th>
          </tr></thead>
          <tbody>
            {filtered.map(q => (
              <tr key={q.id} className="table-row">
                <td className="table-td"><p className="font-mono font-bold text-brand-600 text-sm">{q.quotationNumber}</p><p className="text-xs text-gray-400">{new Date(q.createdAt).toLocaleDateString('en-IN')}</p></td>
                <td className="table-td"><p className="font-semibold text-gray-900">{q.companyName}</p></td>
                <td className="table-td"><p className="text-sm text-gray-700">{q.items.length} line items</p><p className="text-xs text-gray-400">{q.items.map(i=>i.description.split(' - ')[0]).join(', ')}</p></td>
                <td className="table-td">
                  <p className="font-bold text-gray-900">₹{q.total.toLocaleString('en-IN')}</p>
                  {q.discount > 0 && <p className="text-xs text-emerald-600">💰 ₹{q.discount.toLocaleString('en-IN')} discount</p>}
                </td>
                <td className="table-td"><p className="text-sm text-gray-700">{new Date(q.validUntil).toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'})}</p></td>
                <td className="table-td"><StatusBadge status={q.status}/></td>
                <td className="table-td">
                  <div className="flex gap-1">
                    <button onClick={() => setPreviewOpen(q)} className="btn-icon" title="Preview"><Eye size={15}/></button>
                    <button onClick={() => handleDownloadPDF(q)} className="btn-icon" title="Download PDF"><Download size={15}/></button>
                    <button onClick={() => handleSend(q)} className="btn-icon" title="Send"><Send size={15}/></button>
                    <Dropdown align="right" trigger={<button className="btn-icon"><MoreVertical size={15}/></button>} items={[
                      {label:'Convert to Invoice',icon:<Receipt size={13}/>,onClick:()=>setInvoiceModal(q)},
                      {label:'Duplicate',icon:<FileText size={13}/>,onClick:()=>setDuplicateModal(q)},
                      {label:'Delete',icon:<Trash2 size={13}/>,onClick:()=>setDeleteModal(q),danger:true},
                    ]}/>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Create Quotation Modal */}
      <Modal open={createOpen} onClose={() => { setCreateOpen(false); setCreateErrors({}); }} title="Create Quotation" size="xl"
        footer={<div className="flex justify-end gap-3">
          <button onClick={() => { setCreateOpen(false); setCreateErrors({}); }} className="btn-secondary">Cancel</button>
          <button onClick={() => showToast('Quotation saved as draft')} className="btn-secondary">Save Draft</button>
          <button onClick={handleCreateQuotation} className="btn-primary flex items-center gap-2"><Send size={14}/>Create & Send</button>
        </div>}>
        <div className="space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="form-label">Client Company *</label>
              <select 
                className={`form-select ${createErrors.companyId ? 'border-red-500' : ''}`}
                value={createForm.companyId}
                onChange={e => { setCreateForm(p => ({...p, companyId: e.target.value})); setCreateErrors(prev => ({...prev, companyId: ''})); }}
              >
                <option value="">Select company...</option>
                {COMPANIES.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
              {createErrors.companyId && <p className="text-xs text-red-500 mt-1">{createErrors.companyId}</p>}
            </div>
            <div>
              <label className="form-label">Valid Until *</label>
              <input 
                type="date" 
                className={`form-input ${createErrors.validUntil ? 'border-red-500' : ''}`}
                value={createForm.validUntil}
                onChange={e => { setCreateForm(p => ({...p, validUntil: e.target.value})); setCreateErrors(prev => ({...prev, validUntil: ''})); }}
              />
              {createErrors.validUntil && <p className="text-xs text-red-500 mt-1">{createErrors.validUntil}</p>}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-bold text-sm text-gray-800">Line Items</h4>
              <button onClick={addItem} className="btn-sm btn-secondary flex items-center gap-1.5"><Plus size={12}/>Add Item</button>
            </div>
            {createErrors.items && <p className="text-xs text-red-500 mb-2">{createErrors.items}</p>}
            <div className="rounded-xl border border-gray-200 overflow-hidden">
              <table className="table text-xs">
                <thead className="table-head"><tr>
                  <th className="table-th">Description</th>
                  <th className="table-th w-24">Qty</th>
                  <th className="table-th w-32">Unit Price (₹)</th>
                  <th className="table-th w-32">Total (₹)</th>
                  <th className="table-th w-10"></th>
                </tr></thead>
                <tbody>
                  {items.map(item => (
                    <tr key={item.id} className="table-row">
                      <td className="table-td"><input value={item.description} onChange={e => updateItem(item.id,'description',e.target.value)} className="form-input text-xs py-1.5" placeholder="Service description..."/></td>
                      <td className="table-td"><input type="number" value={item.quantity} onChange={e => updateItem(item.id,'quantity',+e.target.value)} className="form-input text-xs py-1.5 w-20"/></td>
                      <td className="table-td"><input type="number" value={item.unitPrice} onChange={e => updateItem(item.id,'unitPrice',+e.target.value)} className="form-input text-xs py-1.5"/></td>
                      <td className="table-td font-bold">₹{item.total.toLocaleString('en-IN')}</td>
                      <td className="table-td"><button onClick={() => removeItem(item.id)} className="text-red-400 hover:text-red-600 p-1"><Trash2 size={13}/></button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-4 ml-auto max-w-xs space-y-2 text-sm">
              <div className="flex justify-between py-1 border-b border-gray-100"><span className="text-gray-500">Subtotal</span><span className="font-semibold">₹{subtotal.toLocaleString('en-IN')}</span></div>
              <div className="flex justify-between py-1 border-b border-gray-100 items-center">
                <span className="text-gray-500">Discount (%)</span>
                <input type="number" defaultValue={0} className="form-input text-xs py-1 w-20 text-right"/>
              </div>
              <div className="flex justify-between py-1 border-b border-gray-100"><span className="text-gray-500">GST (18%)</span><span className="font-semibold">₹{tax.toLocaleString('en-IN')}</span></div>
              <div className="flex justify-between py-2"><span className="font-bold text-gray-900">Total</span><span className="font-display font-bold text-xl text-gray-900">₹{total.toLocaleString('en-IN')}</span></div>
            </div>
          </div>

          <div>
            <label className="form-label">Notes / Terms</label>
            <textarea 
              className="form-input resize-none" 
              rows={3} 
              placeholder="Payment terms, special conditions, expiry terms..."
              value={createForm.notes}
              onChange={e => setCreateForm(p => ({...p, notes: e.target.value}))}
            />
          </div>
        </div>
      </Modal>

      {/* Preview Quotation Modal */}
      <Modal open={!!previewOpen} onClose={() => setPreviewOpen(null)} title="" size="lg">
        {previewOpen && (
          <div>
            <div className="bg-gradient-to-r from-brand-600 to-brand-800 -m-6 mb-6 p-6 text-white rounded-t-xl">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                      <FileText size={24}/>
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold">QUOTATION</h2>
                      <p className="text-brand-100 text-sm">{previewOpen.quotationNumber}</p>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-brand-100 text-sm">Valid Until</p>
                  <p className="font-bold">{new Date(previewOpen.validUntil).toLocaleDateString('en-IN',{day:'2-digit',month:'long',year:'numeric'})}</p>
                </div>
              </div>
            </div>

            <div className="mb-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-brand-600 rounded-xl flex items-center justify-center text-white text-xl font-bold">H</div>
                <div>
                  <p className="font-display font-bold text-xl text-gray-900">HireFlow ATS</p>
                  <p className="text-sm text-gray-500">Recruitment Technology Solutions</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 rounded-xl p-4">
                  <p className="text-xs text-gray-500 mb-2">Bill To</p>
                  <p className="font-bold text-gray-900">{previewOpen.companyName}</p>
                  <div className="flex items-center gap-2 mt-2 text-sm text-gray-600">
                    <Building2 size={14}/>
                    <span>{COMPANIES.find(c=>c.name===previewOpen.companyName)?.industry}</span>
                  </div>
                </div>
                <div className="bg-brand-50 rounded-xl p-4 border border-brand-100">
                  <div className="flex items-center gap-3 mb-2">
                    <Calendar size={16} className="text-brand-600"/>
                    <p className="text-xs text-gray-500">Quotation Date</p>
                  </div>
                  <p className="font-bold text-gray-900">{new Date(previewOpen.createdAt).toLocaleDateString('en-IN',{day:'2-digit',month:'long',year:'numeric'})}</p>
                </div>
              </div>
            </div>

            <div className="mb-6">
              <table className="w-full border border-gray-200 rounded-xl overflow-hidden">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="table-th text-left">Description</th>
                    <th className="table-th text-right">Qty</th>
                    <th className="table-th text-right">Unit Price</th>
                    <th className="table-th text-right">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {previewOpen.items.map(item => (
                    <tr key={item.id} className="border-t border-gray-100">
                      <td className="p-3">
                        <p className="font-medium text-gray-900">{item.description}</p>
                        <p className="text-xs text-gray-500">{item.category}</p>
                      </td>
                      <td className="p-3 text-right font-medium">{item.quantity}</td>
                      <td className="p-3 text-right font-medium">₹{item.unitPrice.toLocaleString('en-IN')}</td>
                      <td className="p-3 text-right font-bold text-gray-900">₹{item.total.toLocaleString('en-IN')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="flex justify-end mt-4">
                <div className="w-72 space-y-2 text-sm">
                  <div className="flex justify-between py-1 border-b border-gray-100"><span className="text-gray-500">Subtotal</span><span>₹{previewOpen.subtotal.toLocaleString('en-IN')}</span></div>
                  {previewOpen.discount > 0 && (
                    <div className="flex justify-between py-1 border-b border-gray-100 text-emerald-600">
                      <span className="flex items-center gap-1"><Percent size={12}/>Discount</span>
                      <span>-₹{previewOpen.discount.toLocaleString('en-IN')}</span>
                    </div>
                  )}
                  <div className="flex justify-between py-1 border-b border-gray-100"><span className="text-gray-500">GST (18%)</span><span>₹{previewOpen.tax.toLocaleString('en-IN')}</span></div>
                  <div className="flex justify-between py-3 bg-brand-50 -mx-4 px-4 rounded-lg">
                    <span className="font-bold text-gray-900">Total Amount</span>
                    <span className="font-display font-bold text-xl text-brand-600">₹{previewOpen.total.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </div>
            </div>

            {previewOpen.notes && (
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                <p className="font-bold text-blue-800 mb-1 flex items-center gap-2"><FileText size={14}/>Notes</p>
                <p className="text-sm text-blue-700">{previewOpen.notes}</p>
              </div>
            )}

            <div className="flex justify-end gap-3 mt-6 pt-4 border-t">
              <button onClick={() => handleDownloadPDF(previewOpen)} className="btn-secondary flex items-center gap-2"><Printer size={15}/>Print</button>
              <button onClick={() => { setPreviewOpen(null); handleDownloadPDF(previewOpen); }} className="btn-secondary flex items-center gap-2"><Download size={15}/>Download PDF</button>
              <button onClick={() => { setPreviewOpen(null); handleSend(previewOpen); }} className="btn-primary flex items-center gap-2"><Send size={15}/>Send Quotation</button>
            </div>
          </div>
        )}
      </Modal>

      {/* Send Email Modal */}
      <Modal open={!!sendConfirm} onClose={() => setSendConfirm(null)} title="Send Quotation" size="md"
        footer={<div className="flex justify-end gap-3">
          <button onClick={() => setSendConfirm(null)} className="btn-secondary">Cancel</button>
          <button onClick={handleSendEmail} className="btn-primary flex items-center gap-2"><Send size={14}/>Send Email</button>
        </div>}>
        {sendConfirm && (
          <div className="space-y-4">
            <Alert type="success" message={`Sending quotation ${sendConfirm.quotationNumber} to ${sendConfirm.companyName}`}/>

            <div className="bg-gray-50 rounded-xl p-4">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-brand-100 rounded-lg flex items-center justify-center text-brand-600">
                  <Mail size={20}/>
                </div>
                <div>
                  <p className="font-bold text-gray-900">{sendConfirm.companyName}</p>
                  <p className="text-sm text-gray-500">Quotation: {sendConfirm.quotationNumber}</p>
                </div>
              </div>
            </div>

            <div>
              <label className="form-label">To (Email Address)</label>
              <input type="email" value={sendEmailForm.to} onChange={e=>setSendEmailForm(p=>({...p,to:e.target.value}))} className="form-input" placeholder="contact@company.com"/>
            </div>

            <div>
              <label className="form-label">Subject</label>
              <input value={sendEmailForm.subject} onChange={e=>setSendEmailForm(p=>({...p,subject:e.target.value}))} className="form-input"/>
            </div>

            <div>
              <label className="form-label">Message</label>
              <textarea value={sendEmailForm.message} onChange={e=>setSendEmailForm(p=>({...p,message:e.target.value}))} className="form-input resize-none" rows={4} placeholder="Add a personal message..."/>
            </div>

            <div className="bg-brand-50 rounded-xl p-4 border border-brand-100">
              <p className="text-sm text-brand-700">The quotation PDF will be automatically attached to this email.</p>
            </div>
          </div>
        )}
      </Modal>

      {/* Convert to Invoice Modal */}
      <Modal open={!!invoiceModal} onClose={() => setInvoiceModal(null)} title="Convert to Invoice" size="md"
        footer={<div className="flex justify-end gap-3">
          <button onClick={() => setInvoiceModal(null)} className="btn-secondary">Cancel</button>
          <button onClick={handleConvertToInvoice} className="btn-primary flex items-center gap-2"><Receipt size={14}/>Create Invoice</button>
        </div>}>
        {invoiceModal && (
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 rounded-xl p-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600">
                  <Receipt size={24}/>
                </div>
                <div>
                  <p className="font-bold text-gray-900">Convert Quotation to Invoice</p>
                  <p className="text-sm text-gray-600 mt-1">This will create a new invoice based on quotation {invoiceModal.quotationNumber}</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-4 space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-500">Quotation</span>
                <span className="font-mono font-bold text-brand-600">{invoiceModal.quotationNumber}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Company</span>
                <span className="font-semibold text-gray-900">{invoiceModal.companyName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Amount</span>
                <span className="font-bold text-gray-900">₹{invoiceModal.total.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="form-label">Invoice Number</label>
                <input className="form-input" value={`INV-${invoiceModal.quotationNumber.split('-')[1]}`} readOnly/>
              </div>
              <div>
                <label className="form-label">Due Date</label>
                <input type="date" className="form-input" defaultValue="2024-05-30"/>
              </div>
            </div>

            <Alert type="info" message="The quotation will be marked as 'Accepted' after converting to invoice."/>
          </div>
        )}
      </Modal>

      {/* Duplicate Quotation Modal */}
      <Modal open={!!duplicateModal} onClose={() => setDuplicateModal(null)} title="Duplicate Quotation" size="md"
        footer={<div className="flex justify-end gap-3">
          <button onClick={() => setDuplicateModal(null)} className="btn-secondary">Cancel</button>
          <button onClick={handleDuplicate} className="btn-primary flex items-center gap-2"><Copy size={14}/>Create Duplicate</button>
        </div>}>
        {duplicateModal && (
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600">
                  <Copy size={24}/>
                </div>
                <div>
                  <p className="font-bold text-gray-900">Create a Copy</p>
                  <p className="text-sm text-gray-600 mt-1">Duplicate quotation {duplicateModal.quotationNumber}</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-4 space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-500">Original</span>
                <span className="font-mono font-bold text-brand-600">{duplicateModal.quotationNumber}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Company</span>
                <span className="font-semibold text-gray-900">{duplicateModal.companyName}</span>
              </div>
            </div>

            <div>
              <label className="form-label">New Quotation Number</label>
              <input className="form-input" value={duplicateNum}/>
            </div>

            <div>
              <label className="form-label">Valid Until</label>
              <input type="date" className="form-input"/>
            </div>

            <Alert type="info" message="All line items and pricing will be copied from the original quotation."/>
          </div>
        )}
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal open={!!deleteModal} onClose={() => setDeleteModal(null)} title="Delete Quotation" size="sm"
        footer={<div className="flex justify-end gap-3">
          <button onClick={() => setDeleteModal(null)} className="btn-secondary">Cancel</button>
          <button onClick={handleDelete} className="btn-danger flex items-center gap-2"><Trash2 size={14}/>Delete</button>
        </div>}>
        {deleteModal && (
          <div className="space-y-4">
            <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Trash2 size={32} className="text-red-600"/>
              </div>
              <p className="font-bold text-gray-900 text-lg">Delete Quotation?</p>
              <p className="text-sm text-gray-600 mt-2">This action cannot be undone.</p>
            </div>

            <div className="bg-gray-50 rounded-xl p-4 space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-500">Quotation</span>
                <span className="font-mono font-bold text-brand-600">{deleteModal.quotationNumber}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Company</span>
                <span className="font-semibold text-gray-900">{deleteModal.companyName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Amount</span>
                <span className="font-bold text-gray-900">₹{deleteModal.total.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <Alert type="warning" message="This quotation and all associated data will be permanently deleted."/>
          </div>
        )}
      </Modal>
    </div>
  );
}
