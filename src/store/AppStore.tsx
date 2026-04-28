import React, { createContext, useContext, ReactNode } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { usePatients } from '../hooks/usePatients';
import { useBilling } from '../hooks/useBilling';
import { useReports } from '../hooks/useReports';

const AppStoreContext = createContext<any>(undefined);

export const AppStoreProvider = ({ children }: { children: ReactNode }) => {
  const auth = useAuth();
  const patients = usePatients();
  const billing = useBilling();
  const reports = useReports();

  // Combine them safely. Note: methods might overlap if named same, but mostly they are unique.
  const storeValue = {
    ...auth,
    ...patients,
    ...billing,
    ...reports
  };

  return (
    <AppStoreContext.Provider value={storeValue}>
      {children}
    </AppStoreContext.Provider>
  );
};

export const useAppStore = () => {
  const context = useContext(AppStoreContext);
  if (!context) throw new Error('useAppStore must be used within AppStoreProvider');
  return context;
};
