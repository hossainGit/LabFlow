import React from 'react';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { design } from '../../styles/design';

export const Header = () => {
  const { logout } = useAuth();
  const location = useLocation();

  const getPageTitle = (path: string) => {
    if (path === '/') return 'Dashboard';
    const segment = path.split('/')[1];
    return segment.charAt(0).toUpperCase() + segment.slice(1);
  };

  return (
    <header style={{
      height: '60px',
      backgroundColor: design.colors.white,
      borderBottom: `1px solid ${design.colors.border}`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: `0 ${design.spacing.lg}`
    }}>
      <h1 style={{ margin: 0, fontSize: '20px', fontWeight: 600, color: design.colors.text }}>
        {getPageTitle(location.pathname)}
      </h1>
      <div style={{ display: 'flex', alignItems: 'center', gap: design.spacing.md }}>
        <div style={{ cursor: 'pointer', color: design.colors.textMuted }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
            <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
          </svg>
        </div>
        <button 
          onClick={logout}
          style={{
            background: 'transparent',
            border: `1px solid ${design.colors.border}`,
            padding: '6px 12px',
            borderRadius: design.borderRadius.sm,
            cursor: 'pointer',
            fontSize: '14px',
            color: design.colors.danger
          }}
        >
          Logout
        </button>
      </div>
    </header>
  );
};
