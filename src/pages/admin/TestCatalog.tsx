import React, { useState, useEffect } from 'react';
import { useAppStore } from '../../store/AppStore';
import { design } from '../../styles/design';
import { mockTests } from '../../data/mockData';
import { Department, Test, Gender } from '../../types';
import { Search, Plus, Filter, Edit, ArrowUpDown } from 'lucide-react';

export const TestCatalog = () => {
  const { hasPermission } = useAppStore();
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [tests, setTests] = useState<Test[]>([]);
  
  useEffect(() => {
    document.title = 'LabFlow — Test Catalog';
    setTests(mockTests);
    const t = setTimeout(() => setLoading(false), 300);
    return () => clearTimeout(t);
  }, []);

  if (loading) {
    return <div style={{ padding: design.spacing.xl }}>Loading Test Catalog...</div>;
  }

  const filteredTests = tests.filter(t => t.name.toLowerCase().includes(searchTerm.toLowerCase()) || t.shortName.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: design.spacing.xl }}>
        <div>
          <h2 style={{ fontSize: '24px', margin: '0 0 8px 0', color: design.colors.text }}>Test Catalog</h2>
          <p style={{ color: design.colors.textMuted, margin: 0 }}>Manage laboratory tests, panels, and parameters.</p>
        </div>
        <button style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px', background: design.colors.primary, color: design.colors.white, border: 'none', borderRadius: design.borderRadius.md, cursor: 'pointer', fontFamily: design.fonts.ui, fontSize: '14px', fontWeight: 500 }}>
          <Plus size={18} /> Add New Test
        </button>
      </div>

      <div style={{ background: design.colors.white, borderRadius: design.borderRadius.lg, border: `1px solid ${design.colors.border}`, overflow: 'hidden' }}>
        <div style={{ padding: design.spacing.md, borderBottom: `1px solid ${design.colors.border}`, display: 'flex', gap: design.spacing.md, alignItems: 'center' }}>
          <div style={{ position: 'relative', flexGrow: 1, maxWidth: '400px' }}>
            <Search size={16} color={design.colors.textMuted} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
            <input 
              type="text" 
              placeholder="Search tests by name or short name..." 
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              style={{ width: '100%', padding: '10px 12px 10px 36px', border: `1px solid ${design.colors.border}`, borderRadius: design.borderRadius.md, fontFamily: design.fonts.ui, fontSize: '14px', boxSizing: 'border-box' }}
            />
          </div>
          <button style={{ padding: '10px 16px', background: 'transparent', border: `1px solid ${design.colors.border}`, borderRadius: design.borderRadius.md, color: design.colors.text, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Filter size={16} /> Filter
          </button>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ background: design.colors.surface, borderBottom: `1px solid ${design.colors.border}` }}>
                <th style={{ padding: '12px', fontSize: '12px', color: design.colors.textMuted, textTransform: 'uppercase', fontWeight: 500 }}>Test Name</th>
                <th style={{ padding: '12px', fontSize: '12px', color: design.colors.textMuted, textTransform: 'uppercase', fontWeight: 500 }}>Short Name</th>
                <th style={{ padding: '12px', fontSize: '12px', color: design.colors.textMuted, textTransform: 'uppercase', fontWeight: 500 }}>Department</th>
                <th style={{ padding: '12px', fontSize: '12px', color: design.colors.textMuted, textTransform: 'uppercase', fontWeight: 500, textAlign: 'right' }}>Price (BDT)</th>
                <th style={{ padding: '12px', fontSize: '12px', color: design.colors.textMuted, textTransform: 'uppercase', fontWeight: 500, textAlign: 'center' }}>TAT</th>
                <th style={{ padding: '12px', fontSize: '12px', color: design.colors.textMuted, textTransform: 'uppercase', fontWeight: 500, textAlign: 'center' }}>Params</th>
                <th style={{ padding: '12px', width: '60px' }}></th>
              </tr>
            </thead>
            <tbody>
              {filteredTests.map(t => (
                <tr key={t.id} style={{ borderBottom: `1px solid ${design.colors.border}` }}>
                  <td style={{ padding: '14px 12px', fontSize: '14px', fontWeight: 500, color: design.colors.text }}>{t.name}</td>
                  <td style={{ padding: '14px 12px', fontSize: '13px', color: design.colors.textMuted }}>{t.shortName}</td>
                  <td style={{ padding: '14px 12px' }}>
                    <span style={{ fontSize: '12px', padding: '4px 8px', borderRadius: '4px', background: design.colors.infoBg, color: design.colors.infoText, fontWeight: 500 }}>
                      {t.department}
                    </span>
                  </td>
                  <td style={{ padding: '14px 12px', fontSize: '14px', fontFamily: design.fonts.mono, textAlign: 'right' }}>{t.price}</td>
                  <td style={{ padding: '14px 12px', fontSize: '13px', textAlign: 'center', color: design.colors.textMuted }}>{t.tatHours}h</td>
                  <td style={{ padding: '14px 12px', fontSize: '13px', textAlign: 'center', color: design.colors.textMuted }}>{t.parameters.length}</td>
                  <td style={{ padding: '14px 12px', textAlign: 'center' }}>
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
    </div>
  );
};
