import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Target, CheckSquare, Zap, BarChart2, User } from 'lucide-react';

const NAV_ITEMS = [
  { path: '/dashboard', label: 'DASHBOARD', icon: Home },
  { path: '/goals', label: 'GOALS HUB', icon: Target },
  { path: '/tasks', label: 'TASKS', icon: CheckSquare },
  { path: '/focus', label: 'FOCUS MODE', icon: Zap },
  { path: '/progress', label: 'PROGRESS', icon: BarChart2 },
  { path: '/profile', label: 'PROFILE', icon: User },
];

export const DesktopSidebar = () => {
  return (
    <aside className="hidden lg:flex flex-col w-[270px] min-h-[calc(100vh-28px)] sticky top-[14px] bg-[rgba(12,12,16,0.18)] backdrop-blur-[18px] border border-[rgba(255,255,255,0.06)] rounded-[22px] p-7 pb-5 z-50 shrink-0">
      <div className="flex items-center gap-3 pb-6 mb-6 border-b border-[var(--glass-border)]">
        <img 
          src="/assets/branding/astra-mark.svg" 
          alt="ASTRA Emblem" 
          className="w-9 h-9 object-contain shrink-0 drop-shadow-[0_0_8px_var(--red-glow)]"
        />
        <div>
          <div className="font-display text-[26px] font-black tracking-[3px] text-text-1">ASTRA</div>
          <div className="text-[9px] tracking-[1px] text-gold-primary uppercase">PRODUCTIVITY ENGINE</div>
        </div>
      </div>

      <nav className="flex flex-col gap-2 flex-1">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => 
              `flex items-center gap-3.5 w-full h-12 px-4 text-[13px] rounded-2xl transition-all duration-200 ${
                isActive 
                  ? 'bg-gradient-to-r from-[rgba(184,32,44,0.3)] to-[rgba(184,32,44,0.05)] border-l-4 border-red-bright text-text-1' 
                  : 'hover:bg-[rgba(255,255,255,0.05)] text-text-2 hover:text-text-1'
              }`
            }
          >
            <item.icon size={20} strokeWidth={2.5} />
            <span className="font-bold tracking-wide">{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export const MobileBottomNav = () => {
  return (
    <nav className="lg:hidden fixed bottom-4 left-4 right-4 h-[72px] bg-[rgba(13,13,18,0.88)] backdrop-blur-[24px] border border-[var(--glass-border-accent)] rounded-full shadow-[0_10px_40px_rgba(0,0,0,0.8),var(--shadow-glow-red)] flex justify-around items-center px-2 z-[2000] pb-[env(safe-area-inset-bottom)]">
      {NAV_ITEMS.filter(item => item.path !== '/progress').map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          className={({ isActive }) => 
            `flex flex-col items-center justify-center gap-[3px] text-[9px] font-extrabold tracking-[0.5px] uppercase w-[20%] h-[52px] rounded-full transition-all duration-200 ${
              isActive 
                ? 'text-text-1 bg-gradient-to-br from-[rgba(184,32,44,0.35)] to-[rgba(184,32,44,0.1)] shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]' 
                : 'text-text-2'
            }`
          }
        >
          {({ isActive }) => (
            <>
              <item.icon 
                size={20} 
                strokeWidth={2} 
                className={isActive ? 'text-red-bright drop-shadow-[0_0_6px_var(--red-glow-strong)]' : ''}
              />
              <span>{item.label.split(' ')[0]}</span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
};

export const AppLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex w-full max-w-[1280px] mx-auto relative gap-[18px]">
      <DesktopSidebar />
      <main className="flex-1 px-4 lg:px-2 pt-5 pb-[100px] lg:pb-9 min-w-0">
        {children}
      </main>
      <MobileBottomNav />
    </div>
  );
};
