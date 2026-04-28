import React, { useState, useEffect } from 'react';
import { design } from '../../styles/design';

interface Props {
  reportId: string;
  onReject: (reportId: string, reason: string) => void;
  onClose: () => void;
}

export const RejectionModal = ({ reportId, onReject, onClose }: Props) => {
  const [category, setCategory] = useState('Wrong Values');
  const [reason, setReason] = useState('');

  // Close on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (reason.length < 10) {
      alert("Reason must be at least 10 characters long.");
      return;
    }
    const fullReason = `[${category}] ${reason}`;
    onReject(reportId, fullReason);
  };

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(15,14,12,0.4)', backdropFilter: 'blur(2px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
      {/* Trap focus via simple autoFocus loop below is ideal but basic implementation suffices per instructions if it blocks underlying */}
      <div style={{ background: design.colors.white, padding: '20px 24px', borderRadius: design.borderRadius.xl, width: '480px', animation: 'scaleIn 150ms ease-out' }}>
        <h3 style={{ margin: '0 0 16px', fontSize: '18px', fontWeight: 600 }}>Send Back for Correction</h3>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '13px', marginBottom: '8px', fontWeight: 500 }}>Rejection Category</label>
            <select autoFocus value={category} onChange={e => setCategory(e.target.value)} style={{ width: '100%', boxSizing: 'border-box', padding: '10px', borderRadius: design.borderRadius.sm, border: `1px solid ${design.colors.border}`, fontSize: '14px' }}>
              <option>Wrong Values</option>
              <option>Calculation Error</option>
              <option>Missing Parameters</option>
              <option>Wrong Template</option>
              <option>Other</option>
            </select>
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '13px', marginBottom: '8px', fontWeight: 500 }}>Detailed Reason *</label>
            <textarea 
              value={reason} onChange={e => setReason(e.target.value)} 
              rows={4} required minLength={10} placeholder="Provide clear instructions for correction..."
              style={{ width: '100%', boxSizing: 'border-box', padding: '10px', borderRadius: design.borderRadius.sm, border: `1px solid ${design.colors.border}`, resize: 'vertical', fontSize: '14px', fontFamily: design.fonts.ui }}
            />
          </div>
          <div style={{ display: 'flex', flexDirection: 'row-reverse', gap: '8px', marginTop: '16px', paddingTop: '16px', borderTop: `1px solid ${design.colors.surface}` }}>
             <button type="submit" style={{ padding: '10px 20px', background: design.colors.danger, color: design.colors.white, border: 'none', borderRadius: design.borderRadius.md, cursor: 'pointer', fontWeight: 500, fontSize: '14px' }}>Confirm Reject</button>
             <button type="button" onClick={onClose} style={{ padding: '10px 20px', background: 'transparent', border: `1px solid ${design.colors.border}`, borderRadius: design.borderRadius.md, cursor: 'pointer', fontWeight: 500, fontSize: '14px' }}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};
