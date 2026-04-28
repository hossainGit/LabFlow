import { useAppStore } from '../store/AppStore';
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { mockDoctors, mockReports, mockTests } from '../data/mockData';
import { design } from '../styles/design';

export const PatientDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getPatientById, getPatientVisits } = useAppStore();
  const patient = getPatientById(id!);
  const visits = getPatientVisits(id!);
  const [activeTab, setActiveTab] = useState<'VISITS'|'REPORTS'>('VISITS');

  if (!patient) return <div>Patient not found</div>;

  const doctorName = mockDoctors.find(d => d.id === patient.referringDoctorId)?.name || 'Self';
  const reports = mockReports.filter(r => r.patientId === id);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: design.spacing.lg }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ display: 'flex', gap: design.spacing.lg, alignItems: 'center' }}>
          <div style={{ width: '64px', height: '64px', borderRadius: '50%', backgroundColor: design.colors.border, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', fontWeight: 'bold', color: design.colors.textMuted }}>
            {patient.name.charAt(0)}
          </div>
          <div>
            <h2 style={{ margin: '0 0 4px', fontSize: '24px' }}>{patient.name}</h2>
            <div style={{ color: design.colors.textMuted, fontSize: '14px', display: 'flex', gap: '16px' }}>
              <span><strong style={{ color: design.colors.text }}>UHID:</strong> {patient.uhid}</span>
              <span>{patient.age} {patient.ageUnit.toLowerCase()} / {patient.gender}</span>
              <span><strong style={{ color: design.colors.text }}>Phone:</strong> {patient.phone}</span>
              <span><strong style={{ color: design.colors.text }}>Ref. Doctor:</strong> {doctorName}</span>
            </div>
          </div>
        </div>
        <button onClick={() => navigate(`/billing/new?patientId=${patient.id}`)} style={{ padding: '8px 16px', background: design.colors.primary, color: design.colors.white, border: 'none', borderRadius: design.borderRadius.md, cursor: 'pointer' }}>
          + New Bill
        </button>
      </div>

      <div style={{ background: design.colors.white, borderRadius: design.borderRadius.lg, border: `1px solid ${design.colors.border}`, overflow: 'hidden' }}>
        <div style={{ display: 'flex', borderBottom: `1px solid ${design.colors.border}`, background: design.colors.surface }}>
          <div onClick={() => setActiveTab('VISITS')} style={{ padding: '12px 24px', cursor: 'pointer', fontWeight: 500, color: activeTab === 'VISITS' ? design.colors.primary : design.colors.textMuted, borderBottom: activeTab === 'VISITS' ? `2px solid ${design.colors.primary}` : '2px solid transparent' }}>
            Visits & Bills ({visits.length})
          </div>
          <div onClick={() => setActiveTab('REPORTS')} style={{ padding: '12px 24px', cursor: 'pointer', fontWeight: 500, color: activeTab === 'REPORTS' ? design.colors.primary : design.colors.textMuted, borderBottom: activeTab === 'REPORTS' ? `2px solid ${design.colors.primary}` : '2px solid transparent' }}>
            Reports ({reports.length})
          </div>
        </div>

        <div style={{ padding: 0 }}>
          {activeTab === 'VISITS' && (
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead style={{ color: design.colors.textMuted, fontSize: '12px', textTransform: 'uppercase' }}>
                <tr>
                  <th style={{ padding: design.spacing.md, borderBottom: `1px solid ${design.colors.border}` }}>Bill No.</th>
                  <th style={{ padding: design.spacing.md, borderBottom: `1px solid ${design.colors.border}` }}>Date</th>
                  <th style={{ padding: design.spacing.md, borderBottom: `1px solid ${design.colors.border}` }}>Tests</th>
                  <th style={{ padding: design.spacing.md, borderBottom: `1px solid ${design.colors.border}` }}>Total</th>
                  <th style={{ padding: design.spacing.md, borderBottom: `1px solid ${design.colors.border}` }}>Paid</th>
                  <th style={{ padding: design.spacing.md, borderBottom: `1px solid ${design.colors.border}` }}>Status</th>
                  <th style={{ padding: design.spacing.md, borderBottom: `1px solid ${design.colors.border}` }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {visits.sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).map((v: any) => (
                  <tr key={v.id} style={{ borderBottom: `1px solid ${design.colors.border}` }}>
                    <td style={{ padding: design.spacing.md, fontWeight: 500 }}>{v.billNumber}</td>
                    <td style={{ padding: design.spacing.md, color: design.colors.textMuted }}>{new Intl.DateTimeFormat('en-BD', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(v.createdAt))}</td>
                    <td style={{ padding: design.spacing.md }}>{v.visitTests.length} tests</td>
                    <td style={{ padding: design.spacing.md }}>BDT {v.totalAmount.toLocaleString()}</td>
                    <td style={{ padding: design.spacing.md }}>BDT {v.paidAmount.toLocaleString()}</td>
                    <td style={{ padding: design.spacing.md }}><span style={{ padding: '4px 8px', borderRadius: '4px', fontSize: '12px', background: v.status === 'PAID' ? '#DCFCE7' : '#FEF3C7', color: v.status === 'PAID' ? '#166534' : '#92400E', fontWeight: 500 }}>{v.status}</span></td>
                    <td style={{ padding: design.spacing.md }}><button onClick={() => navigate(`/billing/${v.id}`)} style={{ background: 'transparent', border: 'none', color: design.colors.primary, cursor: 'pointer', textDecoration: 'underline' }}>View Bill</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          {activeTab === 'REPORTS' && (
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead style={{ color: design.colors.textMuted, fontSize: '12px', textTransform: 'uppercase' }}>
                <tr>
                  <th style={{ padding: design.spacing.md, borderBottom: `1px solid ${design.colors.border}` }}>Date</th>
                  <th style={{ padding: design.spacing.md, borderBottom: `1px solid ${design.colors.border}` }}>Test Name</th>
                  <th style={{ padding: design.spacing.md, borderBottom: `1px solid ${design.colors.border}` }}>Department</th>
                  <th style={{ padding: design.spacing.md, borderBottom: `1px solid ${design.colors.border}` }}>Status</th>
                  <th style={{ padding: design.spacing.md, borderBottom: `1px solid ${design.colors.border}` }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {reports.sort((a,b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).map(r => {
                  const bill = visits.find((v: any) => v.visitTests.some((vt: any) => vt.id === r.visitTestId));
                  const visitTest = bill?.visitTests.find((vt: any) => vt.id === r.visitTestId);
                  const test = mockTests.find(t => t.id === visitTest?.testId);
                  
                  return (
                  <tr key={r.id} style={{ borderBottom: `1px solid ${design.colors.border}` }}>
                    <td style={{ padding: design.spacing.md, color: design.colors.textMuted }}>{new Intl.DateTimeFormat('en-BD', { dateStyle: 'medium' }).format(new Date(r.createdAt))}</td>
                    <td style={{ padding: design.spacing.md, fontWeight: 500 }}>{test?.name || '-'}</td>
                    <td style={{ padding: design.spacing.md, color: design.colors.textMuted }}>{test?.department || '-'}</td>
                    <td style={{ padding: design.spacing.md }}><span style={{ padding: '4px 8px', borderRadius: '4px', fontSize: '12px', background: r.status === 'DELIVERED' ? '#DCFCE7' : r.status === 'APPROVED' ? '#DBEAFE' : '#F3F4F6', color: r.status === 'DELIVERED' ? '#166534' : r.status === 'APPROVED' ? '#1E40AF' : '#374151', fontWeight: 500 }}>{r.status}</span></td>
                    <td style={{ padding: design.spacing.md }}><button onClick={() => navigate(`/reports/${r.id}`)} style={{ background: 'transparent', border: 'none', color: design.colors.primary, cursor: 'pointer', textDecoration: 'underline' }}>View Report</button></td>
                  </tr>
                )})}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};
