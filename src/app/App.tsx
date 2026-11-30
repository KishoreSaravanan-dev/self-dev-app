import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAppStore } from '../store/appStore';
import { AppLayout } from '../components/layout/AppLayout';
import { DashboardPage } from '../pages/DashboardPage';

import { WelcomePage } from '../pages/WelcomePage';

const App = () => {
  const [isHydrated, setIsHydrated] = useState(false);
  const { onboardingCompleted, initializeStore } = useAppStore();

  useEffect(() => {
    initializeStore();
    setIsHydrated(true);
  }, [initializeStore]);

  if (!isHydrated) {
    return <div className="flex h-screen items-center justify-center text-red-bright">Loading...</div>;
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/welcome" element={<WelcomePage />} />
        
        {/* Protected App Routes */}
        <Route path="/" element={
          onboardingCompleted ? <AppLayout><DashboardPage /></AppLayout> : <Navigate to="/welcome" replace />
        }>
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="goals" element={<div className="p-4">Goals Page</div>} />
          <Route path="tasks" element={<div className="p-4">Tasks Page</div>} />
          <Route path="focus" element={<div className="p-4">Focus Mode</div>} />
          <Route path="progress" element={<div className="p-4">Progress Page</div>} />
          <Route path="profile" element={<div className="p-4">Profile Page</div>} />
        </Route>
        
        <Route path="*" element={<Navigate to={onboardingCompleted ? "/dashboard" : "/welcome"} replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
