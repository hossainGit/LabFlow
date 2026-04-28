import { useAppStore } from '../../store/AppStore';
import React from 'react';
import { useLocation } from 'react-router-dom';
import { design } from '../../styles/design';
import { Menu } from 'lucide-react';

export const Header = ({ onSearchClick, onMenuClick }: { onSearchClick?: () => void, onMenuClick?: () => void }) => {
  const { logout } = useAppStore();
  const location = useLocation();

  const getPageTitle = (path: string) => {
    if (path === '/') return 'Dashboard';
    const segment = path.split('/')[1];
    return segment.charAt(0).toUpperCase() + segment.slice(1);
  };

  return (
    <header className="no-print" style={{
      height: '60px',
      backgroundColor: design.colors.white,
      borderBottom: `1px solid ${design.colors.border}`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: `0 ${design.spacing.lg}`
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <button onClick={onMenuClick} className="mobile-menu-btn" style={{ background: 'transparent', border: 'none', cursor: 'pointer', display: 'none', color: design.colors.text }}>
          <Menu size={24} />
        </button>
        <h1 style={{ margin: 0, fontSize: '20px', fontWeight: 600, color: design.colors.text, textTransform: 'capitalize' }}>
          {getPageTitle(location.pathname)}
        </h1>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: design.spacing.md }}>
        <div onClick={onSearchClick} className="search-btn" style={{ cursor: 'pointer', color: design.colors.textMuted, display: 'flex', alignItems: 'center', gap: '8px', padding: '6px 12px', borderRadius: design.borderRadius.md, background: design.colors.surface, border: `1px solid ${design.colors.border}` }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <span className="search-text" style={{ fontSize: '13px', fontFamily: design.fonts.ui }}>Search (Ctrl+K)</span>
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
            color: design.colors.dangerSolid,
            fontFamily: design.fonts.ui,
            fontWeight: 500
          }}
        >
          Logout
        </button>
      </div>
      <style>{`
        @media (max-width: 768px) {
          .mobile-menu-btn { display: block !important; }
          .search-text { display: none !important; }
          .search-btn { padding: 6px !important; }
        }
      `}</style>
    </header>
  );
};
