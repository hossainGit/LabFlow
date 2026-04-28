/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AuthProvider } from './contexts/AuthContext';
import { PatientProvider } from './contexts/PatientContext';
import { BillingProvider } from './contexts/BillingContext';
import { ReportProvider } from './contexts/ReportContext';
import { AppStoreProvider } from './store/AppStore';
import { ToastProvider } from './components/Toast';
import { AppRouter } from './router/AppRouter';

export default function App() {
  return (
    <AuthProvider>
      <BillingProvider>
        <PatientProvider>
          <ReportProvider>
            <AppStoreProvider>
              <ToastProvider>
                <AppRouter />
              </ToastProvider>
            </AppStoreProvider>
          </ReportProvider>
        </PatientProvider>
      </BillingProvider>
    </AuthProvider>
  );
}
