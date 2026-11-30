import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore, type Goal, type Task } from '../store/appStore';
import { GlassCard, GlassButton, GlassInput } from '../components/glass';

const STEPS = [
  'Welcome',
  'Personal',
  'Long-Term',
  'Mid-Term',
  'Short-Term',
  'Tasks',
  'Review'
];

export const WelcomePage = () => {
  const navigate = useNavigate();
  const completeOnboarding = useAppStore(state => state.completeOnboarding);
  const addTask = useAppStore(state => state.addTask);
  const personalInfo = useAppStore(state => state.personalInfo);
  const longTermGoals = useAppStore(state => state.longTermGoals);

  const setPersonalInfo = (info: any) => useAppStore.setState({ personalInfo: info });
  const addLongTermGoal = (goal: any) => useAppStore.setState((s) => ({ longTermGoals: [...s.longTermGoals, goal] }));
  const addMidTermGoal = (goal: any) => useAppStore.setState((s) => ({ midTermGoals: [...s.midTermGoals, goal] }));
  const addShortTermGoal = (goal: any) => useAppStore.setState((s) => ({ shortTermGoals: [...s.shortTermGoals, goal] }));

  const [step, setStep] = useState(0);
  
  // Local form state
  const [name, setName] = useState(personalInfo.name || '');
  const [goalTitle, setGoalTitle] = useState('');
  const [goalDate, setGoalDate] = useState('');
  const [taskTitle, setTaskTitle] = useState('');

  const nextStep = () => {
    if (step === 1 && !name.trim()) return; // Validation
    if (step < STEPS.length - 1) setStep(s => s + 1);
  };
  
  const prevStep = () => {
    if (step > 0) setStep(s => s - 1);
  };

  const handleComplete = () => {
    // Save personal info
    if (name) {
      setPersonalInfo({ ...personalInfo, name });
    }
    completeOnboarding();
    navigate('/dashboard');
  };

  const addGoal = (type: 'long' | 'mid' | 'short') => {
    if (!goalTitle.trim()) return;
    const newGoal: Goal = {
      id: `goal_${Date.now()}`,
      title: goalTitle,
      targetDate: goalDate,
      linkedGoalId: type !== 'long' && longTermGoals.length > 0 ? longTermGoals[0].id : undefined
    };
    if (type === 'long') addLongTermGoal(newGoal);
    if (type === 'mid') addMidTermGoal(newGoal);
    if (type === 'short') addShortTermGoal(newGoal);
    setGoalTitle('');
    setGoalDate('');
    nextStep();
  };

  const addNewTask = () => {
    if (!taskTitle.trim()) return;
    addTask({
      title: taskTitle,
      linkedGoalId: longTermGoals.length > 0 ? longTermGoals[0].id : '',
      priority: 'Medium',
      deadline: '',
      completed: false
    });
    setTaskTitle('');
    nextStep();
  };

  return (
    <div className="min-h-screen bg-bg-0 flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('/assets/backgrounds/asta/webp/asta_01_grimoire_dark.webp')] bg-cover bg-center brightness-[0.35] contrast-[1.15]" />
      
      <div className="w-full max-w-xl z-10">
        <GlassCard accent="red" className="!p-8 !rounded-3xl shadow-[0_24px_60px_rgba(0,0,0,0.9),0_0_30px_rgba(184,32,44,0.4)] backdrop-blur-2xl bg-[rgba(13,13,18,0.88)] border-[var(--glass-border-accent)]">
          <div className="flex justify-center gap-2 mb-8">
            {STEPS.map((s, i) => (
              <div 
                key={s} 
                className={`h-1.5 rounded-full transition-all duration-300 ${i === step ? 'w-10 bg-red-bright shadow-[0_0_10px_var(--red-glow-strong)]' : i < step ? 'w-6 bg-gold-primary' : 'w-6 bg-[rgba(255,255,255,0.12)]'}`}
              />
            ))}
          </div>

          {step === 0 && (
            <div className="text-center animate-in fade-in zoom-in duration-500">
              <h1 className="font-display text-4xl font-black mb-2 text-text-1">YOUR GRIMOIRE AWAITS</h1>
              <p className="text-text-2 mb-8">Asta's journey started with nothing. Your path to greatness begins today. Let's forge your productivity engine.</p>
              <GlassButton onClick={nextStep} className="w-full">BEGIN TRAINING</GlassButton>
            </div>
          )}

          {step === 1 && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-500">
              <h2 className="font-display text-2xl font-black mb-1">WHO ARE YOU?</h2>
              <p className="text-text-2 mb-6">Every legend has a name.</p>
              <GlassInput 
                placeholder="Enter your name" 
                value={name} 
                onChange={(e) => setName(e.target.value)}
                autoFocus
              />
              <div className="flex gap-4 mt-8">
                <GlassButton variant="secondary" onClick={prevStep} className="flex-1">BACK</GlassButton>
                <GlassButton onClick={nextStep} className="flex-1" disabled={!name.trim()}>NEXT</GlassButton>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-500">
              <h2 className="font-display text-2xl font-black mb-1">THE WIZARD KING DREAM</h2>
              <p className="text-text-2 mb-6 text-sm">What is your ultimate, long-term objective? (e.g. Become a Senior Developer)</p>
              <div className="space-y-4">
                <GlassInput placeholder="Long-Term Goal" value={goalTitle} onChange={(e) => setGoalTitle(e.target.value)} />
                <GlassInput type="date" placeholder="Target Date (Optional)" value={goalDate} onChange={(e) => setGoalDate(e.target.value)} />
              </div>
              <div className="flex gap-4 mt-8">
                <GlassButton variant="secondary" onClick={prevStep} className="flex-1">BACK</GlassButton>
                <GlassButton onClick={() => addGoal('long')} className="flex-1" disabled={!goalTitle.trim()}>COMMIT DREAM</GlassButton>
              </div>
            </div>
          )}
          
          {step === 3 && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-500">
              <h2 className="font-display text-2xl font-black mb-1">THE NEXT MAGIC KNIGHT RANK</h2>
              <p className="text-text-2 mb-6 text-sm">What mid-term goal will help you reach your ultimate dream? (e.g. Land a new job in 6 months)</p>
              <div className="space-y-4">
                <GlassInput placeholder="Mid-Term Goal" value={goalTitle} onChange={(e) => setGoalTitle(e.target.value)} />
              </div>
              <div className="flex gap-4 mt-8">
                <GlassButton variant="secondary" onClick={prevStep} className="flex-1">BACK</GlassButton>
                <GlassButton onClick={() => addGoal('mid')} className="flex-1" disabled={!goalTitle.trim()}>SET MID-TERM</GlassButton>
                <GlassButton variant="secondary" onClick={nextStep} className="px-4 text-xs">SKIP</GlassButton>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-500">
              <h2 className="font-display text-2xl font-black mb-1">THIS MONTH'S MISSION</h2>
              <p className="text-text-2 mb-6 text-sm">What short-term goal are you tackling right now? (e.g. Build a portfolio website)</p>
              <div className="space-y-4">
                <GlassInput placeholder="Short-Term Goal" value={goalTitle} onChange={(e) => setGoalTitle(e.target.value)} />
              </div>
              <div className="flex gap-4 mt-8">
                <GlassButton variant="secondary" onClick={prevStep} className="flex-1">BACK</GlassButton>
                <GlassButton onClick={() => addGoal('short')} className="flex-1" disabled={!goalTitle.trim()}>SET SHORT-TERM</GlassButton>
                <GlassButton variant="secondary" onClick={nextStep} className="px-4 text-xs">SKIP</GlassButton>
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-500">
              <h2 className="font-display text-2xl font-black mb-1">FIRST STRIKE</h2>
              <p className="text-text-2 mb-6 text-sm">Dreams are built one swing at a time. What is the very first task you need to do?</p>
              <GlassInput 
                placeholder="e.g. Create wireframes, run 5km, etc." 
                value={taskTitle} 
                onChange={(e) => setTaskTitle(e.target.value)}
              />
              <div className="flex gap-4 mt-8">
                <GlassButton variant="secondary" onClick={prevStep} className="flex-1">BACK</GlassButton>
                <GlassButton onClick={addNewTask} className="flex-1" disabled={!taskTitle.trim()}>ADD TASK</GlassButton>
                <GlassButton variant="secondary" onClick={nextStep} className="px-4 text-xs">SKIP</GlassButton>
              </div>
            </div>
          )}

          {step === 6 && (
            <div className="text-center animate-in fade-in zoom-in duration-500">
              <h2 className="font-display text-4xl font-black mb-2 text-text-1">GRIMOIRE READY</h2>
              <p className="text-text-2 mb-8">Your goals are set. Your tasks await. It's time to surpass your limits.</p>
              <GlassButton onClick={handleComplete} className="w-full">OPEN DASHBOARD</GlassButton>
            </div>
          )}

        </GlassCard>
      </div>
    </div>
  );
};
