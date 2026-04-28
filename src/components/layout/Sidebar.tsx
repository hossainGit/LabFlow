import { useAppStore } from '../../store/AppStore';
import React from 'react';
import { NavLink } from 'react-router-dom';
import { Role } from '../../types';
import { design } from '../../styles/design';

export const Sidebar = ({ isMobileOpen, onCloseMobile }: { isMobileOpen?: boolean, onCloseMobile?: () => void }) => {
  const { currentLab, currentUser } = useAppStore();

  const getLinks = () => {
    switch(currentUser?.role) {
      case Role.ADMIN:
        return [
          { group: 'Main', items: [{ label: 'Dashboard', path: '/' }, { label: 'Patients', path: '/patients' }, { label: 'Billing', path: '/billing/new' }] },
          { group: 'Lab', items: [{ label: 'Worklist', path: '/worklist' }, { label: 'Reports', path: '/reports/review' }, { label: 'Review Queue', path: '/reports/review' }] },
          { group: 'Business', items: [{ label: 'Analytics', path: '/analytics' }] },
          { group: 'Admin', items: [{ label: 'Users', path: '/admin/users' }, { label: 'Tests', path: '/admin/tests' }, { label: 'Activity Log', path: '/admin/activity' }] }
        ];
      case Role.PATHOLOGIST:
        return [
          { group: 'Main', items: [{ label: 'Dashboard', path: '/' }] },
          { group: 'Lab', items: [{ label: 'Review Queue', path: '/reports/review' }, { label: 'Worklist', path: '/worklist' }] }
        ];
      case Role.TECHNICIAN:
        return [
          { group: 'Main', items: [{ label: 'Dashboard', path: '/' }, { label: 'Worklist', path: '/worklist' }] }
        ];
      case Role.RECEPTIONIST:
        return [
          { group: 'Main', items: [{ label: 'Dashboard', path: '/' }, { label: 'Patients', path: '/patients' }, { label: 'Billing', path: '/billing/new' }] }
        ];
      case Role.PHLEBOTOMIST:
        return [
          { group: 'Main', items: [{ label: 'Dashboard', path: '/' }, { label: 'Worklist', path: '/worklist' }] }
        ];
      case Role.DOCTOR:
        return [
          { group: 'Main', items: [{ label: 'Doctor Portal', path: '/doctor-portal' }] }
        ];
      default:
        return [];
    }
  };

  const navGroups = getLinks();

  return (
    <>
      <div 
        className={`sidebar-overlay ${isMobileOpen ? 'open' : ''}`}
        onClick={onCloseMobile}
        style={{
          position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 99, 
          display: isMobileOpen ? 'block' : 'none'
        }}
      />
      <div className={`app-sidebar ${isMobileOpen ? 'open' : ''}`} style={{
        width: '240px',
        height: '100vh',
        backgroundColor: design.colors.sidebarBg,
        color: design.colors.sidebarText,
        display: 'flex',
        flexDirection: 'column',
        zIndex: 100,
        transition: 'transform 0.3s ease'
      }}>
        <div style={{ padding: '20px 16px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h2 style={{ fontSize: '18px', fontWeight: 'bold', margin: '0 0 8px 0', color: design.colors.white }}>
              {currentLab?.name || 'LabFlow LIS'}
            </h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '14px' }}>
                {currentUser?.name.charAt(0)}
              </div>
              <div style={{ fontSize: '14px' }}>{currentUser?.name}</div>
            </div>
          </div>
          <button onClick={onCloseMobile} className="mobile-close-btn" style={{ background: 'transparent', border: 'none', color: design.colors.white, cursor: 'pointer', display: 'none' }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
        </div>
        
        <div style={{ flex: 1, overflowY: 'auto' }}>
          {navGroups.map((group, idx) => (
            <div key={idx} style={{ marginBottom: design.spacing.md }}>
              <div style={{ fontSize: '10px', textTransform: 'uppercase', padding: '16px 16px 8px', color: 'rgba(255,255,255,0.5)', letterSpacing: '0.1em' }}>
                {group.group}
              </div>
              {group.items.map((item, i) => (
                <NavLink 
                  key={i} 
                  to={item.path}
                  onClick={onCloseMobile}
                  style={({ isActive }) => ({
                    display: 'flex',
                    alignItems: 'center',
                    padding: '8px 16px',
                    textDecoration: 'none',
                    color: isActive ? design.colors.white : 'rgba(255,255,255,0.75)',
                    backgroundColor: isActive ? 'rgba(255,255,255,0.1)' : 'transparent',
                    borderLeft: isActive ? `3px solid ${design.colors.white}` : '3px solid transparent',
                    fontSize: '14px',
                  })}
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginRight: '12px' }}>
                    <circle cx="12" cy="12" r="10"></circle>
                  </svg>
                  {item.label}
                </NavLink>
              ))}
            </div>
          ))}
        </div>
        <style>{`
          @media (max-width: 768px) {
            .app-sidebar {
              position: fixed;
              left: 0;
              top: 0;
              transform: translateX(-100%);
            }
            .app-sidebar.open {
              transform: translateX(0);
            }
            .mobile-close-btn {
              display: block !important;
            }
          }
          @media (min-width: 769px) {
            .sidebar-overlay {
              display: none !important;
            }
          }
        `}</style>
      </div>
    </>
  );
};
