import { useContext } from 'react';
import { BillingContext } from '../contexts/BillingContext';
import { Bill } from '../types';

export const useBilling = () => {
  const context = useContext(BillingContext);
  if (!context) throw new Error("useBilling must be used within BillingProvider");

  const getBillById = (id: string) => context.bills.find((b: Bill) => b.id === id);
  const getBillsByPatient = (patientId: string) => context.bills.filter((b: Bill) => b.patientId === patientId);
  
  const getDailyTotal = (date: string) => {
    const target = new Date(date).toDateString();
    return context.bills
      .filter((b: Bill) => new Date(b.createdAt).toDateString() === target && b.status !== 'CANCELLED')
      .reduce((acc: number, bill: Bill) => acc + bill.paidAmount, 0);
  };

  const getPendingPayments = () => context.bills.filter((b: Bill) => b.status === 'PENDING' || b.status === 'PARTIAL');

  return {
    ...context,
    getBillById,
    getBillsByPatient,
    getDailyTotal,
    getPendingPayments,
    updateVisitTestStatus: context.updateVisitTestStatus
  };
};
