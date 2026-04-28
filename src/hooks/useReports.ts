import { useContext } from 'react';
import { ReportContext } from '../contexts/ReportContext';
import { useBilling } from './useBilling';
import { usePatients } from './usePatients';
import { Report, ReportStatus, TestStatus, VisitTest, Bill } from '../types';
import { mockTests } from '../data/mockData';

export const useReports = () => {
  const context = useContext(ReportContext);
  if (!context) throw new Error("useReports must be used within ReportProvider");
  
  const { bills, updateVisitTestStatus } = useBilling();
  const { patients } = usePatients();

  // Helper to find patient ID from visitTestId
  const getPatientIdForVisitTest = (visitTestId: string): string => {
    for (const b of bills) {
      if (b.visitTests.some((vt: VisitTest) => vt.id === visitTestId)) {
        return b.patientId;
      }
    }
    return '';
  };
  
  const getBillForVisitTest = (visitTestId: string): Bill | undefined => {
    return bills.find((b: Bill) => b.visitTests.some((vt: VisitTest) => vt.id === visitTestId));
  };

  const getWorklist = (filters: { department: string; status: string; dateFrom: string; dateTo: string; search: string }) => {
    let visitTests: Array<VisitTest & { bill: Bill, patient: any, test: any }> = [];
    
    bills.forEach((b: Bill) => {
      const patient = patients.find((p: any) => p.id === b.patientId);
      b.visitTests.forEach((vt: VisitTest) => {
        const test = mockTests.find(t => t.id === vt.testId);
        if (test) {
          visitTests.push({ ...vt, bill: b, patient, test });
        }
      });
    });

    if (filters.department && filters.department !== 'All') {
      visitTests = visitTests.filter(vt => vt.test.department === filters.department);
    }
    if (filters.status && filters.status !== 'All') {
      visitTests = visitTests.filter(vt => vt.status === filters.status);
    }
    if (filters.search) {
      const q = filters.search.toLowerCase();
      visitTests = visitTests.filter(vt => 
        (vt.patient?.name?.toLowerCase() || '').includes(q) || 
        (vt.patient?.uhid?.toLowerCase() || '').includes(q)
      );
    }
    if (filters.dateFrom) {
      const dFrom = new Date(filters.dateFrom).getTime();
      visitTests = visitTests.filter(vt => new Date(vt.bill.createdAt).getTime() >= dFrom);
    }
    if (filters.dateTo) {
      const dTo = new Date(filters.dateTo);
      dTo.setHours(23, 59, 59, 999);
      visitTests = visitTests.filter(vt => new Date(vt.bill.createdAt).getTime() <= dTo.getTime());
    }

    return visitTests.sort((a, b) => new Date(b.bill.createdAt).getTime() - new Date(a.bill.createdAt).getTime());
  };

  const getReportByVisitTestId = (visitTestId: string): Report | undefined => {
    return context.reports.find((r: Report) => r.visitTestId === visitTestId);
  };

  const createReport = (visitTestId: string, patientId: string): Report => {
    const newReport: Report = {
      id: `rep-${Date.now()}`,
      labId: 'lab-1',
      visitTestId,
      patientId,
      results: {},
      status: ReportStatus.DRAFT,
      reportQrToken: '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    context.dispatch({ type: 'CREATE_REPORT', payload: newReport });
    return newReport;
  };

  const saveResults = (reportId: string, results: Record<string, string|number>, interpretation: string) => {
    context.dispatch({ type: 'UPDATE_RESULTS', payload: { id: reportId, results, interpretation, status: ReportStatus.DRAFT } });
  };

  const submitForReview = (reportId: string, visitTestId: string) => {
    context.dispatch({ type: 'SUBMIT_FOR_REVIEW', payload: { id: reportId } });
    const bill = getBillForVisitTest(visitTestId);
    if (bill) updateVisitTestStatus(bill.id, visitTestId, TestStatus.UNDER_REVIEW);
    console.log(`[ACTIVITY LOG] Report ${reportId} submitted for review.`);
  };

  const approveReport = (reportId: string, visitTestId: string, pathologistId: string) => {
    const token = Math.random().toString(36).substring(2, 10).toUpperCase();
    const approvedAt = new Date().toISOString();
    context.dispatch({ type: 'APPROVE_REPORT', payload: { id: reportId, pathologistId, approvedAt, token } });
    
    const bill = getBillForVisitTest(visitTestId);
    if (bill) {
      updateVisitTestStatus(bill.id, visitTestId, TestStatus.DELIVERED);
      const patient = patients.find((p: any) => p.id === bill.patientId);
      if (patient) {
        console.log(`[MOCK SMS] sent to ${patient.phone}: Your test report is approved and ready. Token: ${token}`);
      }
    }
    console.log(`[ACTIVITY LOG] Report ${reportId} approved by ${pathologistId}`);
    // mock PDF generation
    console.log(`[MOCK PDF] Report PDF generated for ${reportId} with QR token ${token}`);
  };

  const rejectReport = (reportId: string, visitTestId: string, reason: string) => {
    context.dispatch({ type: 'REJECT_REPORT', payload: { id: reportId } });
    const bill = getBillForVisitTest(visitTestId);
    if (bill) updateVisitTestStatus(bill.id, visitTestId, TestStatus.IN_PROGRESS);
    console.log(`[ACTIVITY LOG] Report ${reportId} rejected. Reason: ${reason}`);
  };

  const deliverReport = (reportId: string, visitTestId: string, channels: string[]) => {
    context.dispatch({ type: 'DELIVER_REPORT', payload: { id: reportId } });
    const bill = getBillForVisitTest(visitTestId);
    if (bill) updateVisitTestStatus(bill.id, visitTestId, TestStatus.DELIVERED);
    console.log(`[ACTIVITY LOG] Report ${reportId} delivered via ${channels.join(', ')}`);
  };
  
  const startTest = (visitTestId: string) => {
    const bill = getBillForVisitTest(visitTestId);
    if (bill) {
        updateVisitTestStatus(bill.id, visitTestId, TestStatus.IN_PROGRESS);
    }
  };

  const markSampleCollected = (visitTestId: string) => {
    const bill = getBillForVisitTest(visitTestId);
    if (bill) {
        updateVisitTestStatus(bill.id, visitTestId, TestStatus.SAMPLE_COLLECTED);
    }
  };

  return {
    reports: context.reports,
    loading: context.loading,
    getWorklist,
    getReportByVisitTestId,
    createReport,
    saveResults,
    submitForReview,
    approveReport,
    rejectReport,
    deliverReport,
    startTest,
    markSampleCollected,
    updateVisitTestStatus
  };
};
