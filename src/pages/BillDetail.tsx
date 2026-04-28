import { useAppStore } from '../store/AppStore';
import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { mockTests } from '../data/mockData';
import { design } from '../styles/design';
import { PaymentModal } from '../components/billing/PaymentModal';

export const BillDetail = () => {
  const { id } = useParams();
  const { getBillById, cancelBill, recordPayment } = useAppStore();
  const { getPatientById } = useAppStore();
  const { currentLab, hasPermission } = useAppStore();
  
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  const bill = getBillById(id || '');
  
  if (!bill) {
    return <div style={{ padding: design.spacing.xl, textAlign: 'center' }}>Bill not found</div>;
  }

  const patient = getPatientById(bill.patientId);
  if (!patient) return <div>Patient data unavailable for this bill</div>;

  const balance = Math.max(0, bill.totalAmount - bill.paidAmount);

  const handlePrint = () => {
    window.print();
  };

  const handleSendWhatsApp = () => {
    console.log(`[MOCK WHATSAPP] Sending to ${patient.phone}: Your bill #${bill.billNumber} from ${currentLab?.name} is ready.`);
    alert('WhatsApp sent! Check console.');
  };

  const handleCancelBill = () => {
    const reason = window.prompt("Enter reason for cancellation:");
    if (reason) {
      cancelBill(bill.id, reason);
    }
  };

  return (
    <>
      <div style={{ maxWidth: '800px', margin: '0 auto', background: design.colors.white, borderRadius: design.borderRadius.lg, border: `1px solid ${design.colors.border}`, padding: '40px', position: 'relative', overflow: 'hidden' }}>
        
        {bill.status === 'CANCELLED' && (
          <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%) rotate(-30deg)', fontSize: '80px', color: 'rgba(220, 38, 38, 0.1)', fontWeight: 'bold', pointerEvents: 'none', zIndex: 1, textTransform: 'uppercase' }}>
            CANCELLED
          </div>
        )}

        {/* Action Bar (Not printed) */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: design.spacing.sm, marginBottom: '40px' }} className="no-print">
          {balance > 0 && bill.status !== 'CANCELLED' && hasPermission('bills.create') && (
            <button onClick={() => setShowPaymentModal(true)} style={{ padding: '8px 16px', background: design.colors.accent, color: design.colors.white, border: 'none', borderRadius: design.borderRadius.sm, cursor: 'pointer', fontWeight: 500 }}>
              Record Payment
            </button>
          )}
          <button onClick={handleSendWhatsApp} style={{ padding: '8px 16px', background: '#25D366', color: design.colors.white, border: 'none', borderRadius: design.borderRadius.sm, cursor: 'pointer', fontWeight: 500 }}>
            Send WhatsApp
          </button>
          <button onClick={handlePrint} style={{ padding: '8px 16px', background: design.colors.surface, color: design.colors.text, border: `1px solid ${design.colors.border}`, borderRadius: design.borderRadius.sm, cursor: 'pointer', fontWeight: 500 }}>
            Print Bill
          </button>
          {bill.status !== 'CANCELLED' && hasPermission('bills.create') && (
            <button onClick={handleCancelBill} style={{ padding: '8px 16px', background: 'transparent', color: design.colors.danger, border: 'none', cursor: 'pointer', fontSize: '13px', textDecoration: 'underline' }}>
              Cancel
            </button>
          )}
        </div>

        {/* Invoice Content */}
        <div style={{ position: 'relative', zIndex: 2 }}>
          {/* Letterhead */}
          <div style={{ borderBottom: `2px solid ${design.colors.primary}`, paddingBottom: '24px', marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <h1 style={{ margin: 0, fontSize: '28px', color: design.colors.primary, fontWeight: 700 }}>{currentLab?.name}</h1>
              <p style={{ margin: '4px 0 0', color: design.colors.textMuted }}>{currentLab?.address}</p>
              <p style={{ margin: '4px 0 0', color: design.colors.textMuted }}>Phone: {currentLab?.phone}</p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <h2 style={{ margin: 0, fontSize: '24px', color: design.colors.textMuted }}>INVOICE</h2>
              <div style={{ marginTop: '8px', fontSize: '14px', fontWeight: 500 }}>{bill.billNumber}</div>
              <div style={{ fontSize: '13px', color: design.colors.textMuted }}>{new Intl.DateTimeFormat('en-BD', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(bill.createdAt))}</div>
            </div>
          </div>

          {/* Patient Info */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: design.spacing.xl, marginBottom: '32px' }}>
            <div>
               <div style={{ fontSize: '12px', color: design.colors.textMuted, textTransform: 'uppercase', marginBottom: '8px' }}>Bill To:</div>
               <div style={{ fontWeight: 600, fontSize: '16px' }}>{patient.name}</div>
               <div style={{ fontSize: '14px', color: design.colors.textMuted, marginTop: '4px' }}>UHID: {patient.uhid}</div>
               <div style={{ fontSize: '14px', color: design.colors.textMuted }}>{patient.age} {patient.ageUnit.toLowerCase()} / {patient.gender}</div>
               <div style={{ fontSize: '14px', color: design.colors.textMuted }}>Phone: {patient.phone}</div>
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
               <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', border: `1px solid ${design.colors.border}`, padding: '8px', borderRadius: '4px' }}>
                  <svg width="80" height="80" viewBox="0 0 100 100" fill="none" stroke={design.colors.text} strokeWidth="1">
                     <rect x="10" y="10" width="30" height="30" />
                     <rect x="60" y="10" width="30" height="30" />
                     <rect x="10" y="60" width="30" height="30" />
                     <rect x="15" y="15" width="20" height="20" fill={design.colors.text} />
                     <rect x="65" y="15" width="20" height="20" fill={design.colors.text} />
                     <rect x="15" y="65" width="20" height="20" fill={design.colors.text} />
                     <rect x="50" y="50" width="10" height="10" fill={design.colors.text} />
                     <rect x="70" y="60" width="10" height="20" fill={design.colors.text} />
                     <rect x="60" y="80" width="20" height="10" fill={design.colors.text} />
                  </svg>
                  <div style={{ fontSize: '10px', marginTop: '4px' }}>Scan for Report</div>
                  <div style={{ fontSize: '8px', color: design.colors.textMuted }}>{bill.billQrToken}</div>
               </div>
            </div>
          </div>

          {/* Line Items */}
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', marginBottom: '32px' }}>
            <thead style={{ background: design.colors.surface }}>
              <tr>
                <th style={{ padding: '12px', borderBottom: `2px solid ${design.colors.border}`, fontSize: '12px', textTransform: 'uppercase', color: design.colors.textMuted }}>Item</th>
                <th style={{ padding: '12px', borderBottom: `2px solid ${design.colors.border}`, fontSize: '12px', textTransform: 'uppercase', color: design.colors.textMuted, width: '100px', textAlign: 'right' }}>Amount</th>
              </tr>
            </thead>
            <tbody>
              {bill.visitTests.map((vt, i) => {
                const test = mockTests.find(t => t.id === vt.testId);
                return (
                  <tr key={i}>
                    <td style={{ padding: '16px 12px', borderBottom: `1px solid ${design.colors.border}` }}>
                      <div style={{ fontWeight: 500 }}>{test?.name || 'Unknown Test'}</div>
                      <div style={{ fontSize: '13px', color: design.colors.textMuted }}>{test?.department}</div>
                    </td>
                    <td style={{ padding: '16px 12px', borderBottom: `1px solid ${design.colors.border}`, textAlign: 'right' }}>
                      BDT {vt.price.toLocaleString()}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {/* Summary */}
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
             <div style={{ width: '300px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', fontSize: '14px' }}>
                  <span style={{ color: design.colors.textMuted }}>Subtotal:</span>
                  <span>BDT {(bill.totalAmount + bill.discountAmount).toLocaleString()}</span>
                </div>
                {bill.discountAmount > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', fontSize: '14px' }}>
                    <span style={{ color: design.colors.textMuted }}>Discount:</span>
                    <span style={{ color: design.colors.danger }}>- BDT {bill.discountAmount.toLocaleString()}</span>
                  </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', fontSize: '18px', fontWeight: 'bold', borderTop: `1px solid ${design.colors.border}` }}>
                  <span>Total:</span>
                  <span>BDT {bill.totalAmount.toLocaleString()}</span>
                </div>
                
                <div style={{ marginTop: '24px', background: design.colors.surface, padding: '16px', borderRadius: design.borderRadius.md }}>
                   <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '14px' }}>
                     <span>Paid ({bill.paymentMode}):</span>
                     <span style={{ fontWeight: 500, color: design.colors.primary }}>BDT {bill.paidAmount.toLocaleString()}</span>
                   </div>
                   <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', fontWeight: balance > 0 ? 'bold' : 'normal', color: balance > 0 ? design.colors.danger : design.colors.text }}>
                     <span>Balance:</span>
                     <span>BDT {balance.toLocaleString()}</span>
                   </div>
                </div>
                <div style={{ marginTop: '16px', textAlign: 'right' }}>
                    <span style={{ padding: '6px 12px', borderRadius: '4px', fontSize: '13px', background: bill.status === 'PAID' ? '#DCFCE7' : bill.status === 'CANCELLED' ? '#FEE2E2' : '#FEF3C7', color: bill.status === 'PAID' ? '#166534' : bill.status === 'CANCELLED' ? '#991B1B' : '#92400E', fontWeight: 600 }}>
                        {bill.status}
                    </span>
                </div>
             </div>
          </div>
          
        </div>
      </div>
      
      {showPaymentModal && (
        <PaymentModal 
          balance={balance} 
          onClose={() => setShowPaymentModal(false)} 
          onConfirm={(amount, mode) => {
             recordPayment(bill.id, amount, mode);
             setShowPaymentModal(false);
          }} 
        />
      )}
    </>
  );
};
