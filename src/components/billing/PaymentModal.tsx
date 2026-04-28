import React, { useState } from 'react';
import { PaymentMode } from '../../types';
import { design } from '../../styles/design';

interface Props {
  balance: number;
  onClose: () => void;
  onConfirm: (amount: number, mode: PaymentMode) => void;
}

export const PaymentModal = ({ balance, onClose, onConfirm }: Props) => {
  const [amount, setAmount] = useState(balance.toString());
  const [mode, setMode] = useState<PaymentMode>(PaymentMode.CASH);
  
  const parsedAmount = parseFloat(amount) || 0;
  const isValid = parsedAmount > 0 && parsedAmount <= balance;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isValid) {
      onConfirm(parsedAmount, mode);
    }
  };

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
      <div style={{ background: design.colors.white, padding: design.spacing.xl, borderRadius: design.borderRadius.lg, width: '400px', boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }}>
        <h3 style={{ margin: '0 0 8px', fontSize: '18px' }}>Record Payment</h3>
        <p style={{ fontSize: '14px', color: design.colors.textMuted, margin: '0 0 24px' }}>Balance Due: <strong style={{ color: design.colors.danger }}>BDT {balance.toLocaleString()}</strong></p>
        
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>Amount to Pay</label>
            <input 
              type="number" min="1" max={balance} 
              value={amount} onChange={e => setAmount(e.target.value)} 
              style={{ width: '100%', boxSizing: 'border-box', padding: '10px', borderRadius: '4px', border: `1px solid ${design.colors.border}`, fontSize: '16px' }}
            />
          </div>
          
          <div style={{ marginBottom: '24px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500 }}>Payment Mode</label>
            <select 
              value={mode} onChange={e => setMode(e.target.value as PaymentMode)}
              style={{ width: '100%', boxSizing: 'border-box', padding: '10px', borderRadius: '4px', border: `1px solid ${design.colors.border}`, fontSize: '14px' }}
            >
              {Object.values(PaymentMode).map(m => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
          </div>
          
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
             <button type="button" onClick={onClose} style={{ padding: '8px 16px', background: 'transparent', border: `1px solid ${design.colors.border}`, borderRadius: '4px', cursor: 'pointer' }}>Cancel</button>
             <button type="submit" disabled={!isValid} style={{ padding: '8px 16px', background: isValid ? design.colors.primary : design.colors.border, color: design.colors.white, border: 'none', borderRadius: '4px', cursor: isValid ? 'pointer' : 'not-allowed' }}>Confirm Payment</button>
          </div>
        </form>
      </div>
    </div>
  );
};
