import React, { createContext, useReducer, ReactNode } from 'react';
import { Bill, PaymentMode, BillStatus, TestStatus } from '../types';
import { mockBills } from '../data/mockData';

interface BillingState {
  bills: Bill[];
}

type Action = 
  | { type: 'ADD_BILL'; payload: Bill }
  | { type: 'UPDATE_BILL_PAYMENT'; payload: { id: string; amount: number; mode: PaymentMode } }
  | { type: 'CANCEL_BILL'; payload: { id: string; reason: string } }
  | { type: 'UPDATE_VISIT_TEST_STATUS'; payload: { billId: string; visitTestId: string; status: TestStatus } };

const reducer = (state: BillingState, action: Action): BillingState => {
  switch (action.type) {
    case 'ADD_BILL': 
      return { ...state, bills: [action.payload, ...state.bills] };
    case 'UPDATE_BILL_PAYMENT':
      return { 
        ...state, 
        bills: state.bills.map(b => {
          if (b.id !== action.payload.id) return b;
          const newPaid = b.paidAmount + action.payload.amount;
          return {
            ...b,
            paidAmount: newPaid,
            status: newPaid >= b.totalAmount ? BillStatus.PAID : BillStatus.PARTIAL,
            paymentMode: action.payload.mode // Record latest mode
          };
        }) 
      };
    case 'CANCEL_BILL':
      return {
        ...state,
        bills: state.bills.map(b => b.id === action.payload.id ? { ...b, status: BillStatus.CANCELLED } : b)
      };
    case 'UPDATE_VISIT_TEST_STATUS':
      return {
        ...state,
        bills: state.bills.map(b => b.id === action.payload.billId ? {
          ...b,
          visitTests: b.visitTests.map(vt => vt.id === action.payload.visitTestId ? { ...vt, status: action.payload.status } : vt)
        } : b)
      };
    default: 
      return state;
  }
};

export const BillingContext = createContext<any>(null);

export const BillingProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(reducer, { bills: mockBills });

  const addBill = (data: Omit<Bill, 'id' | 'billNumber' | 'billQrToken'>) => {
    const today = new Date();
    const dateStr = `${today.getFullYear()}${(today.getMonth()+1).toString().padStart(2, '0')}${today.getDate().toString().padStart(2, '0')}`;
    const seq = state.bills.filter(b => b.billNumber.includes(dateStr)).length + 1;
    const billNumber = `INV-${dateStr}-${seq.toString().padStart(3, '0')}`;
    const billQrToken = Math.random().toString(36).substring(2, 10).toUpperCase();

    const newBill: Bill = {
      ...data,
      id: `bill-${Date.now()}`,
      billNumber,
      billQrToken
    };
    dispatch({ type: 'ADD_BILL', payload: newBill });
    return newBill;
  };

  const recordPayment = (id: string, amount: number, mode: PaymentMode) => {
    dispatch({ type: 'UPDATE_BILL_PAYMENT', payload: { id, amount, mode } });
  };

  const cancelBill = (id: string, reason: string) => {
    dispatch({ type: 'CANCEL_BILL', payload: { id, reason } });
    console.log(`[ACTIVITY LOG] Bill ${id} cancelled. Reason: ${reason}`); // Mock activity log
  };

  const updateVisitTestStatus = (billId: string, visitTestId: string, status: TestStatus) => {
    dispatch({ type: 'UPDATE_VISIT_TEST_STATUS', payload: { billId, visitTestId, status } });
  };

  return (
    <BillingContext.Provider value={{ bills: state.bills, addBill, recordPayment, cancelBill, updateVisitTestStatus }}>
      {children}
    </BillingContext.Provider>
  );
};
