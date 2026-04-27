import React, { createContext, useContext, useEffect, useReducer, ReactNode } from 'react';
import { User, Lab, Role } from '../types';
import { mockUsers, mockLabs } from '../data/mockData';

interface AuthState {
  currentUser: User | null;
  currentLab: Lab | null;
  isLoading: boolean;
}

type AuthAction = 
  | { type: 'LOGIN'; payload: { user: User; lab: Lab } }
  | { type: 'LOGOUT' }
  | { type: 'SET_LOADING'; payload: boolean };

interface AuthContextType extends AuthState {
  login: (email: string) => boolean;
  logout: () => void;
  hasPermission: (action: string) => boolean;
}

const initialState: AuthState = {
  currentUser: null,
  currentLab: null,
  isLoading: true,
};

const authReducer = (state: AuthState, action: AuthAction): AuthState => {
  switch (action.type) {
    case 'LOGIN':
      return { ...state, currentUser: action.payload.user, currentLab: action.payload.lab, isLoading: false };
    case 'LOGOUT':
      return { ...state, currentUser: null, currentLab: null, isLoading: false };
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    default:
      return state;
  }
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  useEffect(() => {
    // Load from local storage
    const storedUserId = localStorage.getItem('labflow_user_id');
    if (storedUserId) {
      const user = mockUsers.find(u => u.id === storedUserId);
      const lab = mockLabs[0]; // Currently just 1 lab
      if (user && user.isActive) {
        dispatch({ type: 'LOGIN', payload: { user, lab } });
        return;
      }
    }
    dispatch({ type: 'SET_LOADING', payload: false });
  }, []);

  const login = (email: string) => {
    // Password ignored for mock
    const user = mockUsers.find(u => u.email === email && u.isActive);
    if (user) {
      const lab = mockLabs[0];
      localStorage.setItem('labflow_user_id', user.id);
      dispatch({ type: 'LOGIN', payload: { user, lab } });
      return true;
    }
    return false;
  };

  const logout = () => {
    localStorage.removeItem('labflow_user_id');
    dispatch({ type: 'LOGOUT' });
  };

  const hasPermission = (action: string): boolean => {
    if (!state.currentUser) return false;
    const role = state.currentUser.role;
    
    if (role === Role.ADMIN) return true;
    
    switch (action) {
      case 'reports.approve':
        return role === Role.PATHOLOGIST;
      case 'reports.view_all':
        return role === Role.PATHOLOGIST || role === Role.TECHNICIAN || role === Role.RECEPTIONIST;
      case 'results.enter':
        return role === Role.TECHNICIAN;
      case 'worklist.view':
        return role === Role.TECHNICIAN || role === Role.PATHOLOGIST || role === Role.PHLEBOTOMIST;
      case 'patients.register':
        return role === Role.RECEPTIONIST;
      case 'bills.create':
        return role === Role.RECEPTIONIST;
      case 'samples.collect':
        return role === Role.PHLEBOTOMIST || role === Role.TECHNICIAN;
      case 'doctor.view':
        return role === Role.DOCTOR;
      default:
        return false;
    }
  };

  return (
    <AuthContext.Provider value={{ ...state, login, logout, hasPermission }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
