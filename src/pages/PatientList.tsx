import { useAppStore } from '../store/AppStore';
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { mockDoctors } from '../data/mockData';
import { design } from '../styles/design';

export const PatientList = () => {
  const { filtered, searchQuery, setSearch } = useAppStore();
  const navigate = useNavigate();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: design.spacing.lg }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <input 
          type="text" 
          placeholder="Search by Name, Phone, or UHID..." 
          value={searchQuery}
          onChange={(e) => setSearch(e.target.value)}
          style={{ width: '300px', padding: '8px 12px', borderRadius: design.borderRadius.md, border: `1px solid ${design.colors.border}` }}
        />
        <button 
          onClick={() => navigate('/patients/new')}
          style={{ padding: '8px 16px', background: design.colors.primary, color: design.colors.white, border: 'none', borderRadius: design.borderRadius.md, cursor: 'pointer' }}
        >
          + New Patient
        </button>
      </div>

      <div style={{ background: design.colors.white, borderRadius: design.borderRadius.lg, border: `1px solid ${design.colors.border}`, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead style={{ background: design.colors.surface, color: design.colors.textMuted, fontSize: '12px', textTransform: 'uppercase' }}>
            <tr>
              <th style={{ padding: design.spacing.md, borderBottom: `1px solid ${design.colors.border}` }}>UHID</th>
              <th style={{ padding: design.spacing.md, borderBottom: `1px solid ${design.colors.border}` }}>Name</th>
              <th style={{ padding: design.spacing.md, borderBottom: `1px solid ${design.colors.border}` }}>Age/Gender</th>
              <th style={{ padding: design.spacing.md, borderBottom: `1px solid ${design.colors.border}` }}>Phone</th>
              <th style={{ padding: design.spacing.md, borderBottom: `1px solid ${design.colors.border}` }}>Referring Doctor</th>
              <th style={{ padding: design.spacing.md, borderBottom: `1px solid ${design.colors.border}` }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr><td colSpan={6} style={{ padding: design.spacing.xl, textAlign: 'center', color: design.colors.textMuted }}>No patients found.</td></tr>
            ) : filtered.map((patient: any) => (
              <tr key={patient.id} style={{ borderBottom: `1px solid ${design.colors.border}` }}>
                <td style={{ padding: design.spacing.md, color: design.colors.textMuted }}>{patient.uhid}</td>
                <td style={{ padding: design.spacing.md, fontWeight: 500 }}>{patient.name}</td>
                <td style={{ padding: design.spacing.md, color: design.colors.textMuted }}>{patient.age} {patient.ageUnit.toLowerCase()} / {patient.gender}</td>
                <td style={{ padding: design.spacing.md }}>{patient.phone}</td>
                <td style={{ padding: design.spacing.md, color: design.colors.textMuted }}>{mockDoctors.find(d => d.id === patient.referringDoctorId)?.name || '-'}</td>
                <td style={{ padding: design.spacing.md }}>
                  <button onClick={() => navigate(`/patients/${patient.id}`)} style={{ padding: '6px 12px', border: `1px solid ${design.colors.border}`, background: 'transparent', borderRadius: design.borderRadius.sm, cursor: 'pointer', fontSize: '12px' }}>View</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
