import React, { useState, useEffect } from 'react';
import { useAppStore } from '../../store/AppStore';
import { design } from '../../styles/design';
import { mockUsers } from '../../data/mockData';
import { Role, User } from '../../types';
import { Search, Plus, Edit, Shield, ShieldOff, CheckCircle2 } from 'lucide-react';

export const UserManagement = () => {
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    document.title = 'LabFlow — User Management';
    setUsers(mockUsers);
    const t = setTimeout(() => setLoading(false), 300);
    return () => clearTimeout(t);
  }, []);

  if (loading) {
    return <div style={{ padding: design.spacing.xl }}>Loading Users...</div>;
  }

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: design.spacing.xl }}>
        <div>
          <h2 style={{ fontSize: '24px', margin: '0 0 8px 0', color: design.colors.text }}>User Management</h2>
          <p style={{ color: design.colors.textMuted, margin: 0 }}>Manage access and roles for all laboratory staff.</p>
        </div>
        <button style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px', background: design.colors.primary, color: design.colors.white, border: 'none', borderRadius: design.borderRadius.md, cursor: 'pointer', fontFamily: design.fonts.ui, fontSize: '14px', fontWeight: 500 }}>
          <Plus size={18} /> Add User
        </button>
      </div>

      <div style={{ background: design.colors.white, borderRadius: design.borderRadius.lg, border: `1px solid ${design.colors.border}`, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ background: design.colors.surface, borderBottom: `1px solid ${design.colors.border}` }}>
              <th style={{ padding: '12px 16px', fontSize: '12px', color: design.colors.textMuted, textTransform: 'uppercase', fontWeight: 500 }}>Name</th>
              <th style={{ padding: '12px 16px', fontSize: '12px', color: design.colors.textMuted, textTransform: 'uppercase', fontWeight: 500 }}>Role</th>
              <th style={{ padding: '12px 16px', fontSize: '12px', color: design.colors.textMuted, textTransform: 'uppercase', fontWeight: 500 }}>Email</th>
              <th style={{ padding: '12px 16px', fontSize: '12px', color: design.colors.textMuted, textTransform: 'uppercase', fontWeight: 500 }}>Status</th>
              <th style={{ padding: '12px 16px', width: '80px' }}></th>
            </tr>
          </thead>
          <tbody>
            {users.map(u => (
              <tr key={u.id} style={{ borderBottom: `1px solid ${design.colors.border}`, opacity: u.isActive ? 1 : 0.6 }}>
                <td style={{ padding: '16px', fontSize: '14px', fontWeight: 500, color: design.colors.text }}>{u.name}</td>
                <td style={{ padding: '16px' }}>
                  <span style={{ fontSize: '12px', padding: '4px 8px', borderRadius: '4px', background: design.colors.surface, border: `1px solid ${design.colors.border}`, color: design.colors.textMuted, fontWeight: 500 }}>
                    {u.role}
                  </span>
                </td>
                <td style={{ padding: '16px', fontSize: '14px', color: design.colors.textMuted }}>{u.email}</td>
                <td style={{ padding: '16px' }}>
                  {u.isActive ? 
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', color: design.colors.successSolid, fontSize: '13px', fontWeight: 500 }}><CheckCircle2 size={14} /> Active</span> :
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', color: design.colors.dangerSolid, fontSize: '13px', fontWeight: 500 }}><ShieldOff size={14} /> Inactive</span>
                  }
                </td>
                <td style={{ padding: '16px', textAlign: 'right' }}>
                  <button style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: design.colors.textMuted }}>
                    <Edit size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
