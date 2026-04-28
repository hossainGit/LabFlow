import React, { createContext, useContext, useState, useCallback, ReactNode, useEffect } from 'react';
import { design } from '../styles/design';
import { CheckCircle2, AlertTriangle, AlertOctagon, Info, X } from 'lucide-react';

type ToastType = 'success' | 'error' | 'warning' | 'info';

interface Toast {
  id: string;
  type: ToastType;
  title: string;
  message?: string;
}

interface ToastContextType {
  addToast: (type: ToastType, title: string, message?: string) => void;
  removeToast: (id: string) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) throw new Error('useToast must be used within ToastProvider');
  return context;
};

export const ToastProvider = ({ children }: { children: ReactNode }) => {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const addToast = useCallback((type: ToastType, title: string, message?: string) => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts(prev => [...prev.slice(-3), { id, type, title, message }]); // max 4
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ addToast, removeToast }}>
      {children}
      <div style={{
        position: 'fixed',
        bottom: design.spacing.md,
        right: design.spacing.md,
        display: 'flex',
        flexDirection: 'column',
        gap: design.spacing.sm,
        zIndex: 9999,
        maxWidth: '360px',
        width: '100%',
      }}>
        {toasts.map(toast => (
          <ToastItem key={toast.id} toast={toast} onRemove={removeToast} />
        ))}
      </div>
    </ToastContext.Provider>
  );
};

const ToastItem: React.FC<{ toast: Toast, onRemove: (id: string) => void }> = ({ toast, onRemove }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onRemove(toast.id);
    }, toast.type === 'error' ? 6000 : 4000);
    return () => clearTimeout(timer);
  }, [toast.id, toast.type, onRemove]);

  const colors = {
    success: { bg: design.colors.successBg, border: design.colors.successBorder, text: design.colors.text, icon: design.colors.successSolid, Icon: CheckCircle2 },
    error: { bg: design.colors.dangerBg, border: design.colors.dangerBorder, text: design.colors.text, icon: design.colors.dangerSolid, Icon: AlertOctagon },
    warning: { bg: design.colors.warningBg, border: design.colors.warningBorder, text: design.colors.text, icon: design.colors.warningSolid, Icon: AlertTriangle },
    info: { bg: design.colors.infoBg, border: design.colors.infoBorder, text: design.colors.text, icon: design.colors.infoSolid, Icon: Info },
  };

  const style = colors[toast.type];
  const Icon = style.Icon;

  return (
    <div style={{
      background: style.bg,
      border: `1px solid ${style.border}`,
      borderRadius: design.borderRadius.lg,
      padding: '12px 16px',
      boxShadow: '0 4px 12px rgba(15,14,12,0.1)',
      display: 'flex',
      alignItems: 'flex-start',
      gap: '12px',
      position: 'relative',
      animation: 'slideInRight 200ms ease-out forwards',
    }}>
      <Icon size={18} color={style.icon} style={{ flexShrink: 0, marginTop: '2px' }} />
      <div style={{ flexGrow: 1 }}>
        <div style={{ fontFamily: design.fonts.ui, fontWeight: 500, fontSize: '14px', color: style.text, marginBottom: toast.message ? '4px' : '0' }}>{toast.title}</div>
        {toast.message && <div style={{ fontFamily: design.fonts.ui, fontSize: '13px', color: design.colors.textMuted }}>{toast.message}</div>}
      </div>
      <button 
        onClick={() => onRemove(toast.id)}
        style={{ background: 'transparent', border: 'none', padding: 0, cursor: 'pointer', color: design.colors.textMuted, marginTop: '2px' }}
      >
        <X size={14} />
      </button>
      <div style={{
        position: 'absolute', bottom: 0, left: 0, height: '2px', backgroundColor: style.icon,
        animation: `shrink ${toast.type === 'error' ? '6s' : '4s'} linear forwards`,
        borderRadius: '0 0 0 8px'
      }} />
      <style>{`
        @keyframes slideInRight { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
        @keyframes shrink { from { width: 100%; } to { width: 0%; } }
      `}</style>
    </div>
  );
};
