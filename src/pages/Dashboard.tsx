import React, { useState, useEffect } from 'react';
import { useAppStore } from '../store/AppStore';
import { design } from '../styles/design';
import { BillStatus, ReportStatus, TestStatus } from '../types';
import { useNavigate } from 'react-router-dom';
import { Users, FilePlus, ClipboardList, Eye, Plus, UserPlus } from 'lucide-react';
import { mockTests } from '../data/mockData';

export const Dashboard = () => {
  const { currentUser, patients, bills, reports, getDailyTotal, hasPermission } = useAppStore();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = 'LabFlow — Dashboard';
    const t = setTimeout(() => setLoading(false), 300);
    return () => clearTimeout(t);
  }, []);

  if (loading) {
    return (
      <div style={{ padding: design.spacing.xl, display: 'flex', flexDirection: 'column', gap: design.spacing.lg }}>
        <div style={{ height: '40px', width: '200px', background: design.colors.border, borderRadius: design.borderRadius.md, animation: 'pulse 1.5s infinite' }} />
        <div style={{ display: 'flex', gap: design.spacing.lg }}>
          {[1,2,3,4].map(i => <div key={i} style={{ height: '100px', flex: 1, background: design.colors.border, borderRadius: design.borderRadius.md, animation: 'pulse 1.5s infinite' }} />)}
        </div>
      </div>
    );
  }

  const todayStr = new Date().toDateString();
  const todaysPatients = patients.length; // Mock data is limited, assume all are recent
  const todaysRevenue = getDailyTotal(new Date().toISOString());
  
  const pendingTests = bills.flatMap((b: any) => b.visitTests).filter((vt: any) => vt.status === TestStatus.PENDING).length;
  const reportsDelivered = reports.filter((r: any) => r.status === ReportStatus.DELIVERED).length;

  const quickActions = [
    { label: 'Register Patient', icon: UserPlus, path: '/patients/new', perm: 'patients.register' },
    { label: 'New Bill', icon: FilePlus, path: '/billing/new', perm: 'bills.create' },
    { label: 'View Worklist', icon: ClipboardList, path: '/worklist', perm: 'worklist.view' },
    { label: 'Review Reports', icon: Eye, path: '/review-queue', perm: 'reports.approve' },
  ];

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ marginBottom: design.spacing.xl, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ fontSize: '24px', margin: '0 0 8px 0', color: design.colors.text }}>Welcome back, {currentUser?.name}</h2>
          <p style={{ color: design.colors.textMuted, margin: 0 }}>Here is what's happening at your lab today.</p>
        </div>
        <div style={{ display: 'flex', gap: design.spacing.sm }}>
          {quickActions.filter(a => hasPermission(a.perm)).map(action => (
            <button key={action.label} onClick={() => navigate(action.path)} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', background: design.colors.white, border: `1px solid ${design.colors.border}`, borderRadius: design.borderRadius.md, cursor: 'pointer', fontFamily: design.fonts.ui, fontSize: '13px', fontWeight: 500 }}>
              <action.icon size={16} color={design.colors.primary} />
              {action.label}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: design.spacing.lg, marginBottom: design.spacing.xl }}>
        <div style={{ background: design.colors.white, padding: design.spacing.lg, borderRadius: design.borderRadius.lg, border: `1px solid ${design.colors.border}` }}>
          <div style={{ color: design.colors.textMuted, fontSize: '12px', textTransform: 'uppercase', marginBottom: '8px' }}>Today's Patients</div>
          <div style={{ fontSize: '32px', fontWeight: 600, color: design.colors.text }}>{todaysPatients}</div>
        </div>
        <div style={{ background: design.colors.white, padding: design.spacing.lg, borderRadius: design.borderRadius.lg, border: `1px solid ${design.colors.border}` }}>
          <div style={{ color: design.colors.textMuted, fontSize: '12px', textTransform: 'uppercase', marginBottom: '8px' }}>Today's Revenue</div>
          <div style={{ fontSize: '32px', fontWeight: 600, color: design.colors.text }}>৳ {todaysRevenue.toLocaleString()}</div>
        </div>
        <div style={{ background: design.colors.white, padding: design.spacing.lg, borderRadius: design.borderRadius.lg, border: `1px solid ${design.colors.border}`, cursor: 'pointer' }} onClick={() => navigate('/worklist')}>
          <div style={{ color: design.colors.textMuted, fontSize: '12px', textTransform: 'uppercase', marginBottom: '8px' }}>Pending Tests</div>
          <div style={{ fontSize: '32px', fontWeight: 600, color: design.colors.warningSolid }}>{pendingTests}</div>
        </div>
        <div style={{ background: design.colors.white, padding: design.spacing.lg, borderRadius: design.borderRadius.lg, border: `1px solid ${design.colors.border}` }}>
          <div style={{ color: design.colors.textMuted, fontSize: '12px', textTransform: 'uppercase', marginBottom: '8px' }}>Reports Delivered</div>
          <div style={{ fontSize: '32px', fontWeight: 600, color: design.colors.successSolid }}>{reportsDelivered}</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: design.spacing.lg }}>
        {/* Recent Bills */}
        <div style={{ background: design.colors.white, borderRadius: design.borderRadius.md, border: `1px solid ${design.colors.border}`, overflow: 'hidden' }}>
          <div style={{ padding: design.spacing.md, borderBottom: `1px solid ${design.colors.border}`, fontWeight: 600, backgroundColor: design.colors.surface }}>
            Recent Bills
          </div>
          <div>
            {bills.slice(-5).reverse().map((b: any) => {
              const pat = patients.find((p: any) => p.id === b.patientId);
              return (
                <div key={b.id} onClick={() => navigate(`/billing/${b.id}`)} style={{ padding: design.spacing.md, borderBottom: `1px solid ${design.colors.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}>
                  <div>
                    <div style={{ fontWeight: 500, color: design.colors.text }}>{pat?.name}</div>
                    <div style={{ fontFamily: design.fonts.mono, fontSize: '12px', color: design.colors.textMuted }}>{b.billNumber}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontWeight: 500 }}>৳ {b.totalAmount}</div>
                    <div style={{ fontSize: '11px', color: b.status === BillStatus.PAID ? design.colors.successSolid : design.colors.warningSolid }}>{b.status}</div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Urgent Worklist */}
        <div style={{ background: design.colors.white, borderRadius: design.borderRadius.md, border: `1px solid ${design.colors.border}`, overflow: 'hidden' }}>
          <div style={{ padding: design.spacing.md, borderBottom: `1px solid ${design.colors.border}`, fontWeight: 600, backgroundColor: design.colors.surface }}>
             Urgent Tests (Worklist)
          </div>
          <div>
            {bills.flatMap((b:any) => b.visitTests).filter((vt:any) => vt.status === TestStatus.PENDING).slice(0, 5).map((vt:any) => {
              const test = mockTests.find((t:any) => t.id === vt.testId);
              return (
                <div key={vt.id} style={{ padding: design.spacing.md, borderBottom: `1px solid ${design.colors.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontWeight: 500, color: design.colors.text }}>{test?.name}</div>
                    <div style={{ fontSize: '12px', color: design.colors.textMuted }}>{test?.department}</div>
                  </div>
                  <div style={{ fontSize: '12px', padding: '4px 8px', backgroundColor: '#FEF3C7', color: '#92400E', borderRadius: '4px', fontWeight: 500 }}>
                    {vt.status}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
