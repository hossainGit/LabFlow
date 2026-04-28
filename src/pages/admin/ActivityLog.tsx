import React, { useState, useEffect } from 'react';
import { useAppStore } from '../../store/AppStore';
import { design } from '../../styles/design';
import { mockActivityLogs as mockActivityLog } from '../../data/mockData';
import { Download } from 'lucide-react';
import { exportActivityLog } from '../../utils/csvExport';

export const ActivityLog = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = 'LabFlow — Activity Log';
    const t = setTimeout(() => setLoading(false), 300);
    return () => clearTimeout(t);
  }, []);

  if (loading) return <div style={{ padding: design.spacing.xl }}>Loading Log...</div>;

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: design.spacing.xl }}>
        <div>
          <h2 style={{ fontSize: '24px', margin: '0 0 8px 0', color: design.colors.text }}>Activity Log</h2>
          <p style={{ color: design.colors.textMuted, margin: 0 }}>Immutable audit trail of all system actions.</p>
        </div>
        <button onClick={() => exportActivityLog(mockActivityLog)} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px', background: 'transparent', border: `1px solid ${design.colors.border}`, borderRadius: design.borderRadius.md, cursor: 'pointer', fontFamily: design.fonts.ui, fontSize: '14px', fontWeight: 500 }}>
          <Download size={18} /> Export CSV
        </button>
      </div>

      <div style={{ background: design.colors.white, borderRadius: design.borderRadius.lg, border: `1px solid ${design.colors.border}`, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ background: design.colors.surface, borderBottom: `1px solid ${design.colors.border}` }}>
              <th style={{ padding: '12px 16px', fontSize: '12px', color: design.colors.textMuted, textTransform: 'uppercase', fontWeight: 500 }}>Timestamp</th>
              <th style={{ padding: '12px 16px', fontSize: '12px', color: design.colors.textMuted, textTransform: 'uppercase', fontWeight: 500 }}>User</th>
              <th style={{ padding: '12px 16px', fontSize: '12px', color: design.colors.textMuted, textTransform: 'uppercase', fontWeight: 500 }}>Action</th>
              <th style={{ padding: '12px 16px', fontSize: '12px', color: design.colors.textMuted, textTransform: 'uppercase', fontWeight: 500 }}>Entity</th>
              <th style={{ padding: '12px 16px', fontSize: '12px', color: design.colors.textMuted, textTransform: 'uppercase', fontWeight: 500 }}>Reference</th>
            </tr>
          </thead>
          <tbody>
            {mockActivityLog.map(l => (
              <tr key={l.id} style={{ borderBottom: `1px solid ${design.colors.border}` }}>
                <td style={{ padding: '16px', fontSize: '13px', fontFamily: design.fonts.mono, color: design.colors.textMuted }}>{new Date(l.createdAt).toLocaleString()}</td>
                <td style={{ padding: '16px', fontSize: '14px', fontWeight: 500 }}>{l.userName}</td>
                <td style={{ padding: '16px', fontSize: '13px', color: design.colors.text }}>{l.action}</td>
                <td style={{ padding: '16px', fontSize: '13px', color: design.colors.textMuted, textTransform: 'capitalize' }}>{l.entityType}</td>
                <td style={{ padding: '16px', fontSize: '13px', fontFamily: design.fonts.mono, color: design.colors.textMuted }}>{l.entityId.substring(0,8)}...</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
