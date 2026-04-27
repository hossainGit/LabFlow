import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { Role } from '../../types';
import { design } from '../../styles/design';

export const Sidebar = () => {
  const { currentLab, currentUser } = useAuth();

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
    <div style={{
      width: '240px',
      height: '100vh',
      backgroundColor: design.colors.sidebarBg,
      color: design.colors.sidebarText,
      display: 'flex',
      flexDirection: 'column'
    }}>
      <div style={{ padding: '20px 16px 16px' }}>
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
                {/* Generic Circle Icon since NO icon lib */}
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginRight: '12px' }}>
                  <circle cx="12" cy="12" r="10"></circle>
                </svg>
                {item.label}
              </NavLink>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};
