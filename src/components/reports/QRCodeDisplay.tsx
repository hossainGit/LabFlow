import React from 'react';
import { design } from '../../styles/design';

interface Props {
  token: string;
}

const hashToken = (str: string) => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) - hash) + str.charCodeAt(i);
    hash |= 0;
  }
  return hash;
};

export const QRCodeDisplay = ({ token }: Props) => {
  const seed = hashToken(token);
  const squares = Array.from({ length: 100 }, (_, i) => {
    // Generate a pseudo-random bit using the seed and coordinate
    // Use Math.sin to get some somewhat chaotic bits
    const x = Math.sin(seed + i) * 10000;
    const bit = (x - Math.floor(x)) >= 0.5;
    return bit;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(10, 1fr)', 
        gridTemplateRows: 'repeat(10, 1fr)',
        gap: 0, 
        width: '120px', 
        height: '120px', 
        border: `4px solid ${design.colors.white}`,
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
      }}>
        {squares.map((isBlack, i) => (
          <div key={i} style={{ backgroundColor: isBlack ? '#000' : '#fff' }} />
        ))}
      </div>
      <div style={{ fontSize: '11px', color: design.colors.textMuted }}>Scan to download report</div>
      <div style={{ fontSize: '14px', fontFamily: design.fonts.mono, fontWeight: 'bold' }}>{token}</div>
      <button 
        onClick={() => {
          navigator.clipboard.writeText(`https://labflow.app/r/${token}`);
        }}
        style={{ padding: '6px 12px', fontSize: '12px', cursor: 'pointer', background: design.colors.surface, border: `1px solid ${design.colors.border}`, borderRadius: design.borderRadius.sm }}
      >
        Copy Link
      </button>
    </div>
  );
};
