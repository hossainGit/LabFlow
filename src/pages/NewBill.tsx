import { useAppStore } from '../store/AppStore';
import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Test, Package, PaymentMode, TestStatus, VisitTest, BillStatus } from '../types';
import { mockTests, mockPackages, mockDoctors } from '../data/mockData';
import { design } from '../styles/design';

export const NewBill = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialPatientId = searchParams.get('patientId');
  
  const { patients } = useAppStore();
  const { addBill } = useAppStore();
  const { currentUser, currentLab } = useAppStore();
  
  const [selectedPatientId, setSelectedPatientId] = useState(initialPatientId || '');
  const [patientSearch, setPatientSearch] = useState('');
  
  const [testSearch, setTestSearch] = useState('');
  const [selectedItems, setSelectedItems] = useState<{item: Test|Package, type: 'TEST'|'PACKAGE'}[]>([]);
  
  const [discount, setDiscount] = useState(0);
  const [paymentMode, setPaymentMode] = useState<PaymentMode>(PaymentMode.CASH);
  const [amountPaidStr, setAmountPaidStr] = useState('');
  const [referringDoctorId, setReferringDoctorId] = useState('');
  
  const [isSubmitting, setIsSubmitting] = useState(false);

  const activePatient = patients.find((p: any) => p.id === selectedPatientId);
  const filteredPatients = patientSearch.length > 1 ? patients.filter((p: any) => p.name.toLowerCase().includes(patientSearch.toLowerCase()) || p.phone.includes(patientSearch)) : [];
  
  const searchLower = testSearch.toLowerCase();
  const filteredTests = testSearch.length > 1 ? mockTests.filter(t => t.name.toLowerCase().includes(searchLower) || t.shortName.toLowerCase().includes(searchLower)) : [];
  const filteredPackages = testSearch.length > 1 ? mockPackages.filter(p => p.name.toLowerCase().includes(searchLower)) : [];

  const subtotal = selectedItems.reduce((acc, obj) => acc + obj.item.price, 0);
  const total = Math.max(0, subtotal - discount);
  const amountPaid = parseFloat(amountPaidStr) || 0;
  const balance = Math.max(0, total - amountPaid);

  const handleSetFullPayment = () => setAmountPaidStr(total.toString());

  const handleSubmit = () => {
    if (!activePatient) return alert('Select a patient');
    if (selectedItems.length === 0) return alert('Select at least one test/package');
    if (amountPaid > total) return alert('Amount paid cannot exceed total');

    setIsSubmitting(true);
    setTimeout(() => {
       const visitTests: VisitTest[] = [];
       selectedItems.forEach(obj => {
         if (obj.type === 'TEST') {
           visitTests.push({ id: `vt-${Math.random()}`, visitId: '', testId: obj.item.id, price: obj.item.price, status: TestStatus.PENDING });
         } else {
           const pkg = obj.item as Package;
           pkg.testIds.forEach(tId => {
             visitTests.push({ id: `vt-${Math.random()}`, visitId: '', testId: tId, price: 0, status: TestStatus.PENDING });
           });
         }
       });

       const newBill = addBill({
         labId: currentLab?.id || 'lab-1',
         patientId: activePatient.id,
         visitTests,
         totalAmount: total,
         paidAmount: amountPaid,
         discountAmount: discount,
         paymentMode,
         status: amountPaid === total ? BillStatus.PAID : amountPaid > 0 ? BillStatus.PARTIAL : BillStatus.PENDING,
         referringDoctorId: referringDoctorId || activePatient.referringDoctorId,
         createdAt: new Date().toISOString(),
         createdBy: currentUser?.id || 'u1'
       });

       console.log(`[MOCK SMS] sent to ${activePatient.phone}: Welcome to ${currentLab?.name}. Bill #${newBill.billNumber} generated for BDT ${total}. Balance: BDT ${balance}`);
       navigate(`/billing/${newBill.id}`);
    }, 400);
  };

  return (
    <div style={{ display: 'flex', gap: design.spacing.xl, height: 'calc(100vh - 120px)' }}>
      {/* LEFT PANEL */}
      <div style={{ flex: 6, display: 'flex', flexDirection: 'column', gap: design.spacing.lg, overflowY: 'auto' }}>
        
        {/* Patient Selection Segment */}
        <div style={{ background: design.colors.white, padding: design.spacing.lg, borderRadius: design.borderRadius.lg, border: `1px solid ${design.colors.border}` }}>
          <h3 style={{ fontSize: '16px', margin: '0 0 12px' }}>1. Patient Info</h3>
          {!activePatient ? (
            <div style={{ position: 'relative' }}>
              <input 
                type="text" placeholder="Search patient by name or phone..." 
                value={patientSearch} onChange={e => setPatientSearch(e.target.value)}
                style={{ width: '100%', padding: '10px 12px', borderRadius: design.borderRadius.md, border: `1px solid ${design.colors.border}`, boxSizing: 'border-box' }}
              />
              {filteredPatients.length > 0 && (
                <div style={{ position: 'absolute', top: '100%', left: 0, right: 0, background: design.colors.white, border: `1px solid ${design.colors.border}`, borderRadius: design.borderRadius.md, marginTop: '4px', zIndex: 10, boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}>
                  {filteredPatients.map((p: any) => (
                    <div key={p.id} onClick={() => { setSelectedPatientId(p.id); setPatientSearch(''); }} style={{ padding: '10px 12px', cursor: 'pointer', borderBottom: `1px solid ${design.colors.border}` }}>
                      <div style={{ fontWeight: 500 }}>{p.name} <span style={{ color: design.colors.textMuted, fontSize: '12px', marginLeft: '8px' }}>{p.phone}</span></div>
                    </div>
                  ))}
                </div>
              )}
              <div style={{ marginTop: '8px', fontSize: '13px' }}>
                Not found? <span onClick={() => navigate('/patients/new')} style={{ color: design.colors.primary, cursor: 'pointer', textDecoration: 'underline' }}>Register new patient</span>
              </div>
            </div>
          ) : (
            <div style={{ border: `1px solid ${design.colors.border}`, borderRadius: design.borderRadius.md, padding: design.spacing.md, display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: design.colors.surface }}>
              <div>
                <div style={{ fontWeight: 600, fontSize: '16px' }}>{activePatient.name}</div>
                <div style={{ fontSize: '13px', color: design.colors.textMuted, marginTop: '4px' }}>
                  UHID: {activePatient.uhid} | {activePatient.age} {activePatient.ageUnit.toLowerCase()} / {activePatient.gender} | Phone: {activePatient.phone}
                </div>
              </div>
              <button onClick={() => setSelectedPatientId('')} style={{ color: design.colors.danger, background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '13px', textDecoration: 'underline' }}>Change</button>
            </div>
          )}
          
          <div style={{ marginTop: design.spacing.md }}>
             <label style={{ display: 'block', fontSize: '13px', marginBottom: '6px', fontWeight: 500 }}>Override Referring Doctor</label>
             <select value={referringDoctorId} onChange={e => setReferringDoctorId(e.target.value)} style={{ width: '100%', padding: '8px 12px', border: `1px solid ${design.colors.border}`, borderRadius: design.borderRadius.sm, boxSizing: 'border-box' }}>
               <option value="">Default ({activePatient?.referringDoctorId ? mockDoctors.find(d=>d.id===activePatient.referringDoctorId)?.name : 'None'})</option>
               {mockDoctors.map(doc => <option key={doc.id} value={doc.id}>{doc.name}</option>)}
             </select>
          </div>
        </div>

        {/* Test Selection Segment */}
        <div style={{ background: design.colors.white, padding: design.spacing.lg, borderRadius: design.borderRadius.lg, border: `1px solid ${design.colors.border}`, flex: 1 }}>
          <h3 style={{ fontSize: '16px', margin: '0 0 12px' }}>2. Selected Tests</h3>
          
          <div style={{ position: 'relative', marginBottom: design.spacing.md }}>
            <input 
              type="text" placeholder="Search tests or packages to add..." 
              value={testSearch} onChange={e => setTestSearch(e.target.value)}
              style={{ width: '100%', padding: '10px 12px', borderRadius: design.borderRadius.md, border: `1px solid ${design.colors.primary}`, boxSizing: 'border-box' }}
            />
            {(filteredTests.length > 0 || filteredPackages.length > 0) && (
              <div style={{ position: 'absolute', top: '100%', left: 0, right: 0, background: design.colors.white, border: `1px solid ${design.colors.border}`, borderRadius: design.borderRadius.md, marginTop: '4px', zIndex: 10, maxHeight: '300px', overflowY: 'auto', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}>
                {filteredPackages.map(pkg => (
                  <div key={pkg.id} onClick={() => { setSelectedItems([...selectedItems, {item: pkg, type: 'PACKAGE'}]); setTestSearch(''); }} style={{ padding: '10px 12px', cursor: 'pointer', borderBottom: `1px solid ${design.colors.border}`, display: 'flex', justifyContent: 'space-between', backgroundColor: '#F0FDF4' }}>
                    <div><span style={{ fontSize: '11px', padding: '2px 6px', background: design.colors.primary, color: 'white', borderRadius: '4px', marginRight: '8px' }}>PACKAGE</span> {pkg.name}</div>
                    <div style={{ fontWeight: 500 }}>BDT {pkg.price}</div>
                  </div>
                ))}
                {filteredTests.map(test => (
                  <div key={test.id} onClick={() => { setSelectedItems([...selectedItems, {item: test, type: 'TEST'}]); setTestSearch(''); }} style={{ padding: '10px 12px', cursor: 'pointer', borderBottom: `1px solid ${design.colors.border}`, display: 'flex', justifyContent: 'space-between' }}>
                    <div>{test.name} <span style={{ fontSize: '11px', color: design.colors.textMuted, marginLeft: '8px' }}>({test.department})</span></div>
                    <div style={{ fontWeight: 500 }}>BDT {test.price}</div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
             <thead style={{ color: design.colors.textMuted, fontSize: '12px', textTransform: 'uppercase', background: design.colors.surface }}>
               <tr>
                 <th style={{ padding: '8px 12px' }}>Name</th>
                 <th style={{ padding: '8px 12px', textAlign: 'right' }}>Price</th>
                 <th style={{ padding: '8px 12px', width: '40px' }}></th>
               </tr>
             </thead>
             <tbody>
               {selectedItems.length === 0 && <tr><td colSpan={3} style={{ padding: design.spacing.xl, textAlign: 'center', color: design.colors.textMuted }}>No tests selected</td></tr>}
               {selectedItems.map((obj, i) => (
                 <tr key={i} style={{ borderBottom: `1px solid ${design.colors.border}` }}>
                   <td style={{ padding: '12px' }}>
                     <div style={{ fontWeight: 500 }}>{obj.item.name}</div>
                     {obj.type === 'PACKAGE' && <div style={{ fontSize: '11px', color: design.colors.textMuted, marginTop: '4px' }}>Includes: {(obj.item as Package).testIds.length} tests</div>}
                   </td>
                   <td style={{ padding: '12px', textAlign: 'right' }}>BDT {obj.item.price}</td>
                   <td style={{ padding: '12px', textAlign: 'right' }}>
                     <button onClick={() => setSelectedItems(selectedItems.filter((_, idx) => idx !== i))} style={{ background: 'none', border: 'none', color: design.colors.textMuted, cursor: 'pointer', fontSize: '18px' }}>×</button>
                   </td>
                 </tr>
               ))}
             </tbody>
          </table>

        </div>
      </div>

      {/* RIGHT PANEL - SUMMARY */}
      <div style={{ flex: 4, background: design.colors.white, padding: design.spacing.xl, borderRadius: design.borderRadius.lg, border: `1px solid ${design.colors.primary}`, display: 'flex', flexDirection: 'column' }}>
         <h3 style={{ fontSize: '18px', margin: '0 0 24px', borderBottom: `1px solid ${design.colors.border}`, paddingBottom: '12px' }}>Bill Summary</h3>
         
         <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', fontSize: '14px', color: design.colors.textMuted }}>
           <span>Subtotal</span>
           <span>BDT {subtotal.toLocaleString()}</span>
         </div>
         
         <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', alignItems: 'center' }}>
           <span style={{ fontSize: '14px', color: design.colors.textMuted }}>Discount (BDT)</span>
           <input type="number" min="0" value={discount || ''} onChange={e => setDiscount(Number(e.target.value))} style={{ width: '100px', textAlign: 'right', padding: '6px', border: `1px solid ${design.colors.border}`, borderRadius: '4px' }} />
         </div>

         <div style={{ display: 'flex', justifyContent: 'space-between', margin: '20px 0', fontSize: '20px', fontWeight: 'bold', paddingTop: '16px', borderTop: `1px solid ${design.colors.border}` }}>
           <span>Total</span>
           <span>BDT {total.toLocaleString()}</span>
         </div>

         <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', fontSize: '13px', marginBottom: '8px', fontWeight: 500 }}>Payment Mode</label>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {Object.values(PaymentMode).map(m => (
                <button
                  key={m}
                  onClick={() => setPaymentMode(m)}
                  style={{
                    padding: '8px 12px', fontSize: '13px', borderRadius: '4px', cursor: 'pointer',
                    background: paymentMode === m ? design.colors.primary : design.colors.surface,
                    color: paymentMode === m ? design.colors.white : design.colors.text,
                    border: `1px solid ${paymentMode === m ? design.colors.primary : design.colors.border}`
                  }}
                >
                  {m}
                </button>
              ))}
            </div>
         </div>

         <div style={{ marginBottom: '24px' }}>
            <label style={{ display: 'block', fontSize: '13px', marginBottom: '8px', fontWeight: 500 }}>Amount Paid (BDT)</label>
            <div style={{ display: 'flex', gap: '8px' }}>
              <input type="number" min="0" max={total} value={amountPaidStr} onChange={e => setAmountPaidStr(e.target.value)} style={{ flex: 1, padding: '10px', border: `1px solid ${design.colors.border}`, borderRadius: '4px', fontSize: '16px' }} />
              <button type="button" onClick={handleSetFullPayment} style={{ padding: '0 16px', border: `1px solid ${design.colors.border}`, background: design.colors.surface, borderRadius: '4px', cursor: 'pointer' }}>Full</button>
            </div>
            {balance > 0 && <div style={{ marginTop: '8px', fontSize: '14px', color: design.colors.danger, fontWeight: 500 }}>Net Balance Due: BDT {balance.toLocaleString()}</div>}
         </div>

         <div style={{ flex: 1 }}></div>

         <button 
           onClick={handleSubmit} disabled={isSubmitting || selectedItems.length === 0 || !activePatient} 
           style={{ width: '100%', padding: '16px', background: selectedItems.length && activePatient ? design.colors.primary : design.colors.border, color: design.colors.white, border: 'none', borderRadius: design.borderRadius.md, fontSize: '16px', fontWeight: 600, cursor: isSubmitting ? 'wait' : 'pointer' }}
         >
           {isSubmitting ? 'Generating Bill...' : 'Generate Bill & Print'}
         </button>

      </div>
    </div>
  );
};
