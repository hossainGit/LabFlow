import React from 'react';
import { TestStatus, ReportStatus } from '../../types';
import { design } from '../../styles/design';

interface Props {
  status: TestStatus | ReportStatus;
}

export const StatusStepper = ({ status }: Props) => {
  const steps = [
    { id: 'SAMPLE_COLLECTED', label: 'Sample' },
    { id: 'IN_PROGRESS', label: 'In Progress' },
    { id: 'DRAFT', label: 'Draft' },
    { id: 'UNDER_REVIEW', label: 'Review' },
    { id: 'APPROVED', label: 'Approved' },
    { id: 'DELIVERED', label: 'Delivered' }
  ];

  const getStepIndex = () => {
    switch(status) {
      case 'PENDING': return -1;
      case 'SAMPLE_COLLECTED': return 0;
      case 'IN_PROGRESS': return 1;
      case 'DRAFT': return 2;
      case 'UNDER_REVIEW': return 3;
      case 'APPROVED': return 4;
      case 'DELIVERED': return 5;
      default: return -1;
    }
  };

  const currentIndex = getStepIndex();

  return (
    <div style={{ display: 'flex', alignItems: 'center', width: '100%', gap: '4px' }}>
      {steps.map((step, idx) => {
        const isCompleted = idx < currentIndex;
        const isCurrent = idx === currentIndex;
        const color = isCompleted ? design.colors.primary : isCurrent ? design.colors.accent : design.colors.border;
        
        return (
          <div key={step.id} style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
               <div style={{ width: '100%', height: '4px', backgroundColor: color, borderRadius: '2px', marginBottom: '4px' }}></div>
               <span style={{ fontSize: '10px', color: isCurrent ? design.colors.text : design.colors.textMuted, fontWeight: isCurrent ? 600 : 400 }}>
                 {step.label}
               </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};
