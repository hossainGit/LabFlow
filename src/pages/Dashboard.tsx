import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { mockPatients, mockBills, mockTests, mockReports } from '../data/mockData';
import { design } from '../styles/design';
import { BillStatus, ReportStatus, TestStatus } from '../types';

export const Dashboard = () => {
  const { currentUser } = useAuth();

  // Simple stats calculation based on mock data
  const todaysPatients = mockPatients.length; // mock all as today
  const todaysRevenue = mockBills.reduce((acc, bill) => acc + bill.paidAmount, 0);
  const pendingTests = mockBills.flatMap(b => b.visitTests).filter(vt => vt.status === TestStatus.PENDING).length;
  const reportsDelivered = mockReports.filter(r => r.status === ReportStatus.DELIVERED).length;

  const StatCard = ({ title, value, color }: { title: string, value: string | number, color: string }) => (
    <div style={{
      background: design.colors.white,
      padding: design.spacing.lg,
      borderRadius: design.borderRadius.md,
      border: `1px solid ${design.colors.border}`,
      boxShadow: '0 1px 3px rgba(0,0,0,0.05)'
    }}>
      <div style={{ color: design.colors.textMuted, fontSize: design.font.size.sm, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: design.spacing.sm }}>
        {title}
      </div>
      <div style={{ color, fontSize: '28px', fontWeight: 'bold' }}>
        {value}
      </div>
    </div>
  );

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ marginBottom: design.spacing.xl }}>
        <h2 style={{ fontSize: '24px', margin: '0 0 8px 0', color: design.colors.text }}>Welcome back, {currentUser?.name}</h2>
        <p style={{ color: design.colors.textMuted, margin: 0 }}>Here is what's happening at your lab today.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: design.spacing.lg, marginBottom: design.spacing.xl }}>
        <StatCard title="Today's Patients" value={todaysPatients} color={design.colors.primary} />
        <StatCard title="Today's Revenue" value={`৳ ${todaysRevenue.toLocaleString()}`} color={design.colors.text} />
        <StatCard title="Pending Tests" value={pendingTests} color={design.colors.accent} />
        <StatCard title="Reports Delivered" value={reportsDelivered} color={design.colors.primary} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: design.spacing.lg }}>
        {/* Recent Patients */}
        <div style={{ background: design.colors.white, borderRadius: design.borderRadius.md, border: `1px solid ${design.colors.border}`, overflow: 'hidden' }}>
          <div style={{ padding: design.spacing.md, borderBottom: `1px solid ${design.colors.border}`, fontWeight: 600, backgroundColor: design.colors.surface }}>
            Recent Patients
          </div>
          <div>
            {mockPatients.slice(0, 5).map(pat => (
              <div key={pat.id} style={{ padding: design.spacing.md, borderBottom: `1px solid ${design.colors.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontWeight: 500, color: design.colors.text }}>{pat.name}</div>
                  <div style={{ fontSize: '12px', color: design.colors.textMuted }}>{pat.uhid} | {pat.age} {pat.ageUnit}</div>
                </div>
                <div style={{ fontSize: '14px', color: design.colors.textMuted }}>{pat.phone}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Pending Tests */}
        <div style={{ background: design.colors.white, borderRadius: design.borderRadius.md, border: `1px solid ${design.colors.border}`, overflow: 'hidden' }}>
          <div style={{ padding: design.spacing.md, borderBottom: `1px solid ${design.colors.border}`, fontWeight: 600, backgroundColor: design.colors.surface }}>
             Pending Tests (Worklist)
          </div>
          <div>
            {mockBills.flatMap(b => b.visitTests).filter(vt => vt.status === TestStatus.PENDING).slice(0, 5).map(vt => {
              const test = mockTests.find(t => t.id === vt.testId);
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
