import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import { useStore } from './store/store';
import { BootSequence } from './pages/BootSequence';
import { NexusDashboard } from './pages/NexusDashboard';
import { Terminal, Crosshair, Target, Zap } from 'lucide-react';

const HUDLayout = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();
  
  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      <nav className="w-full md:w-20 lg:w-64 bg-cp-dark border-b md:border-b-0 md:border-r border-cp-border flex flex-row md:flex-col p-4 z-50">
        <div className="text-cp-red font-display font-bold text-2xl mb-0 md:mb-12 tracking-[0.2em] glitch-anim-1">ASTRA</div>
        
        <div className="flex flex-row md:flex-col gap-4 mt-auto md:mt-0 w-full justify-around md:justify-start">
          <Link to="/nexus" className={`flex items-center gap-3 p-3 transition-colors ${location.pathname === '/nexus' ? 'text-cp-cyan border-l-2 border-cp-cyan bg-cp-cyan/5' : 'text-cp-muted hover:text-cp-text'}`}>
            <Terminal size={20} />
            <span className="hidden lg:block font-display text-sm tracking-wider">NEXUS</span>
          </Link>
          <Link to="/missions" className={`flex items-center gap-3 p-3 transition-colors ${location.pathname === '/missions' ? 'text-cp-cyan border-l-2 border-cp-cyan bg-cp-cyan/5' : 'text-cp-muted hover:text-cp-text'}`}>
            <Crosshair size={20} />
            <span className="hidden lg:block font-display text-sm tracking-wider">MISSIONS</span>
          </Link>
          <Link to="/uplink" className={`flex items-center gap-3 p-3 transition-colors ${location.pathname === '/uplink' ? 'text-cp-cyan border-l-2 border-cp-cyan bg-cp-cyan/5' : 'text-cp-muted hover:text-cp-text'}`}>
            <Target size={20} />
            <span className="hidden lg:block font-display text-sm tracking-wider">UPLINK</span>
          </Link>
          <Link to="/overdrive" className={`flex items-center gap-3 p-3 transition-colors ${location.pathname === '/overdrive' ? 'text-cp-cyan border-l-2 border-cp-cyan bg-cp-cyan/5' : 'text-cp-muted hover:text-cp-text'}`}>
            <Zap size={20} />
            <span className="hidden lg:block font-display text-sm tracking-wider">OVERDRIVE</span>
          </Link>
        </div>
      </nav>
      
      <main className="flex-1 p-4 md:p-8 relative overflow-y-auto">
        {/* HUD Overlay Elements */}
        <div className="fixed top-4 right-4 text-xs text-cp-red font-mono opacity-50 pointer-events-none">
          SYS.OP.NOMINAL // {new Date().toISOString().split('T')[1].substring(0,8)}
        </div>
        <div className="fixed bottom-4 left-[280px] text-xs text-cp-muted font-mono opacity-30 pointer-events-none hidden lg:block">
          ASTRA OS v2.0.0
        </div>
        {children}
      </main>
    </div>
  );
};

export default function App() {
  const [isBooting, setIsBooting] = useState(true);
  const hydrateFromLegacy = useStore(state => state.hydrateFromLegacy);
  const onboardingCompleted = useStore(state => state.onboardingCompleted);

  useEffect(() => {
    // 1. Perform Migration & Hydration
    hydrateFromLegacy();
    
    // 2. Simulate terminal boot sequence delay
    const timer = setTimeout(() => {
      setIsBooting(false);
    }, 1500);
    
    return () => clearTimeout(timer);
  }, [hydrateFromLegacy]);

  if (isBooting) {
    return (
      <div className="h-screen flex flex-col items-center justify-center p-8">
        <div className="text-cp-cyan font-mono mb-4 text-sm max-w-md w-full">
          <p className="animate-blink">_ INITIATING BOOT SEQUENCE...</p>
          <p className="opacity-70 mt-2">LOADING CORE MODULES...</p>
          <p className="opacity-70">MIGRATING LEGACY STATE...</p>
          <div className="w-full h-1 bg-cp-dark mt-4 relative overflow-hidden">
            <div className="absolute top-0 left-0 h-full bg-cp-cyan w-1/2 animate-[pulse_1s_ease-in-out_infinite]"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/boot" element={<BootSequence />} />
        
        <Route path="/" element={
          onboardingCompleted ? <HUDLayout><Navigate to="/nexus" replace /></HUDLayout> : <Navigate to="/boot" replace />
        } />
        
        <Route path="/nexus" element={
          onboardingCompleted ? <HUDLayout><NexusDashboard /></HUDLayout> : <Navigate to="/boot" replace />
        } />
        
        <Route path="/missions" element={
          onboardingCompleted ? <HUDLayout><div className="text-cp-cyan text-xl">MISSIONS MODULE [OFFLINE]</div></HUDLayout> : <Navigate to="/boot" replace />
        } />
        
        <Route path="/uplink" element={
          onboardingCompleted ? <HUDLayout><div className="text-cp-cyan text-xl">UPLINK MODULE [OFFLINE]</div></HUDLayout> : <Navigate to="/boot" replace />
        } />

        <Route path="/overdrive" element={
          onboardingCompleted ? <HUDLayout><div className="text-cp-cyan text-xl">OVERDRIVE [OFFLINE]</div></HUDLayout> : <Navigate to="/boot" replace />
        } />
        
        <Route path="*" element={<Navigate to={onboardingCompleted ? "/nexus" : "/boot"} replace />} />
      </Routes>
    </BrowserRouter>
  );
}
