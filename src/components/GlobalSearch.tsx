import React, { useState, useEffect, useRef } from 'react';
import { useAppStore } from '../store/AppStore';
import { useNavigate } from 'react-router-dom';
import { Search, FileText, User as UserIcon, Activity, FilePlus } from 'lucide-react';
import { design } from '../styles/design';
import { mockTests } from '../data/mockData';

export const GlobalSearch = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const { patients, bills, reports } = useAppStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setQuery('');
      setSelectedIndex(0);
    }
  }, [isOpen]);

  const searchResults = React.useMemo(() => {
    if (query.trim().length < 2) return [];

    const lowerQuery = query.toLowerCase();
    const results: any[] = [];

    // Search Patients
    patients.forEach((p: any) => {
      if (p.name.toLowerCase().includes(lowerQuery) || p.uhid.toLowerCase().includes(lowerQuery) || p.phone.includes(lowerQuery)) {
        results.push({ type: 'patient', id: p.id, title: p.name, subtitle: p.uhid, icon: UserIcon, path: `/patients/${p.id}` });
      }
    });

    // Search Bills
    bills.forEach((b: any) => {
      if (b.billNumber.toLowerCase().includes(lowerQuery)) {
        const p = patients.find((pat:any) => pat.id === b.patientId);
        results.push({ type: 'bill', id: b.id, title: `Bill ${b.billNumber}`, subtitle: p?.name, icon: FileText, path: `/billing/${b.id}` });
      }
    });

    // Search Tests
    mockTests.forEach(t => {
       if (t.name.toLowerCase().includes(lowerQuery) || t.shortName.toLowerCase().includes(lowerQuery)) {
         results.push({ type: 'test', id: t.id, title: t.name, subtitle: t.department, icon: Activity, path: '/admin/tests' });
       }
    });

    return results.slice(0, 10);
  }, [query, patients, bills]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [searchResults]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(prev => (prev < searchResults.length - 1 ? prev + 1 : prev));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(prev => (prev > 0 ? prev - 1 : prev));
    } else if (e.key === 'Enter' && searchResults[selectedIndex]) {
      e.preventDefault();
      navigate(searchResults[selectedIndex].path);
      onClose();
    } else if (e.key === 'Escape') {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(15,14,12,0.4)', zIndex: 9999, display: 'flex', justifyContent: 'center', paddingTop: '20vh', backdropFilter: 'blur(2px)' }} onClick={onClose}>
      <div style={{ background: design.colors.white, width: '640px', maxWidth: '90vw', maxHeight: '480px', borderRadius: design.borderRadius.xl, boxShadow: '0 24px 64px rgba(15,14,12,0.16)', display: 'flex', flexDirection: 'column', overflow: 'hidden' }} onClick={e => e.stopPropagation()}>
        
        <div style={{ display: 'flex', alignItems: 'center', padding: '0 20px', borderBottom: `1px solid ${design.colors.border}`, height: '56px' }}>
          <Search size={20} color={design.colors.textMuted} />
          <input
            ref={inputRef}
            placeholder="Search patients, bills, reports, tests... (Ctrl+K)"
            value={query}
            onChange={e => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            style={{ flexGrow: 1, border: 'none', background: 'transparent', padding: '0 16px', fontSize: '16px', fontFamily: design.fonts.ui, color: design.colors.text, outline: 'none' }}
          />
        </div>

        <div style={{ flexGrow: 1, overflowY: 'auto' }}>
           {query.trim().length > 0 && searchResults.length === 0 && (
             <div style={{ padding: '32px', textAlign: 'center', color: design.colors.textMuted }}>No results found.</div>
           )}
           {query.trim().length === 0 && (
             <div style={{ padding: '32px', textAlign: 'center', color: design.colors.textMuted }}>Start typing to search across the lab...</div>
           )}

           {searchResults.map((res, i) => (
             <div 
               key={`${res.type}-${res.id}`}
               onMouseEnter={() => setSelectedIndex(i)}
               onClick={() => { navigate(res.path); onClose(); }}
               style={{
                 display: 'flex', alignItems: 'center', padding: '12px 20px', cursor: 'pointer',
                 background: i === selectedIndex ? design.colors.surface : 'transparent',
                 borderLeft: i === selectedIndex ? `2px solid ${design.colors.primary}` : '2px solid transparent'
               }}
             >
               <res.icon size={18} color={design.colors.textMuted} style={{ marginRight: '16px' }} />
               <div>
                  <div style={{ fontSize: '14px', fontWeight: 500, color: design.colors.text }}>{res.title}</div>
                  <div style={{ fontSize: '12px', color: design.colors.textMuted }}>{res.subtitle}</div>
               </div>
               <div style={{ marginLeft: 'auto', fontSize: '11px', textTransform: 'uppercase', color: design.colors.textMuted }}>{res.type}</div>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
};
