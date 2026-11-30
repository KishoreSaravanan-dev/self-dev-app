import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store/store';
import { CyberPanel, CyberBtn, CyberInput } from '../components/CyberComponents';

export const BootSequence = () => {
  const navigate = useNavigate();
  const updatePersonalInfo = useStore(s => s.updatePersonalInfo);
  const setOnboardingCompleted = useStore(s => s.setOnboardingCompleted);
  const addGoal = useStore(s => s.addGoal);

  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [primaryGoal, setPrimaryGoal] = useState('');

  const nextStep = () => setStep(s => s + 1);

  const handleComplete = () => {
    updatePersonalInfo({ name, occupation: role, category: 'System Default' });
    if (primaryGoal) {
      addGoal('long', { title: primaryGoal });
    }
    setOnboardingCompleted(true);
    navigate('/nexus');
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <CyberPanel className="w-full max-w-lg border-l-cp-red">
        <div className="mb-8 font-mono text-xs text-cp-muted">
          ASTRA_BOOT_SECURE_MODE // STEP 0{step + 1}
        </div>
        
        {step === 0 && (
          <div className="animate-[fade-in_0.5s_ease-out]">
            <h1 className="text-2xl text-cp-red mb-4">&gt; IDENTIFY OPERATIVE</h1>
            <p className="text-cp-text text-sm mb-6 opacity-80">Enter designation to calibrate HUD.</p>
            <CyberInput 
              autoFocus
              placeholder="OPERATIVE NAME" 
              value={name} 
              onChange={e => setName(e.target.value)} 
              className="mb-8"
            />
            <CyberBtn variant="primary" className="w-full" onClick={nextStep} disabled={!name}>
              CALIBRATE
            </CyberBtn>
          </div>
        )}

        {step === 1 && (
          <div className="animate-[fade-in_0.5s_ease-out]">
            <h1 className="text-2xl text-cp-cyan mb-4">&gt; SPECIFY ROLE</h1>
            <p className="text-cp-text text-sm mb-6 opacity-80">Define primary class designation.</p>
            <CyberInput 
              autoFocus
              placeholder="e.g. SOFTWARE ENGINEER" 
              value={role} 
              onChange={e => setRole(e.target.value)} 
              className="mb-8"
            />
            <div className="flex gap-4">
              <CyberBtn onClick={() => setStep(0)} className="flex-1">BACK</CyberBtn>
              <CyberBtn variant="primary" onClick={nextStep} className="flex-1">CONFIRM</CyberBtn>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="animate-[fade-in_0.5s_ease-out]">
            <h1 className="text-2xl text-cp-green mb-4">&gt; ESTABLISH UPLINK</h1>
            <p className="text-cp-text text-sm mb-6 opacity-80">Define the ultimate macro-objective.</p>
            <CyberInput 
              autoFocus
              placeholder="MACRO-OBJECTIVE (LONG-TERM GOAL)" 
              value={primaryGoal} 
              onChange={e => setPrimaryGoal(e.target.value)} 
              className="mb-8"
            />
            <div className="flex gap-4">
              <CyberBtn onClick={() => setStep(1)} className="flex-1">BACK</CyberBtn>
              <CyberBtn variant="primary" onClick={handleComplete} className="flex-1" disabled={!primaryGoal}>
                INITIALIZE_SYSTEM
              </CyberBtn>
            </div>
          </div>
        )}
      </CyberPanel>
    </div>
  );
};
