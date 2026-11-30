import React from 'react';
import { useStore } from '../store/store';
import { CyberPanel, CyberBadge, CyberBtn } from '../components/CyberComponents';
import { Terminal, Crosshair, Target } from 'lucide-react';

export const NexusDashboard = () => {
  const personalInfo = useStore(state => state.personalInfo);
  const tasks = useStore(state => state.tasks);
  const longTermGoals = useStore(state => state.longTermGoals);
  
  const completedTasks = tasks.filter(t => t.completed).length;
  const totalTasks = tasks.length;
  const progress = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
  
  const primaryGoal = longTermGoals[0];

  return (
    <div className="max-w-5xl mx-auto animate-[fade-in_0.5s_ease-out]">
      <header className="mb-8">
        <h1 className="text-3xl text-cp-cyan flex items-center gap-3">
          <Terminal size={32} />
          NEXUS_HUD
        </h1>
        <p className="text-cp-muted text-sm mt-2 font-mono uppercase tracking-widest">
          OP: {personalInfo.name || 'UNKNOWN'} // ROLE: {personalInfo.occupation || 'UNASSIGNED'}
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <CyberPanel className="border-t-cp-cyan border-l-0 border-r-0 border-b-0 col-span-1 md:col-span-2">
          <div className="text-cp-muted text-xs font-mono mb-2">SYSTEM.METRICS.PROGRESS</div>
          <div className="flex items-end gap-4 mb-4">
            <span className="text-5xl font-display text-cp-cyan">{progress}%</span>
            <span className="text-cp-text text-sm mb-1 uppercase tracking-widest">Completion</span>
          </div>
          <div className="w-full h-2 bg-cp-dark overflow-hidden relative">
            <div 
              className="h-full bg-cp-cyan transition-all duration-1000 ease-out relative"
              style={{ width: `${progress}%` }}
            >
              <div className="absolute top-0 right-0 bottom-0 w-4 bg-white/50 blur-[2px]"></div>
            </div>
          </div>
        </CyberPanel>

        <CyberPanel className="border-t-cp-red border-l-0 border-r-0 border-b-0">
          <div className="text-cp-muted text-xs font-mono mb-2">ACTIVE.MISSIONS</div>
          <div className="flex items-center gap-3 mt-4">
            <Crosshair size={32} className="text-cp-red" />
            <div className="flex flex-col">
              <span className="text-3xl font-display text-cp-text">{totalTasks - completedTasks}</span>
              <span className="text-[10px] text-cp-muted tracking-widest uppercase">Pending</span>
            </div>
          </div>
        </CyberPanel>
      </div>

      {primaryGoal && (
        <CyberPanel className="border-l-cp-green mb-8">
          <div className="flex justify-between items-start mb-4">
            <div>
              <div className="text-cp-green text-xs font-mono mb-1 flex items-center gap-2">
                <Target size={14} /> MACRO.OBJECTIVE
              </div>
              <h2 className="text-xl text-cp-text font-display uppercase tracking-wider">{primaryGoal.title}</h2>
            </div>
            {primaryGoal.targetDate && (
              <CyberBadge color="green">DL: {primaryGoal.targetDate}</CyberBadge>
            )}
          </div>
        </CyberPanel>
      )}

      <div>
        <h3 className="text-sm text-cp-muted font-mono mb-4 border-b border-cp-border pb-2">RECENT_MISSIONS</h3>
        {tasks.length === 0 ? (
          <div className="text-cp-muted text-sm font-mono border border-dashed border-cp-border p-8 text-center bg-cp-dark/50">
            [NO MISSIONS FOUND IN DATABASE]
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {tasks.slice(0, 5).map(task => (
              <div key={task.id} className={`flex items-center justify-between p-3 border-l-2 bg-cp-dark ${task.completed ? 'border-cp-green opacity-50' : task.priority === 'High' ? 'border-cp-red' : 'border-cp-cyan'}`}>
                <div className="flex items-center gap-4">
                  <span className={`text-xs font-mono ${task.completed ? 'text-cp-green' : 'text-cp-text'}`}>
                    {task.completed ? '[COMPLETED]' : '[ACTIVE]'}
                  </span>
                  <span className={`text-sm ${task.completed ? 'line-through text-cp-muted' : 'text-cp-text'}`}>
                    {task.title}
                  </span>
                </div>
                {task.deadline && (
                  <span className="text-xs text-cp-muted font-mono">{task.deadline}</span>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
