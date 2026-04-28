import { Test, Patient } from '../types';

export const checkTemplateCompatibility = (test: Test, patient: Patient): { allowed: boolean; reason?: string } => {
  if (test.genderRestriction && test.genderRestriction !== patient.gender) {
     return { allowed: false, reason: `Test restricted to ${test.genderRestriction} gender, patient is ${patient.gender}.` };
  }
  
  let patientAgeYears = patient.age;
  if (patient.ageUnit === 'MONTHS') patientAgeYears = patient.age / 12;
  if (patient.ageUnit === 'DAYS') patientAgeYears = patient.age / 365;

  if (test.ageMin !== undefined && patientAgeYears < test.ageMin) {
    return { allowed: false, reason: `Test restricted to minimum age ${test.ageMin} years.` };
  }

  if (test.ageMax !== undefined && patientAgeYears > test.ageMax) {
    return { allowed: false, reason: `Test restricted to maximum age ${test.ageMax} years.` };
  }

  return { allowed: true };
};
