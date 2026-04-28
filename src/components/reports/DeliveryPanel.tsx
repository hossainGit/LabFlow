import { useAppStore } from '../../store/AppStore';
import React, { useState } from 'react';
import { design } from '../../styles/design';

interface Props {
  reportId: string;
  visitTestId: string;
  patientPhone: string;
  patientEmail: string;
}

export const DeliveryPanel = ({ reportId, visitTestId, patientPhone, patientEmail }: Props) => {
  const { deliverReport } = useAppStore();
  const [channels, setChannels] = useState<{whatsapp: boolean, sms: boolean, email: boolean}>({
    whatsapp: !!patientPhone,
    sms: !!patientPhone,
    email: !!patientEmail
  });

  const [delivered, setDelivered] = useState(false);
  const [history, setHistory] = useState<{channel: string, time: string}[]>([]);

  const handleSend = () => {
    const selected = Object.keys(channels).filter(k => channels[k as keyof typeof channels]);
    if (selected.length === 0) return alert('Select at least one delivery channel.');
    
    const now = new Intl.DateTimeFormat('en-BD', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date());
    const newHistory = [...history];

    if (channels.whatsapp) {
      console.log(`WhatsApp: Sending to ${patientPhone} — [PDF link]`);
      newHistory.push({ channel: 'WhatsApp', time: now });
    }
    if (channels.sms) {
      console.log(`SMS: Your report is ready. Download: labflow.app/r/[qrToken]`);
      newHistory.push({ channel: 'SMS', time: now });
    }
    if (channels.email) {
      console.log(`Email: Sending to ${patientEmail}`);
      newHistory.push({ channel: 'Email', time: now });
    }
    
    deliverReport(reportId, visitTestId, selected);
    setDelivered(true);
    setHistory(newHistory);
  };

  return (
    <div style={{ border: `1px solid ${design.colors.border}`, borderRadius: design.borderRadius.lg, padding: design.spacing.xl, background: design.colors.white }}>
      <h4 style={{ margin: '0 0 16px', fontSize: '18px', fontWeight: 600 }}>Report Delivery</h4>
      
      {delivered ? (
         <div style={{ color: design.colors.successText, backgroundColor: design.colors.successBg, border: `1px solid ${design.colors.successBorder}`, borderRadius: design.borderRadius.md, padding: '12px 16px', fontWeight: 500, fontSize: '14px', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
           ✓ Report delivered successfully.
         </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', marginBottom: history.length ? '24px' : '0' }}>
          <div style={{ display: 'flex', gap: '24px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '14px' }}>
              <input type="checkbox" checked={channels.whatsapp} onChange={e => setChannels(c => ({...c, whatsapp: e.target.checked}))} />
              WhatsApp
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '14px' }}>
              <input type="checkbox" checked={channels.sms} onChange={e => setChannels(c => ({...c, sms: e.target.checked}))} />
              SMS
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '14px' }}>
              <input type="checkbox" checked={channels.email} onChange={e => setChannels(c => ({...c, email: e.target.checked}))} />
              Email
            </label>
          </div>
          <button onClick={handleSend} style={{ padding: '10px 20px', background: design.colors.primary, color: design.colors.white, border: 'none', borderRadius: design.borderRadius.md, cursor: 'pointer', width: 'fit-content', fontWeight: 500 }}>
            Send Report
          </button>
        </div>
      )}

      {history.length > 0 && (
        <div style={{ paddingTop: '16px', borderTop: `1px solid ${design.colors.surface}` }}>
          <h5 style={{ margin: '0 0 12px', fontSize: '13px', color: design.colors.textMuted, textTransform: 'uppercase' }}>Delivery History</h5>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {history.map((h, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', background: design.colors.surface, padding: '8px 12px', borderRadius: design.borderRadius.sm }}>
                <span>{h.channel}</span>
                <span style={{ color: design.colors.textMuted }}>{h.time}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
