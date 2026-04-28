import React, { createContext, useReducer, ReactNode } from 'react';
import { Report, ReportStatus } from '../types';
import { mockReports } from '../data/mockData';

interface ReportState {
  reports: Report[];
  loading: boolean;
}

type Action = 
  | { type: 'CREATE_REPORT'; payload: Report }
  | { type: 'UPDATE_RESULTS'; payload: { id: string; results: Record<string, string|number>; interpretation?: string; status?: ReportStatus } }
  | { type: 'SUBMIT_FOR_REVIEW'; payload: { id: string } }
  | { type: 'APPROVE_REPORT'; payload: { id: string; pathologistId: string; approvedAt: string; token: string } }
  | { type: 'REJECT_REPORT'; payload: { id: string } }
  | { type: 'DELIVER_REPORT'; payload: { id: string } }
  | { type: 'SET_LOADING'; payload: boolean };

const reducer = (state: ReportState, action: Action): ReportState => {
  switch (action.type) {
    case 'CREATE_REPORT':
      return { ...state, reports: [...state.reports, action.payload] };
    case 'UPDATE_RESULTS':
      return {
        ...state,
        reports: state.reports.map(r => r.id === action.payload.id ? { 
          ...r, 
          results: { ...r.results, ...action.payload.results }, 
          interpretation: action.payload.interpretation !== undefined ? action.payload.interpretation : r.interpretation,
          status: action.payload.status || r.status,
          updatedAt: new Date().toISOString()
        } : r)
      };
    case 'SUBMIT_FOR_REVIEW':
      return {
        ...state,
        reports: state.reports.map(r => r.id === action.payload.id ? { ...r, status: ReportStatus.UNDER_REVIEW, updatedAt: new Date().toISOString() } : r)
      };
    case 'APPROVE_REPORT':
      return {
        ...state,
        reports: state.reports.map(r => r.id === action.payload.id ? {
          ...r,
          status: ReportStatus.APPROVED,
          approvedBy: action.payload.pathologistId,
          approvedAt: action.payload.approvedAt,
          reportQrToken: action.payload.token,
          updatedAt: new Date().toISOString()
        } : r)
      };
    case 'REJECT_REPORT':
      return {
        ...state,
        reports: state.reports.map(r => r.id === action.payload.id ? { ...r, status: ReportStatus.DRAFT, updatedAt: new Date().toISOString() } : r)
      };
    case 'DELIVER_REPORT':
      return {
        ...state,
        reports: state.reports.map(r => r.id === action.payload.id ? { ...r, status: ReportStatus.DELIVERED, updatedAt: new Date().toISOString() } : r)
      };
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    default:
      return state;
  }
};

export const ReportContext = createContext<any>(null);

export const ReportProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(reducer, { reports: mockReports, loading: false });

  return (
    <ReportContext.Provider value={{
      reports: state.reports,
      loading: state.loading,
      dispatch
    }}>
      {children}
    </ReportContext.Provider>
  );
};
