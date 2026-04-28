import { useAppStore } from '../store/AppStore';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { design } from '../styles/design';

export const ReviewQueue = () => {
  const { hasPermission } = useAppStore();
  const navigate = useNavigate();
  const { reports, getWorklist } = useAppStore();
  
  const [filterDept, setFilterDept] = useState('All');
  const [search, setSearch] = useState('');

  // Protect route loosely
  if (!hasPermission('reports.approve')) {
    return <div style={{ padding: design.spacing.xl, textAlign: 'center' }}>Access Denied</div>;
  }

  // Get all reports that are UNDER_REVIEW
  const allReports = reports.filter(r => r.status === 'UNDER_REVIEW');
  
  // We need to map them to worklist objects to get patient/test info
  // Let's get the worklist to resolve visitTestId
  const allWorklist = getWorklist({ department: 'All', status: 'All', dateFrom: '', dateTo: '', search: '' });

  // Map to queue items
  const queueItems = allReports.map(report => {
    const vtObj = allWorklist.find(vt => vt.id === report.visitTestId);
    if (!vtObj) return null;

    // Check for critical flags
    let criticalCount = 0;
    vtObj.test.parameters.forEach(p => {
      const val = report.results?.[p.id];
      if (val !== undefined && val !== '' && p.type === 'NUMERIC') {
        const numVal = Number(val);
        const isCritLow = p.minNormal !== undefined && numVal < p.minNormal * 0.8;
        const isCritHigh = p.maxNormal !== undefined && numVal > p.maxNormal * 1.2;
        if (isCritLow || isCritHigh) criticalCount++;
      }
    });

    return {
      report,
      vtObj,
      criticalCount,
      tatDeadline: new Date(new Date(vtObj.bill.createdAt).getTime() + (vtObj.test.tatHours * 3600000))
    };
  }).filter(Boolean) as any[];

  // Apply filters
  const filteredItems = queueItems.filter(item => {
    if (filterDept !== 'All' && item.vtObj.test.department !== filterDept) return false;
    if (search && !item.vtObj.patient.name.toLowerCase().includes(search.toLowerCase()) && !item.vtObj.patient.uhid.includes(search)) return false;
    return true;
  });

  // Sort: critical > tat
  filteredItems.sort((a, b) => {
    if (a.criticalCount > 0 && b.criticalCount === 0) return -1;
    if (b.criticalCount > 0 && a.criticalCount === 0) return 1;
    return a.tatDeadline.getTime() - b.tatDeadline.getTime();
  });

  const awaitingCount = queueItems.length;
  // Mock value for "Reviewed Today"
  const reviewedToday = 14; 
  const totalCritical = queueItems.filter(i => i.criticalCount > 0).length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: design.spacing.xl, padding: design.spacing.xl, maxWidth: '1280px', margin: '0 auto' }}>
      
      {/* STAT BAR */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: design.spacing.lg }}>
        <div style={{ background: design.colors.surface, border: `1px solid ${design.colors.border}`, borderRadius: design.borderRadius.lg, padding: '16px 20px' }}>
          <div style={{ fontSize: '11px', color: design.colors.textMuted, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '8px', fontWeight: 500 }}>Awaiting Review</div>
          <div style={{ fontSize: '28px', fontWeight: 600, color: design.colors.text }}>{awaitingCount}</div>
        </div>
        <div style={{ background: design.colors.surface, border: `1px solid ${design.colors.border}`, borderRadius: design.borderRadius.lg, padding: '16px 20px' }}>
          <div style={{ fontSize: '11px', color: design.colors.textMuted, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '8px', fontWeight: 500 }}>Reviewed Today</div>
          <div style={{ fontSize: '28px', fontWeight: 600, color: design.colors.text }}>{reviewedToday}</div>
        </div>
        <div style={{ background: design.colors.surface, border: `1px solid ${design.colors.border}`, borderRadius: design.borderRadius.lg, padding: '16px 20px' }}>
          <div style={{ fontSize: '11px', color: design.colors.textMuted, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '8px', fontWeight: 500 }}>Avg. Review Time</div>
          <div style={{ fontSize: '28px', fontWeight: 600, color: design.colors.text }}>18 min</div>
        </div>
        <div style={{ background: design.colors.surface, border: `1px solid ${design.colors.border}`, borderRadius: design.borderRadius.lg, padding: '16px 20px' }}>
          <div style={{ fontSize: '11px', color: design.colors.textMuted, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '8px', fontWeight: 500 }}>Critical Flags</div>
          <div style={{ fontSize: '28px', fontWeight: 600, color: design.colors.danger }}>{totalCritical}</div>
        </div>
      </div>

      {/* FILTER ROW */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: '8px' }}>
          {['All', 'BIOCHEMISTRY', 'HAEMATOLOGY', 'SEROLOGY', 'MICROBIOLOGY'].map(dept => (
            <button
              key={dept}
              onClick={() => setFilterDept(dept)}
              style={{
                padding: '8px 16px',
                background: filterDept === dept ? design.colors.primary : design.colors.white,
                color: filterDept === dept ? design.colors.white : design.colors.text,
                border: `1px solid ${filterDept === dept ? design.colors.primary : design.colors.border}`,
                borderRadius: design.borderRadius.full,
                cursor: 'pointer',
                fontSize: '13px',
                fontWeight: 500
              }}
            >
              {dept === 'All' ? 'All Departments' : dept}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <input
            type="text"
            placeholder="Search patient or UHID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ width: '240px', padding: '8px 12px', border: `1px solid ${design.colors.border}`, borderRadius: design.borderRadius.md, fontSize: '14px' }}
          />
        </div>
      </div>

      {/* QUEUE LIST */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: design.spacing.lg }}>
        {filteredItems.length === 0 ? (
          <div style={{ padding: '60px 0', textAlign: 'center', color: design.colors.textMuted, background: design.colors.white, border: `1px dashed ${design.colors.border}`, borderRadius: design.borderRadius.lg }}>
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" style={{ marginBottom: '16px', color: design.colors.border }}>
              <path d="M9 5H7a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2V7a2 2 0 0 0 -2 -2h-2" />
              <rect x="9" y="3" width="6" height="4" rx="2" />
              <path d="M9 14h.01" />
              <path d="M15 14h.01" />
              <path d="M12 14h.01" />
            </svg>
            <div style={{ fontSize: '16px', fontWeight: 500, color: design.colors.text }}>Queue is clear</div>
            <div style={{ fontSize: '14px', marginTop: '4px' }}>No reports awaiting review</div>
          </div>
        ) : (
          filteredItems.map(item => (
            <div key={item.report.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: design.colors.white, border: `1px solid ${design.colors.border}`, borderRadius: design.borderRadius.lg, padding: design.spacing.lg }}>
              <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: design.colors.surface, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px', fontWeight: 'bold', color: design.colors.textMuted }}>
                  {item.vtObj.patient.name.charAt(0)}
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '16px' }}>{item.vtObj.patient.name}</div>
                  <div style={{ fontSize: '13px', color: design.colors.textMuted, marginTop: '2px' }}>
                    <span style={{ fontFamily: design.fonts.mono }}>{item.vtObj.patient.uhid}</span> &bull; {item.vtObj.patient.age} {item.vtObj.patient.ageUnit.charAt(0)} / {item.vtObj.patient.gender.charAt(0)}
                  </div>
                </div>
              </div>
              
              <div style={{ flex: 1, padding: '0 32px' }}>
                <div style={{ fontWeight: 500, fontSize: '15px' }}>{item.vtObj.test.name}</div>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginTop: '4px' }}>
                  <span style={{ fontSize: '12px', padding: '2px 8px', background: design.colors.surface, borderRadius: design.borderRadius.sm, color: design.colors.textMuted, border: `1px solid ${design.colors.border}` }}>
                    {item.vtObj.test.department}
                  </span>
                  {item.criticalCount > 0 && (
                    <span style={{ fontSize: '12px', padding: '2px 8px', background: '#FFFBEB', color: '#92400E', border: '1px solid #FCD34D', borderRadius: design.borderRadius.sm, fontWeight: 600 }}>
                      {item.criticalCount} Abnormal
                    </span>
                  )}
                </div>
              </div>
              
              <div style={{ textAlign: 'right', paddingRight: '24px' }}>
                <div style={{ fontSize: '13px', color: design.colors.textMuted }}>TAT Deadline</div>
                <div style={{ fontSize: '14px', fontWeight: 500, color: item.tatDeadline.getTime() < Date.now() ? design.colors.danger : design.colors.text }}>
                  {new Intl.DateTimeFormat('en-BD', { dateStyle: 'short', timeStyle: 'short' }).format(item.tatDeadline)}
                </div>
              </div>
              
              <button 
                onClick={() => navigate(`/reports/${item.report.id}`)}
                style={{ padding: '8px 24px', background: design.colors.primary, color: design.colors.white, border: 'none', borderRadius: design.borderRadius.md, cursor: 'pointer', fontWeight: 500, fontSize: '14px' }}
              >
                Review
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
