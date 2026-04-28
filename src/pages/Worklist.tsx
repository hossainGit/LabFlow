import { useAppStore } from '../store/AppStore';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { design } from '../styles/design';
import { Department } from '../types';

export const Worklist = () => {
  const navigate = useNavigate();
  const { getWorklist, startTest, markSampleCollected } = useAppStore();
  const { hasPermission } = useAppStore();
  
  const [department, setDepartment] = useState('All');
  const [status, setStatus] = useState('All');
  const [dateFrom, setDateFrom] = useState(new Date().toISOString().split('T')[0]);
  const [dateTo, setDateTo] = useState(new Date().toISOString().split('T')[0]);
  const [search, setSearch] = useState('');

  const rawWorklist = getWorklist({ department: 'All', status, dateFrom, dateTo, search });
  const filteredWorklist = department === 'All' ? rawWorklist : rawWorklist.filter(vt => vt.test.department === department);

  const getDepartmentCount = (dept: string) => {
     if (dept === 'All') return rawWorklist.length;
     return rawWorklist.filter(vt => vt.test.department === dept).length;
  };

  const handleAction = (vt: any) => {
    switch (vt.status) {
      case 'PENDING':
        if (hasPermission('samples.collect')) markSampleCollected(vt.id);
        break;
      case 'SAMPLE_COLLECTED':
        if (hasPermission('results.enter')) startTest(vt.id);
        break;
      case 'IN_PROGRESS':
      case 'DRAFT':
        if (hasPermission('results.enter')) navigate(`/worklist/${vt.id}`);
        break;
      case 'UNDER_REVIEW':
        if (hasPermission('reports.approve')) navigate(`/reports/review`);
        break;
      case 'APPROVED':
      case 'DELIVERED':
        navigate(`/reports/${vt.id}`);
        break;
    }
  };

  const getStatusColor = (s: string) => {
    switch(s) {
      case 'PENDING': return { bg: '#F1F5F9', text: '#475569' };
      case 'SAMPLE_COLLECTED': return { bg: '#EFF6FF', text: '#2563EB' };
      case 'IN_PROGRESS': return { bg: '#FFFBEB', text: '#D97706' };
      case 'DRAFT': return { bg: '#FAF5FF', text: '#9333EA' };
      case 'UNDER_REVIEW': return { bg: '#FFF7ED', text: '#EA580C' };
      case 'APPROVED': return { bg: '#ECFDF5', text: '#059669' };
      case 'DELIVERED': return { bg: '#F0FDFA', text: '#0D9488' };
      default: return { bg: '#F1F5F9', text: '#475569' };
    }
  };

  const getActionLabel = (vt: any) => {
    switch (vt.status) {
      case 'PENDING': return hasPermission('samples.collect') ? 'Mark Collected' : '';
      case 'SAMPLE_COLLECTED': return hasPermission('results.enter') ? 'Start Test' : '';
      case 'IN_PROGRESS':
      case 'DRAFT': return hasPermission('results.enter') ? 'Enter Results' : '';
      case 'UNDER_REVIEW': return hasPermission('reports.approve') ? 'Review' : 'Awaiting Review';
      case 'APPROVED':
      case 'DELIVERED': return 'View Report';
      default: return '';
    }
  };

  const depts = ['All', ...Object.values(Department)];
  const statuses = ['All', 'Pending', 'Sample Collected', 'In Progress', 'Draft', 'Under Review'];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: design.spacing.lg }}>
      <div style={{ background: design.colors.white, position: 'sticky', top: 0, zIndex: 10, padding: design.spacing.md, borderRadius: design.borderRadius.md, border: `1px solid ${design.colors.border}`, display: 'flex', flexDirection: 'column', gap: design.spacing.md }}>
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', borderBottom: `1px solid ${design.colors.border}`, paddingBottom: '12px' }}>
          {depts.map(d => {
            const count = getDepartmentCount(d);
            return (
            <button key={d} onClick={() => setDepartment(d)} style={{ padding: '6px 16px', background: department === d ? design.colors.primary : 'transparent', color: department === d ? design.colors.white : design.colors.textMuted, border: `1px solid ${department === d ? design.colors.primary : design.colors.border}`, borderRadius: '20px', cursor: 'pointer', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              {d.replace('_', ' ')}
              <span style={{ background: department === d ? 'rgba(255,255,255,0.2)' : design.colors.surface, color: department === d ? 'white' : design.colors.textMuted, padding: '2px 6px', borderRadius: '10px', fontSize: '11px' }}>{count}</span>
            </button>
          )})}
        </div>
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'center' }}>
          <select value={status} onChange={(e) => setStatus(e.target.value)} style={{ padding: '8px', border: `1px solid ${design.colors.border}`, borderRadius: design.borderRadius.sm, fontSize: '13px', width: '200px' }}>
            {statuses.map(s => <option key={s} value={s.toUpperCase().replace(' ', '_') === 'ALL' ? 'All' : s.toUpperCase().replace(' ', '_')}>{s}</option>)}
          </select>
          <input type="date" value={dateFrom} onChange={e => setDateFrom(e.target.value)} style={{ padding: '7px', border: `1px solid ${design.colors.border}`, borderRadius: design.borderRadius.sm, fontSize: '13px' }} />
          <span>to</span>
          <input type="date" value={dateTo} onChange={e => setDateTo(e.target.value)} style={{ padding: '7px', border: `1px solid ${design.colors.border}`, borderRadius: design.borderRadius.sm, fontSize: '13px' }} />
          <input type="text" placeholder="Search Patient or UHID..." value={search} onChange={e => setSearch(e.target.value)} style={{ padding: '8px 12px', flex: 1, border: `1px solid ${design.colors.border}`, borderRadius: design.borderRadius.sm, fontSize: '13px' }} />
        </div>
      </div>

      <div style={{ background: design.colors.white, borderRadius: design.borderRadius.lg, border: `1px solid ${design.colors.border}`, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead style={{ background: design.colors.surface, color: design.colors.textMuted, fontSize: '12px', textTransform: 'uppercase' }}>
            <tr>
              <th style={{ padding: design.spacing.md, borderBottom: `1px solid ${design.colors.border}` }}>#</th>
              <th style={{ padding: design.spacing.md, borderBottom: `1px solid ${design.colors.border}` }}>Patient</th>
              <th style={{ padding: design.spacing.md, borderBottom: `1px solid ${design.colors.border}` }}>Test</th>
              <th style={{ padding: design.spacing.md, borderBottom: `1px solid ${design.colors.border}` }}>Ordered At</th>
              <th style={{ padding: design.spacing.md, borderBottom: `1px solid ${design.colors.border}` }}>TAT Info</th>
              <th style={{ padding: design.spacing.md, borderBottom: `1px solid ${design.colors.border}` }}>Status</th>
              <th style={{ padding: design.spacing.md, borderBottom: `1px solid ${design.colors.border}`, textAlign: 'right' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredWorklist.length === 0 ? (
              <tr><td colSpan={7} style={{ padding: design.spacing.xl, textAlign: 'center', color: design.colors.textMuted }}>No tests found in worklist.</td></tr>
            ) : filteredWorklist.map((vt: any, index: number) => {
              const sColor = getStatusColor(vt.status);
              const label = getActionLabel(vt);
              const orderTime = new Date(vt.bill.createdAt).getTime();
              const targetTime = orderTime + (vt.test.tatHours * 3600000);
              const remainingHrs = (targetTime - Date.now()) / 3600000;
              const tatColor = remainingHrs < 0 ? design.colors.danger : remainingHrs < (vt.test.tatHours * 0.5) ? design.colors.accent : design.colors.primary;

              return (
              <tr key={vt.id} style={{ borderBottom: `1px solid ${design.colors.border}`, background: index % 2 === 0 ? design.colors.white : design.colors.surface }}>
                <td style={{ padding: design.spacing.md, color: design.colors.textMuted }}>{index + 1}</td>
                <td style={{ padding: design.spacing.md }}>
                  <div style={{ fontWeight: 500 }}>{vt.patient.name}</div>
                  <div style={{ fontSize: '12px', color: design.colors.textMuted }}>{vt.patient.uhid} | {vt.patient.age}{vt.patient.ageUnit.charAt(0)}/{vt.patient.gender.charAt(0)}</div>
                </td>
                <td style={{ padding: design.spacing.md }}>
                  <div style={{ fontWeight: 500 }}>{vt.test.name}</div>
                  <div style={{ fontSize: '11px', color: design.colors.textMuted, display: 'inline-block', border: `1px solid ${design.colors.border}`, padding: '2px 4px', borderRadius: '4px', marginTop: '2px' }}>{vt.test.department}</div>
                </td>
                <td style={{ padding: design.spacing.md, color: design.colors.textMuted, fontSize: '13px' }}>
                  {new Intl.DateTimeFormat('en-BD', { dateStyle: 'short', timeStyle: 'short' }).format(new Date(vt.bill.createdAt))}
                </td>
                <td style={{ padding: design.spacing.md }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px' }}>
                     <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: tatColor }}></div>
                     <span style={{ color: tatColor, fontWeight: 500 }}>
                        {remainingHrs < 0 ? `${Math.abs(Math.round(remainingHrs))}h Overdue` : `${Math.round(remainingHrs)}h left`}
                     </span>
                  </div>
                </td>
                <td style={{ padding: design.spacing.md }}>
                  <span style={{ background: sColor.bg, color: sColor.text, padding: '4px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: 600 }}>{vt.status}</span>
                </td>
                <td style={{ padding: design.spacing.md, textAlign: 'right' }}>
                  {label && (
                    <button 
                      onClick={() => handleAction(vt)}
                      disabled={label === 'Awaiting Review'}
                      style={{ 
                         padding: '6px 12px', background: label === 'Awaiting Review' ? 'transparent' : design.colors.white, 
                         color: label === 'Awaiting Review' ? design.colors.textMuted : design.colors.primary, 
                         border: `1px solid ${label === 'Awaiting Review' ? 'transparent' : design.colors.border}`, 
                         borderRadius: design.borderRadius.sm, cursor: label === 'Awaiting Review' ? 'not-allowed' : 'pointer', fontSize: '12px', fontWeight: 500 
                      }}
                    >
                      {label}
                    </button>
                  )}
                </td>
              </tr>
            )})}
          </tbody>
        </table>
      </div>
    </div>
  );
};
