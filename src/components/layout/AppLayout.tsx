import { useAppStore } from '../../store/AppStore';
import React, { useState, useEffect } from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { GlobalSearch } from '../GlobalSearch';
import { ErrorBoundary } from './ErrorBoundary';
import { design } from '../../styles/design';

export const AppLayout = () => {
  const { currentUser, isLoading } = useAppStore();
  const [searchOpen, setSearchOpen] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  if (isLoading) {
    return <div style={{ display: 'flex', height: '100vh', justifyContent: 'center', alignItems: 'center' }}>Loading...</div>;
  }

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
      <Sidebar isMobileOpen={isMobileOpen} onCloseMobile={() => setIsMobileOpen(false)} />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: design.colors.surface, minWidth: 0 }}>
        <Header onSearchClick={() => setSearchOpen(true)} onMenuClick={() => setIsMobileOpen(true)} />
        <main className="app-main" style={{ flex: 1, overflowY: 'auto', padding: design.spacing.xl, position: 'relative' }}>
          <ErrorBoundary>
            <Outlet />
          </ErrorBoundary>
        </main>
      </div>
      <GlobalSearch isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
};
