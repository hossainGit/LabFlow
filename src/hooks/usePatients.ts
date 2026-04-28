import { useContext } from 'react';
import { PatientContext } from '../contexts/PatientContext';
import { useBilling } from './useBilling';

export const usePatients = () => {
  const context = useContext(PatientContext);
  if (!context) throw new Error("usePatients must be used within PatientProvider");
  const billing = useBilling();

  const getPatientById = (id: string) => context.patients.find((p: any) => p.id === id);
  const getPatientVisits = (patientId: string) => {
    return billing.getBillsByPatient(patientId);
  };

  return {
    ...context,
    getPatientById,
    getPatientVisits
  };
};
