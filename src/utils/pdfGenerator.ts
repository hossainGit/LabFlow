import { Report, Patient, Test, Lab, User } from '../types';
import { design } from '../styles/design';

export const generateReportPDF = (report: Report, patient: Patient, test: Test, lab: Lab, pathologist: User) => {
  const iframe = document.createElement('iframe');
  iframe.style.display = 'none';
  document.body.appendChild(iframe);

  const isApproved = report.status === 'APPROVED' || report.status === 'DELIVERED';
  
  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>Report - ${patient.name}</title>
      <style>
        body { font-family: ${design.fonts.ui}; color: ${design.colors.text}; margin: 0; padding: 40px; }
        .letterhead { border-bottom: 2px solid ${design.colors.primary}; padding-bottom: 24px; margin-bottom: 24px; display: flex; justify-content: space-between; align-items: flex-start; }
        .lab-name { font-family: ${design.fonts.display}; font-size: 28px; color: ${design.colors.primary}; font-weight: 700; margin: 0; }
        .lab-details { color: ${design.colors.textMuted}; font-size: 13px; margin-top: 4px; }
        .report-title { font-family: ${design.fonts.display}; font-size: 24px; margin: 0 0 8px; color: ${design.colors.textMuted}; text-align: right; }
        
        .patient-info { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-bottom: 32px; background: ${design.colors.surface}; padding: 16px; border-radius: 8px; }
        .info-label { font-size: 10px; color: ${design.colors.textMuted}; text-transform: uppercase; margin-bottom: 4px; }
        .info-value { font-size: 13px; font-weight: 500; }
        
        .test-header { font-size: 18px; font-weight: 600; margin-bottom: 16px; text-transform: uppercase; color: ${design.colors.text}; border-bottom: 1px solid ${design.colors.border}; padding-bottom: 8px; }
        
        table { width: 100%; border-collapse: collapse; margin-bottom: 32px; font-size: 13px; text-align: left; }
        th { font-size: 11px; text-transform: uppercase; color: ${design.colors.textMuted}; padding: 10px 8px; border-bottom: 2px solid ${design.colors.border}; }
        td { padding: 12px 8px; border-bottom: 1px solid ${design.colors.border}; }
        .col-param { width: 40%; font-weight: 500; }
        .col-res { width: 20%; font-family: ${design.fonts.mono}; font-weight: bold; }
        .col-unit { width: 15%; color: ${design.colors.textMuted}; }
        .col-ref { width: 20%; color: ${design.colors.textMuted}; font-size: 12px; }
        .col-flag { width: 5%; font-weight: bold; color: ${design.colors.danger}; }
        
        .interpretation-box { margin-bottom: 40px; }
        .interpretation-title { font-size: 12px; text-transform: uppercase; color: ${design.colors.textMuted}; margin-bottom: 8px; font-weight: 600; }
        .interpretation-text { font-size: 13px; line-height: 1.6; padding: 12px; background: ${design.colors.surface}; border-radius: 4px; border-left: 3px solid ${design.colors.primary}; }
        
        .footer { margin-top: 60px; display: flex; justify-content: space-between; align-items: flex-end; }
        .signature { text-align: right; }
        .sig-name { font-family: 'Georgia', serif; font-style: italic; font-size: 20px; color: ${design.colors.primary}; margin-bottom: 4px; }
        .sig-line { width: 150px; border-bottom: 1px solid ${design.colors.border}; margin: 8px 0 8px auto; }
        .sig-role { font-size: 11px; color: ${design.colors.textMuted}; }
        .approved-badge { display: inline-block; padding: 4px 8px; background: #ECFDF5; color: #065F46; font-size: 10px; font-weight: bold; border-radius: 4px; margin-top: 8px; border: 1px solid #A7F3D0; }
        
        .watermark { position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%) rotate(-30deg); font-size: 100px; color: rgba(0,0,0,0.05); font-weight: bold; z-index: -1; pointer-events: none; }
        
        .qr-placeholder { width: 50px; height: 50px; display: grid; grid-template-columns: repeat(5, 1fr); gap: 2px; }
        .qr-placeholder div { background: ${design.colors.text}; }
        .qr-placeholder .white { background: #fff !important; }
        
        @media print { 
          body { -webkit-print-color-adjust: exact; padding: 0; } 
          @page { margin: 20mm; }
        }
      </style>
    </head>
    <body>
      ${!isApproved ? '<div class="watermark">DRAFT REPORT</div>' : ''}
      
      <div class="letterhead">
        <div>
          <h1 class="lab-name">${lab.name}</h1>
          <div class="lab-details">${lab.address}<br/>Phone: ${lab.phone}</div>
        </div>
        <div>
          <h2 class="report-title">LABORATORY REPORT</h2>
          <div style="font-size: 12px; text-align: right; color: ${design.colors.textMuted};">
            Date: ${new Intl.DateTimeFormat('en-BD', { dateStyle: 'medium' }).format(new Date(report.createdAt))}
          </div>
        </div>
      </div>

      <div class="patient-info">
        <div>
          <div class="info-label">Patient Name</div>
          <div class="info-value" style="font-size: 16px;">${patient.name}</div>
        </div>
        <div>
          <div class="info-label">UHID / Age / Gender</div>
          <div class="info-value">${patient.uhid} &nbsp;|&nbsp; ${patient.age} ${patient.ageUnit.charAt(0)} / ${patient.gender.charAt(0)}</div>
        </div>
        <div>
          <div class="info-label">Referring Doctor</div>
          <div class="info-value">Self / OPD</div>
        </div>
        <div>
          <div class="info-label">Sample ID</div>
          <div class="info-value" style="font-family: ${design.fonts.mono};">${report.id.replace('rep-', 'SID-')}</div>
        </div>
      </div>

      <div class="test-header">${test.name} <span style="font-size: 12px; color: ${design.colors.textMuted}; font-weight: normal; margin-left: 8px;">(${test.department})</span></div>

      <table>
        <thead>
          <tr>
            <th class="col-param">Parameter</th>
            <th class="col-res">Result</th>
            <th class="col-unit">Unit</th>
            <th class="col-ref">Reference Range</th>
            <th class="col-flag">Flag</th>
          </tr>
        </thead>
        <tbody>
          ${test.parameters.map((p: any) => {
            const val = report.results?.[p.id];
            const numVal = Number(val);
            let flag = '';
            let styleStr = '';
            
            if (val !== undefined && val !== '' && p.type === 'NUMERIC') {
              const isCritLow = p.minNormal !== undefined && numVal < p.minNormal * 0.8;
              const isCritHigh = p.maxNormal !== undefined && numVal > p.maxNormal * 1.2;
              const isLow = p.minNormal !== undefined && numVal < p.minNormal && !isCritLow;
              const isHigh = p.maxNormal !== undefined && numVal > p.maxNormal && !isCritHigh;
              
              if (isCritLow || isCritHigh) {
                flag = isCritLow ? 'L' : 'H';
                styleStr = 'color: #DC2626; font-weight: bold; background: #FEF2F2;';
              } else if (isLow || isHigh) {
                flag = isLow ? 'L' : 'H';
                styleStr = 'color: #D97706; font-weight: bold; background: #FFFBEB;';
              }
            }
            
            return `
              <tr style="${styleStr}">
                <td class="col-param">${p.name}</td>
                <td class="col-res">${val || '-'}</td>
                <td class="col-unit">${p.unit || ''}</td>
                <td class="col-ref">${p.minNormal !== undefined && p.maxNormal !== undefined ? p.minNormal + ' - ' + p.maxNormal : (p.normalValue || '-')}</td>
                <td class="col-flag">${flag}</td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>

      ${report.interpretation ? `
        <div class="interpretation-box">
          <div class="interpretation-title">Interpretation / Remarks</div>
          <div class="interpretation-text">${report.interpretation.replace(/\n/g, '<br/>')}</div>
        </div>
      ` : ''}

      <div class="footer">
        <div style="font-size: 11px; color: ${design.colors.textMuted}; display: flex; gap: 16px; align-items: center;">
          <div class="qr-placeholder">
            <div></div><div class="white"></div><div></div><div class="white"></div><div></div>
            <div class="white"></div><div></div><div class="white"></div><div></div><div class="white"></div>
            <div></div><div></div><div class="white"></div><div></div><div></div>
            <div class="white"></div><div></div><div></div><div class="white"></div><div></div>
            <div></div><div class="white"></div><div></div><div class="white"></div><div></div>
          </div>
          <div>
            <div style="font-family: ${design.fonts.mono}; margin-bottom: 4px;">TOKEN: ${report.reportQrToken || 'N/A'}</div>
            Scan QR or verify token online.
          </div>
        </div>
        <div class="signature">
          ${isApproved ? `
            <div class="sig-name">${pathologist.name}</div>
            <div class="sig-line"></div>
            <div class="sig-role">Consultant Pathologist</div>
            <div class="approved-badge">ELECTRONICALLY APPROVED</div>
          ` : `
            <div style="color: ${design.colors.danger}; font-weight: bold; font-size: 14px;">NOT APPROVED</div>
            <div class="sig-role">Pending Pathologist Review</div>
          `}
        </div>
      </div>
    </body>
    </html>
  `;

  if (iframe.contentWindow) {
    iframe.contentWindow.document.open();
    iframe.contentWindow.document.write(htmlContent);
    iframe.contentWindow.document.close();
    
    iframe.onload = () => {
      setTimeout(() => {
        iframe.contentWindow?.focus();
        iframe.contentWindow?.print();
        setTimeout(() => {
          document.body.removeChild(iframe);
        }, 1000);
      }, 500); // small delay to render
    };
  }
};
