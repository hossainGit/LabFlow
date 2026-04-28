import React, { createContext, useReducer, ReactNode } from 'react';
import { Patient, AgeUnit, Gender } from '../types';
import { mockPatients } from '../data/mockData';

interface PatientState {
  patients: Patient[];
  searchQuery: string;
}

type Action = 
  | { type: 'ADD_PATIENT'; payload: Patient }
  | { type: 'UPDATE_PATIENT'; payload: { id: string; data: Partial<Patient> } }
  | { type: 'SET_SEARCH'; payload: string };

const reducer = (state: PatientState, action: Action): PatientState => {
  switch(action.type) {
    case 'ADD_PATIENT': 
      return { ...state, patients: [action.payload, ...state.patients] };
    case 'UPDATE_PATIENT': 
      return { 
        ...state, 
        patients: state.patients.map(p => p.id === action.payload.id ? { ...p, ...action.payload.data } : p) 
      };
    case 'SET_SEARCH': 
      return { ...state, searchQuery: action.payload };
    default: 
      return state;
  }
};

export const PatientContext = createContext<any>(null);

export const PatientProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(reducer, { patients: mockPatients, searchQuery: '' });

  const addPatient = (data: Omit<Patient, 'id' | 'uhid'>) => {
    const nextNum = state.patients.length + 1;
    const uhid = `CP-${nextNum.toString().padStart(4, '0')}`;
    const newPatient: Patient = {
      ...data,
      id: `pat-${Date.now()}`,
      uhid
    };
    dispatch({ type: 'ADD_PATIENT', payload: newPatient });
    return newPatient;
  };

  const updatePatient = (id: string, data: Partial<Patient>) => {
    dispatch({ type: 'UPDATE_PATIENT', payload: { id, data } });
  };

  const setSearch = (query: string) => dispatch({ type: 'SET_SEARCH', payload: query });

  const filtered = state.patients.filter(p => 
    p.name.toLowerCase().includes(state.searchQuery.toLowerCase()) || 
    p.phone.includes(state.searchQuery) ||
    p.uhid.toLowerCase().includes(state.searchQuery.toLowerCase())
  );

  return (
    <PatientContext.Provider value={{
      patients: state.patients,
      filtered,
      searchQuery: state.searchQuery,
      addPatient,
      updatePatient,
      setSearch
    }}>
      {children}
    </PatientContext.Provider>
  );
};
