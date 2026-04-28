import React, { useState, useEffect } from 'react';
import { useAppStore } from '../store/AppStore';
import { design } from '../styles/design';
import { mockExpenses } from '../data/mockData';
import { Plus, Download } from 'lucide-react';
import { exportExpenses } from '../utils/csvExport';

export const Expenses = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = 'LabFlow — Expenses';
    const t = setTimeout(() => setLoading(false), 300);
    return () => clearTimeout(t);
  }, []);

  if (loading) return <div style={{ padding: design.spacing.xl }}>Loading Expenses...</div>;

  const totalExpenses = mockExpenses.reduce((acc, curr) => acc + curr.amount, 0);

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: design.spacing.xl }}>
        <div>
          <h2 style={{ fontSize: '24px', margin: '0 0 8px 0', color: design.colors.text }}>Expenses</h2>
          <p style={{ color: design.colors.textMuted, margin: 0 }}>Track and manage laboratory operational costs.</p>
        </div>
        <div style={{ display: 'flex', gap: design.spacing.md }}>
          <button onClick={() => exportExpenses(mockExpenses)} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px', background: 'transparent', border: `1px solid ${design.colors.border}`, borderRadius: design.borderRadius.md, cursor: 'pointer', fontFamily: design.fonts.ui, fontSize: '14px', fontWeight: 500 }}>
            <Download size={18} /> Export
          </button>
          <button style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px', background: design.colors.primary, color: design.colors.white, border: 'none', borderRadius: design.borderRadius.md, cursor: 'pointer', fontFamily: design.fonts.ui, fontSize: '14px', fontWeight: 500 }}>
            <Plus size={18} /> Add Expense
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: design.spacing.lg, marginBottom: design.spacing.xl }}>
        <div style={{ background: design.colors.white, padding: design.spacing.lg, borderRadius: design.borderRadius.lg, border: `1px solid ${design.colors.border}` }}>
           <div style={{ fontSize: '12px', color: design.colors.textMuted, textTransform: 'uppercase', marginBottom: '8px' }}>Total Expenses (Selected Month)</div>
           <div style={{ fontSize: '28px', fontWeight: 600, color: design.colors.dangerSolid }}>৳ {totalExpenses.toLocaleString()}</div>
        </div>
      </div>

      <div style={{ background: design.colors.white, borderRadius: design.borderRadius.lg, border: `1px solid ${design.colors.border}`, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ background: design.colors.surface, borderBottom: `1px solid ${design.colors.border}` }}>
              <th style={{ padding: '12px 16px', fontSize: '12px', color: design.colors.textMuted, textTransform: 'uppercase', fontWeight: 500 }}>Date</th>
              <th style={{ padding: '12px 16px', fontSize: '12px', color: design.colors.textMuted, textTransform: 'uppercase', fontWeight: 500 }}>Category</th>
              <th style={{ padding: '12px 16px', fontSize: '12px', color: design.colors.textMuted, textTransform: 'uppercase', fontWeight: 500 }}>Description</th>
              <th style={{ padding: '12px 16px', fontSize: '12px', color: design.colors.textMuted, textTransform: 'uppercase', fontWeight: 500, textAlign: 'right' }}>Amount</th>
            </tr>
          </thead>
          <tbody>
            {mockExpenses.map(e => (
              <tr key={e.id} style={{ borderBottom: `1px solid ${design.colors.border}` }}>
                <td style={{ padding: '16px', fontSize: '13px', fontFamily: design.fonts.mono, color: design.colors.textMuted }}>{e.date}</td>
                <td style={{ padding: '16px' }}>
                  <span style={{ fontSize: '12px', padding: '4px 8px', borderRadius: '4px', background: design.colors.surface, border: `1px solid ${design.colors.border}`, color: design.colors.textMuted, fontWeight: 500 }}>
                    {e.category}
                  </span>
                </td>
                <td style={{ padding: '16px', fontSize: '14px', color: design.colors.text }}>{e.description}</td>
                <td style={{ padding: '16px', fontSize: '14px', fontWeight: 500, fontFamily: design.fonts.mono, textAlign: 'right' }}>৳ {e.amount.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
