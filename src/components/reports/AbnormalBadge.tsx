import React from 'react';
import { design } from '../../styles/design';

interface Props {
  value: number;
  min?: number;
  max?: number;
}

export const AbnormalBadge = ({ value, min, max }: Props) => {
  const isCriticalLow = min !== undefined && value < min * 0.8;
  const isCriticalHigh = max !== undefined && value > max * 1.2;
  const isAbnormalLow = min !== undefined && value < min && !isCriticalLow;
  const isAbnormalHigh = max !== undefined && value > max && !isCriticalHigh;

  if (isCriticalLow) {
    return <span style={{ display: 'inline-flex', alignItems: 'center', backgroundColor: '#FEF2F2', border: `1px solid ${design.colors.danger}`, color: design.colors.danger, padding: '2px 6px', borderRadius: '4px', fontSize: '11px', fontWeight: 'bold' }}>‼ LOW</span>;
  }
  if (isCriticalHigh) {
    return <span style={{ display: 'inline-flex', alignItems: 'center', backgroundColor: '#FEF2F2', border: `1px solid ${design.colors.danger}`, color: design.colors.danger, padding: '2px 6px', borderRadius: '4px', fontSize: '11px', fontWeight: 'bold' }}>‼ HIGH</span>;
  }
  if (isAbnormalLow) {
    return <span style={{ display: 'inline-flex', alignItems: 'center', backgroundColor: '#FFFBEB', color: '#92400E', padding: '2px 6px', borderRadius: '4px', fontSize: '11px', fontWeight: 'bold' }}>↓</span>;
  }
  if (isAbnormalHigh) {
    return <span style={{ display: 'inline-flex', alignItems: 'center', backgroundColor: '#FFFBEB', color: '#92400E', padding: '2px 6px', borderRadius: '4px', fontSize: '11px', fontWeight: 'bold' }}>↑</span>;
  }
  
  return <span style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#10B981' }} title="Normal"></span>;
};
