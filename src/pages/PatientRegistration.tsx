import { useAppStore } from '../store/AppStore';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockDoctors } from '../data/mockData';
import { AgeUnit, Gender } from '../types';
import { design } from '../styles/design';

export const PatientRegistration = () => {
  const { addPatient } = useAppStore();
  const { currentLab } = useAppStore();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    ageUnit: AgeUnit.YEARS,
    gender: Gender.MALE,
    phone: '',
    email: '',
    address: '',
    referringDoctorId: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.phone.length !== 11) {
      alert("Phone number must be 11 digits.");
      return;
    }
    setIsSubmitting(true);
    setTimeout(() => {
      const newPat = addPatient({
        labId: currentLab?.id || 'lab-1',
        name: formData.name,
        age: parseInt(formData.age),
        ageUnit: formData.ageUnit,
        gender: formData.gender,
        phone: formData.phone,
        email: formData.email,
        address: formData.address,
        referringDoctorId: formData.referringDoctorId || undefined
      });
      setIsSubmitting(false);
      
      if (window.confirm("Patient registered successfully!\n\nClick OK to Create Bill, or Cancel to register another.")) {
        navigate(`/billing/new?patientId=${newPat.id}`);
      } else {
        setFormData({ name: '', age: '', ageUnit: AgeUnit.YEARS, gender: Gender.MALE, phone: '', email: '', address: '', referringDoctorId: '' });
      }
    }, 400);
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', background: design.colors.white, padding: design.spacing.xl, borderRadius: design.borderRadius.lg, border: `1px solid ${design.colors.border}` }}>
      <h2 style={{ fontSize: '20px', marginBottom: design.spacing.lg }}>Register New Patient</h2>
      <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: design.spacing.lg }}>
        
        <div style={{ gridColumn: '1 / -1' }}>
          <label style={{ display: 'block', fontSize: '13px', marginBottom: '6px', fontWeight: 500 }}>Full Name *</label>
          <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} style={{ width: '100%', padding: '8px 12px', border: `1px solid ${design.colors.border}`, borderRadius: design.borderRadius.sm, boxSizing: 'border-box' }} />
        </div>
        
        <div>
          <label style={{ display: 'block', fontSize: '13px', marginBottom: '6px', fontWeight: 500 }}>Age *</label>
          <div style={{ display: 'flex', gap: '8px' }}>
            <input required type="number" min="1" value={formData.age} onChange={e => setFormData({...formData, age: e.target.value})} style={{ flex: 1, padding: '8px 12px', border: `1px solid ${design.colors.border}`, borderRadius: design.borderRadius.sm, boxSizing: 'border-box' }} />
            <select value={formData.ageUnit} onChange={e => setFormData({...formData, ageUnit: e.target.value as AgeUnit})} style={{ width: '100px', padding: '8px', border: `1px solid ${design.colors.border}`, borderRadius: design.borderRadius.sm }}>
              <option value={AgeUnit.YEARS}>Years</option>
              <option value={AgeUnit.MONTHS}>Months</option>
              <option value={AgeUnit.DAYS}>Days</option>
            </select>
          </div>
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '13px', marginBottom: '6px', fontWeight: 500 }}>Gender *</label>
          <div style={{ display: 'flex', gap: '16px', marginTop: '10px' }}>
            {Object.values(Gender).map(g => (
              <label key={g} style={{ fontSize: '14px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <input type="radio" name="gender" value={g} checked={formData.gender === g} onChange={e => setFormData({...formData, gender: e.target.value as Gender})} />
                {g}
              </label>
            ))}
          </div>
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '13px', marginBottom: '6px', fontWeight: 500 }}>Phone (11 digits) *</label>
          <input required type="text" pattern="\d{11}" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value.replace(/\D/g, '')})} style={{ width: '100%', padding: '8px 12px', border: `1px solid ${design.colors.border}`, borderRadius: design.borderRadius.sm, boxSizing: 'border-box' }} />
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '13px', marginBottom: '6px', fontWeight: 500 }}>Email (Optional)</label>
          <input type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} style={{ width: '100%', padding: '8px 12px', border: `1px solid ${design.colors.border}`, borderRadius: design.borderRadius.sm, boxSizing: 'border-box' }} />
        </div>

        <div style={{ gridColumn: '1 / -1' }}>
          <label style={{ display: 'block', fontSize: '13px', marginBottom: '6px', fontWeight: 500 }}>Address (Optional)</label>
          <textarea value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} rows={3} style={{ width: '100%', padding: '8px 12px', border: `1px solid ${design.colors.border}`, borderRadius: design.borderRadius.sm, boxSizing: 'border-box' }} />
        </div>

        <div style={{ gridColumn: '1 / -1' }}>
          <label style={{ display: 'block', fontSize: '13px', marginBottom: '6px', fontWeight: 500 }}>Referring Doctor (Optional)</label>
          <select value={formData.referringDoctorId} onChange={e => setFormData({...formData, referringDoctorId: e.target.value})} style={{ width: '100%', padding: '8px 12px', border: `1px solid ${design.colors.border}`, borderRadius: design.borderRadius.sm, boxSizing: 'border-box' }}>
            <option value="">None (Self)</option>
            {mockDoctors.map(doc => <option key={doc.id} value={doc.id}>{doc.name}</option>)}
          </select>
        </div>

        <div style={{ gridColumn: '1 / -1', display: 'flex', justifyContent: 'flex-end', marginTop: design.spacing.lg }}>
          <button type="submit" disabled={isSubmitting} style={{ padding: '10px 24px', background: design.colors.primary, color: design.colors.white, border: 'none', borderRadius: design.borderRadius.md, cursor: isSubmitting ? 'wait' : 'pointer', fontSize: '14px', fontWeight: 500 }}>
            {isSubmitting ? 'Registering...' : 'Register Patient'}
          </button>
        </div>
      </form>
    </div>
  );
};
