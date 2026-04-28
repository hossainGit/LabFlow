import { useAppStore } from '../store/AppStore';
import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { design } from '../styles/design';
import { isCritical, calculateDerivedParams } from '../utils/calcEngine';
import { checkTemplateCompatibility } from '../utils/templateGuard';
import { AbnormalBadge } from '../components/reports/AbnormalBadge';
import { StatusStepper } from '../components/reports/StatusStepper';
import { mockDoctors } from '../data/mockData';

export const ResultEntry = () => {
    const { reportId: visitTestId } = useParams(); // It's actually visitTestId from the router
    const navigate = useNavigate();
    const { hasPermission } = useAppStore();
    
    const { getWorklist, getReportByVisitTestId, createReport, saveResults, submitForReview } = useAppStore();
    
    // Using an empty dependency array search to get all items
    const worklist = getWorklist({ department: 'All', status: 'All', dateFrom: '', dateTo: '', search: '' });
    const vtObj = worklist.find((vt: any) => vt.id === visitTestId);

    const canEdit = hasPermission('results.enter');

    const [results, setResults] = useState<Record<string, string|number>>({});
    const [interpretation, setInterpretation] = useState('');
    const [report, setReport] = useState<any>(null);
    const [isSaving, setIsSaving] = useState(false);

    // Initial setup
    useEffect(() => {
        if (!vtObj) return;
        let rep = getReportByVisitTestId(visitTestId!);
        if (!rep) {
            rep = createReport(visitTestId!, vtObj.patient.id);
        }
        setReport(rep);
        setResults(rep.results || {});
        setInterpretation(rep.interpretation === undefined ? (vtObj.test.interpretationTemplate || '') : rep.interpretation);
    }, [vtObj, visitTestId]);

    // Auto-save logic
    useEffect(() => {
        if (!report || !canEdit) return;
        const interval = setInterval(() => {
            saveResults(report.id, results, interpretation);
        }, 30000); // 30 sec
        return () => clearInterval(interval);
    }, [report, results, interpretation, canEdit]);

    if (!vtObj || !report) return <div style={{ padding: design.spacing.xl, textAlign: 'center' }}>Loading or not found...</div>;

    const test = vtObj.test;
    const patient = vtObj.patient;

    const handleResultChange = (paramId: string, value: string) => {
        const newResults: Record<string, string|number> = { ...results, [paramId]: value };
        
        // Convert to numeric to feed auto-calc
        const numericResults = Object.keys(newResults).reduce((acc, key) => {
            if (!isNaN(Number(newResults[key])) && newResults[key] !== '') {
                acc[key] = Number(newResults[key]);
            }
            return acc;
        }, {} as Record<string, number>);

        const derived = calculateDerivedParams(test.shortName, numericResults);
        
        // Only ID mapping would normally be needed, assuming calc uses keys like 'p1' for HGB.
        // We merged ID-to-ID logic in our fake engine using PARAM_MAP
        Object.assign(newResults, derived);
        
        setResults(newResults);
    };

    const handleSaveDraft = () => {
        setIsSaving(true);
        saveResults(report.id, results, interpretation);
        setTimeout(() => setIsSaving(false), 500);
    };

    const handleSubmitForReview = () => {
        saveResults(report.id, results, interpretation);
        submitForReview(report.id, visitTestId!);
        navigate('/worklist');
    };

    // Derived flags
    const compatibility = checkTemplateCompatibility(test, patient);
    const hasCritical = test.parameters.some((p: any) => {
        const val = Number(results[p.id]);
        return results[p.id] !== undefined && results[p.id] !== '' && isCritical(val, p.minNormal, p.maxNormal) !== 'normal';
    });

    return (
        <div style={{ display: 'flex', gap: design.spacing.xl, height: 'calc(100vh - 120px)' }}>
            {/* LEFT PANEL - PATIENT INFO */}
            <div style={{ width: '40%', display: 'flex', flexDirection: 'column', gap: design.spacing.lg, overflowY: 'auto' }}>
                <div style={{ background: design.colors.white, borderRadius: design.borderRadius.lg, border: `1px solid ${design.colors.border}`, padding: design.spacing.xl }}>
                    <h3 style={{ fontSize: '18px', margin: '0 0 16px' }}>Patient Details</h3>
                    <div style={{ display: 'flex', gap: design.spacing.lg, alignItems: 'center' }}>
                        <div style={{ width: '64px', height: '64px', borderRadius: '50%', backgroundColor: design.colors.border, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', fontWeight: 'bold', color: design.colors.textMuted }}>
                            {patient.name.charAt(0)}
                        </div>
                        <div>
                            <div style={{ fontWeight: 600, fontSize: '18px' }}>{patient.name}</div>
                            <div style={{ color: design.colors.textMuted, fontSize: '14px', marginTop: '4px' }}>UHID: {patient.uhid}</div>
                            <div style={{ color: design.colors.textMuted, fontSize: '14px' }}>{patient.age} {patient.ageUnit.toLowerCase()} / {patient.gender}</div>
                        </div>
                    </div>
                </div>

                <div style={{ background: design.colors.white, borderRadius: design.borderRadius.lg, border: `1px solid ${design.colors.border}`, padding: design.spacing.xl }}>
                    <h3 style={{ fontSize: '18px', margin: '0 0 16px' }}>Test Overview</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
                            <span style={{ color: design.colors.textMuted }}>Test Name:</span>
                            <span style={{ fontWeight: 500 }}>{test.name}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
                            <span style={{ color: design.colors.textMuted }}>Department:</span>
                            <span>{test.department}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
                            <span style={{ color: design.colors.textMuted }}>Ref. Doctor:</span>
                            <span>{vtObj.bill.referringDoctorId ? mockDoctors.find(d=>d.id === vtObj.bill.referringDoctorId)?.name : 'Self'}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
                            <span style={{ color: design.colors.textMuted }}>Ordered At:</span>
                            <span>{new Intl.DateTimeFormat('en-BD', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(vtObj.bill.createdAt))}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
                            <span style={{ color: design.colors.textMuted }}>TAT Deadline:</span>
                            <span style={{ fontWeight: 500 }}>
                                {new Intl.DateTimeFormat('en-BD', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(new Date(vtObj.bill.createdAt).getTime() + (test.tatHours * 3600000)))}
                            </span>
                        </div>
                    </div>
                    
                    <div style={{ marginTop: '24px', paddingTop: '24px', borderTop: `1px solid ${design.colors.border}` }}>
                        <StatusStepper status={report.status} />
                    </div>
                </div>
            </div>

            {/* RIGHT PANEL - RESULT ENTRY FORM */}
            <div style={{ width: '60%', display: 'flex', flexDirection: 'column', gap: design.spacing.lg, overflowY: 'auto' }}>
                <div style={{ background: design.colors.white, borderRadius: design.borderRadius.lg, border: `1px solid ${design.colors.primary}`, padding: design.spacing.xl, display: 'flex', flexDirection: 'column', flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                        <h2 style={{ fontSize: '20px', margin: 0 }}>Result Entry: <span style={{ color: design.colors.primary }}>{test.shortName}</span></h2>
                        {isSaving && <span style={{ fontSize: '12px', color: design.colors.textMuted }}>Saving...</span>}
                    </div>

                    {!compatibility.allowed && (
                        <div style={{ padding: '12px 16px', background: '#FFFBEB', border: '1px solid #FCD34D', color: '#92400E', borderRadius: design.borderRadius.md, marginBottom: '24px', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{ fontWeight: 'bold' }}>⚠ Template Incompatible:</span> {compatibility.reason}
                        </div>
                    )}

                    {hasCritical && (
                        <div style={{ padding: '12px 16px', background: '#FEF2F2', border: `1px solid ${design.colors.danger}`, color: design.colors.danger, borderRadius: design.borderRadius.md, marginBottom: '24px', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{ fontWeight: 'bold' }}>⚠ Critical value detected.</span> Please verify before submitting.
                        </div>
                    )}

                    {/* DYNAMIC FORM */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(180px, 1fr) 150px 80px 120px 60px', gap: '12px', padding: '0 12px 12px', borderBottom: `2px solid ${design.colors.border}`, fontSize: '12px', textTransform: 'uppercase', color: design.colors.textMuted, fontWeight: 500 }}>
                            <div>Parameter</div>
                            <div>Result</div>
                            <div>Unit</div>
                            <div>Ref. Range</div>
                            <div>Flag</div>
                        </div>

                        {test.parameters.map((p: any, idx: number) => {
                            const val = results[p.id];
                            const numVal = Number(val);
                            const isCalc = p.id === 'MCH' || p.id === 'MCHC' || p.id === 'MCV' || p.id === 'LDL' || p.id === 'p12'; // crude mock indication for readonly
                            const isReadOnly = !canEdit || isCalc;
                            const showFlag = val !== undefined && val !== '' && p.type === 'NUMERIC';

                            return (
                                <div key={p.id} style={{ display: 'grid', gridTemplateColumns: 'minmax(180px, 1fr) 150px 80px 120px 60px', gap: '12px', padding: '12px', alignItems: 'center', borderBottom: `1px solid ${design.colors.border}`, background: idx % 2 === 0 ? design.colors.white : design.colors.surface }}>
                                    <div style={{ fontSize: '14px', fontWeight: 500 }}>
                                        {p.name}
                                        {isCalc && <span style={{ marginLeft: '8px', padding: '2px 6px', background: design.colors.white, border: `1px solid ${design.colors.border}`, borderRadius: '4px', fontSize: '10px', color: design.colors.textMuted }}>Auto</span>}
                                    </div>
                                    <div>
                                        {p.type === 'NUMERIC' ? (
                                            <input 
                                                type="number" step="0.01" 
                                                value={val || ''} 
                                                onChange={(e) => handleResultChange(p.id, e.target.value)}
                                                readOnly={isReadOnly}
                                                style={{ width: '100%', boxSizing: 'border-box', padding: '8px 12px', border: `1px solid ${design.colors.border}`, borderRadius: design.borderRadius.sm, fontSize: '14px', fontFamily: design.fonts.mono, textAlign: 'right', background: isReadOnly ? design.colors.surface : design.colors.white }}
                                            />
                                        ) : p.type === 'TEXT' ? (
                                            <input 
                                                type="text" 
                                                value={val || ''} 
                                                onChange={(e) => handleResultChange(p.id, e.target.value)}
                                                readOnly={!canEdit}
                                                style={{ width: '100%', boxSizing: 'border-box', padding: '8px 12px', border: `1px solid ${design.colors.border}`, borderRadius: design.borderRadius.sm, fontSize: '14px', background: !canEdit ? design.colors.surface : design.colors.white }}
                                            />
                                        ) : (
                                            <select 
                                                value={val || ''} 
                                                onChange={(e) => handleResultChange(p.id, e.target.value)}
                                                disabled={!canEdit}
                                                style={{ width: '100%', boxSizing: 'border-box', padding: '8px 12px', border: `1px solid ${design.colors.border}`, borderRadius: design.borderRadius.sm, fontSize: '14px', background: !canEdit ? design.colors.surface : design.colors.white }}
                                            >
                                                <option value="">- Select -</option>
                                                {p.options?.map((opt: string) => <option key={opt} value={opt}>{opt}</option>)}
                                            </select>
                                        )}
                                    </div>
                                    <div style={{ fontSize: '13px', color: design.colors.textMuted }}>{p.unit}</div>
                                    <div style={{ fontSize: '12px', color: design.colors.textMuted }}>
                                        {p.minNormal !== undefined && p.maxNormal !== undefined ? `${p.minNormal} - ${p.maxNormal}` : (p.normalValue || '')}
                                    </div>
                                    <div>
                                        {showFlag && <AbnormalBadge value={numVal} min={p.minNormal} max={p.maxNormal} />}
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    <div style={{ marginTop: '32px' }}>
                        <label style={{ display: 'block', fontSize: '14px', fontWeight: 500, marginBottom: '8px' }}>Interpretation / Remarks</label>
                        <textarea 
                            value={interpretation} 
                            onChange={(e) => setInterpretation(e.target.value)}
                            readOnly={!canEdit}
                            rows={4}
                            style={{ width: '100%', boxSizing: 'border-box', padding: '12px', border: `1px solid ${design.colors.border}`, borderRadius: design.borderRadius.md, fontSize: '14px', background: !canEdit ? design.colors.surface : design.colors.white, resize: 'vertical' }}
                        />
                    </div>

                    <div style={{ flex: 1 }}></div>

                    {/* FOOTER ACTIONS */}
                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '16px', marginTop: '32px', paddingTop: '24px', borderTop: `1px solid ${design.colors.border}` }}>
                        <button 
                            onClick={() => navigate('/worklist')} 
                            style={{ padding: '10px 20px', background: 'transparent', color: design.colors.text, border: `1px solid ${design.colors.border}`, borderRadius: design.borderRadius.md, cursor: 'pointer', fontWeight: 500 }}
                        >
                            Back
                        </button>
                        {canEdit && (
                            <>
                                <button 
                                    onClick={handleSaveDraft} 
                                    style={{ padding: '10px 20px', background: design.colors.surface, color: design.colors.text, border: `1px solid ${design.colors.border}`, borderRadius: design.borderRadius.md, cursor: 'pointer', fontWeight: 500 }}
                                >
                                    Save Draft
                                </button>
                                <button 
                                    onClick={handleSubmitForReview} 
                                    style={{ padding: '10px 20px', background: design.colors.primary, color: design.colors.white, border: 'none', borderRadius: design.borderRadius.md, cursor: 'pointer', fontWeight: 500 }}
                                >
                                    Submit for Pathologist Review
                                </button>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};
