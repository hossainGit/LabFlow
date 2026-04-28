import { useAppStore } from '../store/AppStore';
import React, { useState } from 'react';
import { design } from '../styles/design';
import { useNavigate } from 'react-router-dom';
import { generateReportPDF } from '../utils/pdfGenerator';
import { mockLabs } from '../data/mockData';

export const DoctorPortal = () => {
  const { currentUser, hasPermission } = useAppStore();
  const { reports, getWorklist } = useAppStore();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<'ALL' | 'PENDING' | 'COMPLETED'>('ALL');

  if (!hasPermission('doctor.view')) {
    return <div style={{ padding: design.spacing.xl, textAlign: 'center' }}>Access Denied</div>;
  }

  // Doctor ID simulation (assuming user ID is mapable or just use a mock matched ID)
  // For mock purposes, assuming we match all if they are doc
  const targetDoctorId = currentUser?.doctorId || 'doc-1'; 

  // Get all reports & worklists
  const allWorklist = getWorklist({ department: 'All', status: 'All', dateFrom: '', dateTo: '', search: '' });
  
  // Filter for this doctor's patients
  const doctorWorklist = allWorklist.filter(vt => vt.bill.referringDoctorId === targetDoctorId || !vt.bill.referringDoctorId); // If none, show if doctor portal is generic or properly mapped. Let's just show all for demo if not strictly mapped. Let's map strict.
  
  // Actually the task says "filter all bills and reports where referringDoctorId matches currentUser's linked doctorId"
  const docWorklistStrict = allWorklist.filter(vt => vt.bill.referringDoctorId === targetDoctorId);
  const docPatients = Array.from(new Set(docWorklistStrict.map(vt => vt.patient.id))).map(id => docWorklistStrict.find(v => v.patient.id === id)?.patient);

  const pendingReports = docWorklistStrict.filter(vt => vt.status !== 'DELIVERED' && vt.status !== 'APPROVED');
  const completedReports = docWorklistStrict.filter(vt => vt.status === 'DELIVERED' || vt.status === 'APPROVED');
  
  const allReportsData = reports;

  const handleDownload = (vtObj: any) => {
    const report = allReportsData.find(r => r.visitTestId === vtObj.id);
    if (!report) return alert("Report data not found");
    generateReportPDF(report, vtObj.patient, vtObj.test, mockLabs[0], currentUser!);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: design.spacing.xl, padding: design.spacing.xl, maxWidth: '1280px', margin: '0 auto' }}>
      
      {/* HEADER */}
      <div style={{ background: design.colors.white, border: `1px solid ${design.colors.border}`, borderRadius: design.borderRadius.lg, padding: design.spacing.xl }}>
        <h1 style={{ fontSize: '24px', margin: '0 0 8px', fontWeight: 600 }}>Welcome, {currentUser?.name}</h1>
        <div style={{ color: design.colors.textMuted, fontSize: '14px' }}>General Physician &bull; City Hospital</div>
      </div>

      {/* STATS */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: design.spacing.lg }}>
        <div style={{ background: design.colors.surface, border: `1px solid ${design.colors.border}`, borderRadius: design.borderRadius.lg, padding: '16px 20px' }}>
          <div style={{ fontSize: '11px', color: design.colors.textMuted, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '8px', fontWeight: 500 }}>Total Referred Patients</div>
          <div style={{ fontSize: '28px', fontWeight: 600, color: design.colors.text }}>{docPatients.length}</div>
        </div>
        <div style={{ background: design.colors.surface, border: `1px solid ${design.colors.border}`, borderRadius: design.borderRadius.lg, padding: '16px 20px' }}>
          <div style={{ fontSize: '11px', color: design.colors.warningText, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '8px', fontWeight: 500 }}>Pending Reports</div>
          <div style={{ fontSize: '28px', fontWeight: 600, color: design.colors.warningText }}>{pendingReports.length}</div>
        </div>
        <div style={{ background: design.colors.surface, border: `1px solid ${design.colors.border}`, borderRadius: design.borderRadius.lg, padding: '16px 20px' }}>
          <div style={{ fontSize: '11px', color: design.colors.successText, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '8px', fontWeight: 500 }}>Completed This Month</div>
          <div style={{ fontSize: '28px', fontWeight: 600, color: design.colors.successText }}>{completedReports.length}</div>
        </div>
      </div>

      {/* TABS */}
      <div style={{ display: 'flex', gap: '16px', borderBottom: `1px solid ${design.colors.border}` }}>
        <button onClick={() => setActiveTab('ALL')} style={{ padding: '12px 16px', background: 'none', border: 'none', borderBottom: activeTab === 'ALL' ? `2px solid ${design.colors.primary}` : '2px solid transparent', color: activeTab === 'ALL' ? design.colors.primary : design.colors.textMuted, fontWeight: 500, cursor: 'pointer', fontSize: '14px' }}>All Patients</button>
        <button onClick={() => setActiveTab('PENDING')} style={{ padding: '12px 16px', background: 'none', border: 'none', borderBottom: activeTab === 'PENDING' ? `2px solid ${design.colors.primary}` : '2px solid transparent', color: activeTab === 'PENDING' ? design.colors.primary : design.colors.textMuted, fontWeight: 500, cursor: 'pointer', fontSize: '14px' }}>Pending Reports ({pendingReports.length})</button>
        <button onClick={() => setActiveTab('COMPLETED')} style={{ padding: '12px 16px', background: 'none', border: 'none', borderBottom: activeTab === 'COMPLETED' ? `2px solid ${design.colors.primary}` : '2px solid transparent', color: activeTab === 'COMPLETED' ? design.colors.primary : design.colors.textMuted, fontWeight: 500, cursor: 'pointer', fontSize: '14px' }}>Completed Reports ({completedReports.length})</button>
      </div>

      {/* CONTENT */}
      <div style={{ background: design.colors.white, border: `1px solid ${design.colors.border}`, borderRadius: design.borderRadius.lg, overflow: 'hidden' }}>
        
        {activeTab === 'ALL' && (
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '13px' }}>
            <thead style={{ background: design.colors.surface, textTransform: 'uppercase', fontSize: '11px', color: design.colors.textMuted }}>
              <tr>
                <th style={{ padding: '12px 16px', borderBottom: `1px solid ${design.colors.border}` }}>Patient Name</th>
                <th style={{ padding: '12px 16px', borderBottom: `1px solid ${design.colors.border}` }}>Age/Gender</th>
                <th style={{ padding: '12px 16px', borderBottom: `1px solid ${design.colors.border}` }}>Tests Ordered</th>
                <th style={{ padding: '12px 16px', borderBottom: `1px solid ${design.colors.border}` }}>Date</th>
              </tr>
            </thead>
            <tbody>
              {docPatients.map(p => {
                if (!p) return null;
                const pTests = docWorklistStrict.filter(v => v.patient.id === p.id);
                return (
                  <tr key={p.id} style={{ borderBottom: `1px solid ${design.colors.border}`, background: design.colors.white }}>
                    <td style={{ padding: '16px', fontWeight: 500 }}>
                      {p.name}<br/>
                      <span style={{ fontSize: '11px', color: design.colors.textMuted, fontFamily: design.fonts.mono }}>{p.uhid}</span>
                    </td>
                    <td style={{ padding: '16px' }}>{p.age} {p.ageUnit} / {p.gender}</td>
                    <td style={{ padding: '16px' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        {pTests.map(vt => (
                          <div key={vt.id} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{ fontSize: '13px' }}>{vt.test.name}</span>
                            <span style={{ fontSize: '10px', padding: '2px 6px', background: design.colors.surface, borderRadius: '4px', border: `1px solid ${design.colors.border}` }}>{vt.status}</span>
                          </div>
                        ))}
                      </div>
                    </td>
                    <td style={{ padding: '16px', color: design.colors.textMuted }}>{new Intl.DateTimeFormat('en-BD', { dateStyle: 'medium' }).format(new Date(pTests[0]?.bill.createdAt))}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}

        {(activeTab === 'PENDING' || activeTab === 'COMPLETED') && (
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '13px' }}>
            <thead style={{ background: design.colors.surface, textTransform: 'uppercase', fontSize: '11px', color: design.colors.textMuted }}>
              <tr>
                <th style={{ padding: '12px 16px', borderBottom: `1px solid ${design.colors.border}` }}>Patient Details</th>
                <th style={{ padding: '12px 16px', borderBottom: `1px solid ${design.colors.border}` }}>Test Name</th>
                <th style={{ padding: '12px 16px', borderBottom: `1px solid ${design.colors.border}` }}>Status</th>
                <th style={{ padding: '12px 16px', borderBottom: `1px solid ${design.colors.border}` }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {(activeTab === 'PENDING' ? pendingReports : completedReports).map(vt => (
                <tr key={vt.id} style={{ borderBottom: `1px solid ${design.colors.border}`, background: design.colors.white }}>
                  <td style={{ padding: '16px', fontWeight: 500 }}>
                    {vt.patient.name}<br/>
                    <span style={{ fontSize: '11px', color: design.colors.textMuted, fontFamily: design.fonts.mono }}>{vt.patient.uhid}</span>
                  </td>
                  <td style={{ padding: '16px', fontWeight: 500 }}>
                    {vt.test.name}<br/>
                    <span style={{ fontSize: '11px', color: design.colors.textMuted }}>{new Intl.DateTimeFormat('en-BD', { dateStyle: 'medium' }).format(new Date(vt.bill.createdAt))}</span>
                  </td>
                  <td style={{ padding: '16px' }}>
                    <span style={{ fontSize: '11px', padding: '4px 8px', background: design.colors.surface, borderRadius: '4px', border: `1px solid ${design.colors.border}`, fontWeight: 500 }}>
                      {vt.status.replace('_', ' ')}
                    </span>
                  </td>
                  <td style={{ padding: '16px' }}>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      {activeTab === 'COMPLETED' ? (
                        <>
                          <button 
                            onClick={() => {
                              const rep = allReportsData.find(r => r.visitTestId === vt.id);
                              if (rep) navigate(`/reports/${rep.id}`);
                            }}
                            style={{ padding: '6px 12px', background: 'transparent', border: `1px solid ${design.colors.border}`, borderRadius: design.borderRadius.sm, cursor: 'pointer', fontSize: '12px', fontWeight: 500 }}
                          >
                            View Report
                          </button>
                          <button 
                            onClick={() => handleDownload(vt)}
                            style={{ padding: '6px 12px', background: design.colors.surface, border: `1px solid ${design.colors.border}`, borderRadius: design.borderRadius.sm, cursor: 'pointer', fontSize: '12px', fontWeight: 500 }}
                          >
                            Download PDF
                          </button>
                        </>
                      ) : (
                        <span style={{ color: design.colors.textMuted, fontSize: '12px' }}>Awaiting Processing</span>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

      </div>
    </div>
  );
};
