import React from 'react';
import { useAppStore } from '../store/appStore';
import { GlassCard, GlassButton, GlassChip } from '../components/glass';

export const DashboardPage = () => {
  const { personalInfo, tasks, longTermGoals } = useAppStore();
  
  const now = new Date();
  const timeOfDay = now.getHours() < 12 ? 'morning' : now.getHours() < 18 ? 'afternoon' : 'evening';
  const userName = personalInfo.name || 'Anonymous';
  const dateStr = now.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' });

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.completed).length;
  const pendingTasks = totalTasks - completedTasks;
  const overdueTasks = tasks.filter(t => !t.completed && t.deadline && t.deadline < now.toISOString().split('T')[0]).length;
  
  const progressPercent = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);
  
  const primaryGoal = longTermGoals[0];

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h2 className="font-display text-[26px] font-black leading-tight text-text-1">
            Good {timeOfDay}, <span className="text-red-bright drop-shadow-[0_0_15px_var(--red-glow)]">{userName}</span>
          </h2>
          <div className="text-[12px] text-text-2 font-semibold mt-1">{dateStr}</div>
        </div>
        <GlassButton className="hidden md:flex">+ ADD TASK</GlassButton>
      </div>

      {primaryGoal ? (
        <GlassCard accent="red" className="flex flex-col md:flex-row justify-between items-start md:items-center bg-[url('/assets/backgrounds/asta/webp/asta_04_red_dark.webp')] bg-cover bg-center">
          <div>
            <div className="text-[10px] font-extrabold tracking-[1.5px] text-gold-bright uppercase mb-1.5">PRIMARY LONG-TERM OBJECTIVE</div>
            <h3 className="font-display text-[22px] font-black text-text-1 mb-2.5">{primaryGoal.title}</h3>
            <div className="flex gap-4 text-[12px] text-text-2 mb-4 md:mb-0">
              <span>Target: {primaryGoal.targetDate || 'No date set'}</span>
            </div>
          </div>
          {/* We will implement the actual 3D Crystal Component here later */}
          <div className="w-[70px] h-[90px] bg-red-glow rounded flex items-center justify-center border border-red-primary">
            3D Crystal
          </div>
        </GlassCard>
      ) : (
        <GlassCard className="text-center py-8">
          <div className="text-[14px] font-extrabold text-text-2 mb-1">No Primary Goal Set</div>
          <div className="text-[12px] text-text-3 mb-4">Add a long term goal to set your direction.</div>
          <GlassButton>CREATE GOAL</GlassButton>
        </GlassCard>
      )}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        <GlassCard className="text-center !p-4 !mb-0">
          <div className="font-display text-[28px] font-black text-text-1">{totalTasks}</div>
          <div className="text-[9px] font-extrabold tracking-[1px] text-text-2 uppercase mt-1">TOTAL TASKS</div>
        </GlassCard>
        <GlassCard className="text-center !p-4 !mb-0">
          <div className="font-display text-[28px] font-black text-green-muted">{completedTasks}</div>
          <div className="text-[9px] font-extrabold tracking-[1px] text-text-2 uppercase mt-1">COMPLETED</div>
        </GlassCard>
        <GlassCard className="text-center !p-4 !mb-0">
          <div className="font-display text-[28px] font-black text-gold-bright">{pendingTasks}</div>
          <div className="text-[9px] font-extrabold tracking-[1px] text-text-2 uppercase mt-1">PENDING</div>
        </GlassCard>
        <GlassCard className="text-center !p-4 !mb-0">
          <div className="font-display text-[28px] font-black text-red-bright">{overdueTasks}</div>
          <div className="text-[9px] font-extrabold tracking-[1px] text-text-2 uppercase mt-1">OVERDUE</div>
        </GlassCard>
      </div>
      
      <div className="grid grid-cols-1 gap-4 mb-6">
        <GlassCard className="!mb-0">
          <div className="flex justify-between items-center text-[14px] font-bold mb-2">
            <span>OVERALL TRAINING PROGRESS</span>
            <span className="text-red-bright font-black">{progressPercent}%</span>
          </div>
          <div className="h-2 w-full bg-[rgba(255,255,255,0.1)] rounded-full overflow-hidden">
            <div className="h-full bg-red-bright transition-all duration-500" style={{ width: `${progressPercent}%` }} />
          </div>
        </GlassCard>
      </div>

    </div>
  );
};
