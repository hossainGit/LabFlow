import { useAppStore } from '../store/AppStore';
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { design } from '../styles/design';
import { generateReportPDF } from '../utils/pdfGenerator';
import { AbnormalBadge } from '../components/reports/AbnormalBadge';
import { DeliveryPanel } from '../components/reports/DeliveryPanel';
import { RejectionModal } from '../components/reports/RejectionModal';
import { QRCodeDisplay } from '../components/reports/QRCodeDisplay';
import { mockLabs } from '../data/mockData';

export const ReportView = () => {
  const { reportId } = useParams();
  const navigate = useNavigate();
  const { currentUser } = useAppStore();
  
  const { reports, getWorklist, approveReport, rejectReport } = useAppStore();
  
  const [report, setReport] = useState<any>(null);
  const [vtObj, setVtObj] = useState<any>(null);
  const [interpretation, setInterpretation] = useState('');
  
  const [showRejectModal, setShowRejectModal] = useState(false);

  useEffect(() => {
    if (!reportId) return;
    const rep = reports.find(r => r.id === reportId);
    if (rep) {
      setReport(rep);
      setInterpretation(rep.interpretation || '');
      // Get VT obj
      const allVt = getWorklist({ department: 'All', status: 'All', dateFrom: '', dateTo: '', search: '' });
      const vt = allVt.find(v => v.id === rep.visitTestId);
      if (vt) setVtObj(vt);
    }
  }, [reportId]);

  if (!report || !vtObj) return <div style={{ padding: design.spacing.xl, textAlign: 'center' }}>Loading or not found...</div>;

  const isReviewMode = report.status === 'UNDER_REVIEW' && currentUser?.role === 'PATHOLOGIST';
  const isApproved = report.status === 'APPROVED' || report.status === 'DELIVERED';
  const test = vtObj.test;
  const patient = vtObj.patient;

  const handleApprove = () => {
    if (!currentUser) return;
    approveReport(report.id, vtObj.id, currentUser.id);
    
    // Refresh local state to VIEW mode
    setReport({ ...report, status: 'APPROVED', approvedByDoctorId: currentUser.id, approvedAt: new Date().toISOString() });
    
    alert('Report approved and delivered');
    generateReportPDF({ ...report, status: 'APPROVED' }, patient, test, mockLabs[0], currentUser);
    
    navigate('/review-queue');
  };

  const handleReject = (id: string, reason: string) => {
    rejectReport(id, vtObj.id, reason);
    setShowRejectModal(false);
    navigate('/review-queue');
    console.log('Notification sent to Lab Tech: Report rejected. Reason: ' + reason);
  };

  const handlePrint = () => {
    generateReportPDF(report, patient, test, mockLabs[0], currentUser!); // In a real app we'd fetch the actual pathologist if currentUser is not pathologist
  };

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: design.spacing.xl, paddingBottom: '100px' }}>
      
      {/* ACTION BAR (Top) */}
      <div className="no-print" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <button onClick={() => navigate(-1)} style={{ padding: '8px 16px', background: 'transparent', border: `1px solid ${design.colors.border}`, borderRadius: design.borderRadius.md, cursor: 'pointer', fontWeight: 500 }}>
          ← Back
        </button>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button onClick={handlePrint} style={{ padding: '8px 16px', background: design.colors.surface, border: `1px solid ${design.colors.border}`, borderRadius: design.borderRadius.md, cursor: 'pointer', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9V2h12v7M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2"/><path d="M6 14h12v8H6z"/></svg>
            Print
          </button>
          <button onClick={handlePrint} style={{ padding: '8px 16px', background: design.colors.surface, border: `1px solid ${design.colors.border}`, borderRadius: design.borderRadius.md, cursor: 'pointer', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>
            Download PDF
          </button>
        </div>
      </div>

      {/* DELIVERY AND QR (If approved) */}
      {!isReviewMode && isApproved && (
        <div className="no-print" style={{ display: 'grid', gridTemplateColumns: '1fr 200px', gap: design.spacing.xl }}>
          <DeliveryPanel reportId={report.id} visitTestId={vtObj.id} patientPhone={patient.phone} patientEmail={patient.email || ''} />
          {report.reportQrToken && (
            <div style={{ background: design.colors.white, border: `1px solid ${design.colors.border}`, borderRadius: design.borderRadius.lg, padding: design.spacing.xl, display: 'flex', justifyContent: 'center' }}>
              <QRCodeDisplay token={report.reportQrToken} />
            </div>
          )}
        </div>
      )}

      {/* REPORT PAPER UI */}
      <div className="print-only" style={{ background: design.colors.white, border: `1px solid ${design.colors.border}`, borderRadius: design.borderRadius.md, padding: '40px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', position: 'relative', overflow: 'hidden' }}>
        
        {!isApproved && (
           <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%) rotate(-30deg)', fontSize: '100px', color: 'rgba(0,0,0,0.03)', fontWeight: 'bold', pointerEvents: 'none', zIndex: 0 }}>
             DRAFT REPORT
           </div>
        )}

        <div style={{ position: 'relative', zIndex: 1 }}>
          
          <div style={{ paddingBottom: '24px', borderBottom: `2px solid ${design.colors.primary}`, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <h1 style={{ fontFamily: design.fonts.display, fontSize: '28px', color: design.colors.primary, margin: 0 }}>{mockLabs[0].name}</h1>
              <div style={{ color: design.colors.textMuted, fontSize: '13px', margin: '4px 0 0' }}>{mockLabs[0].address}<br/>Phone: {mockLabs[0].phone}</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <h2 style={{ fontFamily: design.fonts.display, fontSize: '24px', margin: '0 0 8px', color: design.colors.textMuted }}>LABORATORY REPORT</h2>
              <div style={{ fontSize: '12px', color: design.colors.textMuted }}>Date: {new Intl.DateTimeFormat('en-BD', { dateStyle: 'medium' }).format(new Date(report.createdAt))}</div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', margin: '32px 0', background: design.colors.surface, padding: '16px', borderRadius: '8px' }}>
            <div>
              <div style={{ fontSize: '10px', color: design.colors.textMuted, textTransform: 'uppercase', marginBottom: '4px' }}>Patient Name</div>
              <div style={{ fontSize: '16px', fontWeight: 500 }}>{patient.name}</div>
            </div>
            <div>
              <div style={{ fontSize: '10px', color: design.colors.textMuted, textTransform: 'uppercase', marginBottom: '4px' }}>UHID / Age / Gender</div>
              <div style={{ fontSize: '13px', fontWeight: 500 }}>{patient.uhid} &nbsp;|&nbsp; {patient.age} {patient.ageUnit.charAt(0)} / {patient.gender.charAt(0)}</div>
            </div>
            <div>
              <div style={{ fontSize: '10px', color: design.colors.textMuted, textTransform: 'uppercase', marginBottom: '4px' }}>Referring Doctor</div>
              <div style={{ fontSize: '13px', fontWeight: 500 }}>Self / OPD</div>
            </div>
            <div>
              <div style={{ fontSize: '10px', color: design.colors.textMuted, textTransform: 'uppercase', marginBottom: '4px' }}>Sample ID</div>
              <div style={{ fontSize: '13px', fontWeight: 500, fontFamily: design.fonts.mono }}>{report.id.replace('rep-', 'SID-')}</div>
            </div>
          </div>

          <div style={{ fontSize: '18px', fontWeight: 600, marginBottom: '16px', textTransform: 'uppercase', borderBottom: `1px solid ${design.colors.border}`, paddingBottom: '8px' }}>
            {test.name} <span style={{ fontSize: '12px', color: design.colors.textMuted, fontWeight: 'normal', marginLeft: '8px' }}>({test.department})</span>
          </div>

          <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '32px', fontSize: '13px', textAlign: 'left' }}>
            <thead>
              <tr>
                <th style={{ width: '40%', fontSize: '11px', textTransform: 'uppercase', color: design.colors.textMuted, padding: '10px 8px', borderBottom: `2px solid ${design.colors.border}` }}>Parameter</th>
                <th style={{ width: '20%', fontSize: '11px', textTransform: 'uppercase', color: design.colors.textMuted, padding: '10px 8px', borderBottom: `2px solid ${design.colors.border}` }}>Result</th>
                <th style={{ width: '15%', fontSize: '11px', textTransform: 'uppercase', color: design.colors.textMuted, padding: '10px 8px', borderBottom: `2px solid ${design.colors.border}` }}>Unit</th>
                <th style={{ width: '20%', fontSize: '11px', textTransform: 'uppercase', color: design.colors.textMuted, padding: '10px 8px', borderBottom: `2px solid ${design.colors.border}` }}>Reference Range</th>
                <th style={{ width: '5%', fontSize: '11px', textTransform: 'uppercase', color: design.colors.textMuted, padding: '10px 8px', borderBottom: `2px solid ${design.colors.border}` }}>Flag</th>
              </tr>
            </thead>
            <tbody>
              {test.parameters.map((p: any) => {
                const val = report.results?.[p.id];
                const numVal = Number(val);
                let flag = '';
                let rowBg = 'transparent';
                
                if (val !== undefined && val !== '' && p.type === 'NUMERIC') {
                  const isCritLow = p.minNormal !== undefined && numVal < p.minNormal * 0.8;
                  const isCritHigh = p.maxNormal !== undefined && numVal > p.maxNormal * 1.2;
                  const isLow = p.minNormal !== undefined && numVal < p.minNormal && !isCritLow;
                  const isHigh = p.maxNormal !== undefined && numVal > p.maxNormal && !isCritHigh;
                  
                  if (isCritLow || isCritHigh) {
                    flag = isCritLow ? 'L' : 'H';
                    rowBg = '#FEF2F2';
                  } else if (isLow || isHigh) {
                    flag = isLow ? 'L' : 'H';
                    rowBg = '#FFFBEB';
                  }
                }
                
                return (
                  <tr key={p.id} style={{ backgroundColor: rowBg }}>
                    <td style={{ padding: '12px 8px', borderBottom: `1px solid ${design.colors.border}`, fontWeight: 500, color: flag ? (rowBg==='#FEF2F2' ? design.colors.danger : '#92400E') : design.colors.text }}>{p.name}</td>
                    <td style={{ padding: '12px 8px', borderBottom: `1px solid ${design.colors.border}`, fontFamily: design.fonts.mono, fontWeight: 'bold', color: flag ? (rowBg==='#FEF2F2' ? design.colors.danger : '#92400E') : design.colors.text }}>{val || '-'}</td>
                    <td style={{ padding: '12px 8px', borderBottom: `1px solid ${design.colors.border}`, color: design.colors.textMuted }}>{p.unit || ''}</td>
                    <td style={{ padding: '12px 8px', borderBottom: `1px solid ${design.colors.border}`, color: design.colors.textMuted, fontSize: '12px' }}>{p.minNormal !== undefined && p.maxNormal !== undefined ? `${p.minNormal} - ${p.maxNormal}` : (p.normalValue || '-')}</td>
                    <td style={{ padding: '12px 8px', borderBottom: `1px solid ${design.colors.border}`, fontWeight: 'bold', color: rowBg==='#FEF2F2' ? design.colors.danger : '#D97706' }}>{flag}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          <div style={{ marginBottom: '40px' }}>
            <div style={{ fontSize: '12px', textTransform: 'uppercase', color: design.colors.textMuted, marginBottom: '8px', fontWeight: 600 }}>Interpretation / Remarks</div>
            {isReviewMode ? (
              <textarea 
                className="no-print"
                value={interpretation} 
                onChange={(e) => setInterpretation(e.target.value)}
                rows={4}
                style={{ width: '100%', boxSizing: 'border-box', padding: '12px', border: `1px solid ${design.colors.border}`, borderRadius: design.borderRadius.md, fontSize: '13px', resize: 'vertical', fontFamily: design.fonts.ui }}
              />
            ) : (
              <div style={{ fontSize: '13px', lineHeight: 1.6, padding: '12px', background: design.colors.surface, borderRadius: '4px', borderLeft: `3px solid ${design.colors.primary}` }}>
                {report.interpretation ? report.interpretation.split('\n').map((line:string, i:number) => <React.Fragment key={i}>{line}<br/></React.Fragment>) : 'No remarks.'}
              </div>
            )}
          </div>

          <div style={{ marginTop: '60px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
            <div style={{ fontSize: '11px', color: design.colors.textMuted }}>
              <div style={{ fontFamily: design.fonts.mono, marginBottom: '4px' }}>TOKEN: {report.reportQrToken || 'N/A'}</div>
              Scan QR or verify token online.
            </div>
            <div style={{ textAlign: 'right' }}>
              {isApproved ? (
                <>
                  <div style={{ fontFamily: "'Georgia', serif", fontStyle: 'italic', fontSize: '20px', color: design.colors.primary, marginBottom: '4px' }}>
                    {currentUser?.role === 'PATHOLOGIST' ? currentUser.name : 'Dr. Consultant Pathologist'}
                  </div>
                  <div style={{ width: '150px', borderBottom: `1px solid ${design.colors.border}`, margin: '8px 0 8px auto' }} />
                  <div style={{ fontSize: '11px', color: design.colors.textMuted }}>Consultant Pathologist</div>
                  <div style={{ display: 'inline-block', padding: '4px 8px', background: '#ECFDF5', color: '#065F46', fontSize: '10px', fontWeight: 'bold', borderRadius: '4px', marginTop: '8px', border: '1px solid #A7F3D0' }}>ELECTRONICALLY APPROVED</div>
                </>
              ) : (
                <>
                  <div style={{ color: design.colors.danger, fontWeight: 'bold', fontSize: '14px' }}>NOT APPROVED</div>
                  <div style={{ fontSize: '11px', color: design.colors.textMuted }}>Pending Pathologist Review</div>
                </>
              )}
            </div>
          </div>

        </div>
      </div>

      {/* STICKY BOTTOM ACTION BAR (Review Mode only) */}
      {isReviewMode && (
        <div className="no-print" style={{ position: 'fixed', bottom: 0, left: '240px', right: 0, padding: '16px 32px', background: 'rgba(253, 252, 250, 0.95)', borderTop: `1px solid ${design.colors.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 50, backdropFilter: 'blur(8px)' }}>
          <div style={{ fontSize: '14px', fontWeight: 500, color: design.colors.textMuted }}>
            Reviewing report for <span style={{ color: design.colors.text }}>{patient.name}</span>
          </div>
          <div style={{ display: 'flex', gap: '12px' }}>
            <button 
              onClick={() => setShowRejectModal(true)} 
              style={{ padding: '12px 24px', background: design.colors.white, color: design.colors.danger, border: `1px solid ${design.colors.danger}`, borderRadius: design.borderRadius.md, cursor: 'pointer', fontWeight: 600, fontSize: '14px' }}
            >
              Send Back for Correction
            </button>
            <button 
              onClick={handleApprove} 
              style={{ padding: '12px 32px', background: design.colors.successSolid, color: design.colors.white, border: 'none', borderRadius: design.borderRadius.md, cursor: 'pointer', fontWeight: 600, fontSize: '14px' }}
            >
              Approve Report
            </button>
          </div>
        </div>
      )}

      {showRejectModal && (
        <RejectionModal 
          reportId={report.id} 
          onClose={() => setShowRejectModal(false)}
          onReject={handleReject} 
        />
      )}
    </div>
  );
};
