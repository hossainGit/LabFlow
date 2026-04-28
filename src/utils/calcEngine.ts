export const isAbnormal = (value: number, min?: number, max?: number): boolean => {
  if (min !== undefined && value < min) return true;
  if (max !== undefined && value > max) return true;
  return false;
};

export const isCritical = (value: number, min?: number, max?: number): 'low' | 'high' | 'normal' => {
  // critical = outside range by more than 20%
  if (min !== undefined && value < min * 0.8) return 'low';
  if (max !== undefined && value > max * 1.2) return 'high';
  return 'normal';
};

// IDs mapped from mock tests for derived calculations
// In real life, might use specific test parameter mappings or formulas
const PARAM_MAP = {
  HGB: 'p1',
  RBC: 'p3',
  HCT: 'p10', // PCV
  TC: 'p25', // Total Cholesterol
  TG: 'p26', // Triglycerides
  HDL: 'p27', // HDL
  TBIL: 'p11',
  DBIL: 'p12',
  IBIL: 'p999' // Not in mock directly, just an example
};

export const calculateDerivedParams = (testShortName: string, results: Record<string, number|string>): Record<string, number> => {
  const derived: Record<string, number> = {};

  if (testShortName === 'CBC') {
    const hgb = parseFloat(String(results[PARAM_MAP.HGB] || '0'));
    const rbc = parseFloat(String(results[PARAM_MAP.RBC] || '0'));
    const hct = parseFloat(String(results[PARAM_MAP.HCT] || '0'));

    if (hgb > 0 && rbc > 0 && results[PARAM_MAP.HGB] && results[PARAM_MAP.RBC]) {
      derived['MCH'] = Number(((hgb / rbc) * 10).toFixed(2));
    }
    if (hgb > 0 && hct > 0 && results[PARAM_MAP.HGB] && results[PARAM_MAP.HCT]) {
      derived['MCHC'] = Number(((hgb / hct) * 100).toFixed(2));
    }
    if (hct > 0 && rbc > 0 && results[PARAM_MAP.HCT] && results[PARAM_MAP.RBC]) {
      derived['MCV'] = Number(((hct / rbc) * 10).toFixed(2));
    }
  }

  if (testShortName === 'Lipid') { // Lipid Profile
    const tc = parseFloat(String(results[PARAM_MAP.TC] || '0'));
    const tg = parseFloat(String(results[PARAM_MAP.TG] || '0'));
    const hdl = parseFloat(String(results[PARAM_MAP.HDL] || '0'));

    if (tc > 0 && tg > 0 && hdl > 0 && results[PARAM_MAP.TC] && results[PARAM_MAP.TG] && results[PARAM_MAP.HDL]) {
      derived['LDL'] = Number((tc - hdl - (tg / 5)).toFixed(1));
    }
  }

  if (testShortName === 'LFT') {
    // Note: prompt says calculate Direct Bilirubin = Total - Indirect, BUT usually Total and Direct are measured.
    // If we pretend Indirect is entered as well to follow instructions:
    const tb = parseFloat(String(results[PARAM_MAP.TBIL] || '0'));
    const ib = parseFloat(String(results[PARAM_MAP.IBIL] || '0')); // If user entered Indirect somewhere
    
    if (tb > 0 && ib > 0 && results[PARAM_MAP.TBIL] && results[PARAM_MAP.IBIL]) {
        derived[PARAM_MAP.DBIL] = Number((tb - ib).toFixed(2));
    }
  }

  return derived;
};
