import { useAppStore } from '../store/AppStore';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockUsers } from '../data/mockData';
import { design } from '../styles/design';

export const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAppStore();
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (login(email)) {
      navigate('/');
    } else {
      setError('Invalid credentials');
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: design.colors.surface
    }}>
      <div style={{
        background: design.colors.white,
        padding: '40px',
        borderRadius: design.borderRadius.lg,
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        width: '100%',
        maxWidth: '400px'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <h1 style={{ fontSize: '24px', color: design.colors.primary, margin: '0 0 8px 0', fontWeight: 'bold' }}>LabFlow</h1>
          <p style={{ color: design.colors.textMuted, margin: 0 }}>Sign in to continue</p>
        </div>

        {error && (
          <div style={{ padding: '12px', background: '#FEF2F2', color: design.colors.danger, borderRadius: '4px', marginBottom: '16px', fontSize: '14px' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleLogin}>
          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500, color: design.colors.text }}>Email</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{
                width: '100%',
                padding: '10px 12px',
                border: `1px solid ${design.colors.border}`,
                borderRadius: design.borderRadius.sm,
                fontSize: '14px',
                boxSizing: 'border-box'
              }}
              required
            />
          </div>
          <div style={{ marginBottom: '24px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500, color: design.colors.text }}>Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{
                width: '100%',
                padding: '10px 12px',
                border: `1px solid ${design.colors.border}`,
                borderRadius: design.borderRadius.sm,
                fontSize: '14px',
                boxSizing: 'border-box'
              }}
              required
            />
          </div>
          <button 
            type="submit"
            style={{
              width: '100%',
              padding: '12px',
              backgroundColor: design.colors.primary,
              color: design.colors.white,
              border: 'none',
              borderRadius: design.borderRadius.sm,
              fontSize: '16px',
              fontWeight: 500,
              cursor: 'pointer'
            }}
          >
            Sign In
          </button>
        </form>

        <div style={{ marginTop: '32px' }}>
          <h3 style={{ fontSize: '12px', textTransform: 'uppercase', color: design.colors.textMuted, borderBottom: `1px solid ${design.colors.border}`, paddingBottom: '8px', marginBottom: '12px' }}>Demo Accounts:</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: '13px' }}>
            {mockUsers.map(u => (
              <li key={u.id} style={{ marginBottom: '8px', display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontWeight: 500 }}>{u.role}</span>
                <span 
                  style={{ color: design.colors.primary, cursor: 'pointer', textDecoration: 'underline' }}
                  onClick={() => { setEmail(u.email); setPassword('password'); }}
                >
                  {u.email}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
