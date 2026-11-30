import { create } from 'zustand';
import { z } from 'zod';

// --- Zod Schemas for Validation & Migration ---

export const PersonalInfoSchema = z.object({
  name: z.string().default(''),
  age: z.string().optional().default(''),
  occupation: z.string().optional().default(''),
  category: z.string().default(''),
  targetDate: z.string().optional().default('')
});

export const GoalSchema = z.object({
  id: z.string(),
  title: z.string(),
  linkedGoalId: z.string().optional(),
  targetDate: z.string().optional()
});

export const TaskSchema = z.object({
  id: z.string(),
  title: z.string(),
  linkedGoalId: z.string().optional(),
  priority: z.string().default('Medium'),
  deadline: z.string().optional(),
  completed: z.boolean().default(false),
  createdAt: z.string().optional()
});

export const AppStateSchema = z.object({
  onboardingCompleted: z.boolean().default(false),
  personalInfo: PersonalInfoSchema.default({}),
  longTermGoals: z.array(GoalSchema).default([]),
  midTermGoals: z.array(GoalSchema).default([]),
  shortTermGoals: z.array(GoalSchema).default([]),
  tasks: z.array(TaskSchema).default([]),
});

export type AppStateData = z.infer<typeof AppStateSchema>;
export type Goal = z.infer<typeof GoalSchema>;
export type Task = z.infer<typeof TaskSchema>;

interface AppState extends AppStateData {
  hydrateFromLegacy: () => void;
  setOnboardingCompleted: (val: boolean) => void;
  updatePersonalInfo: (info: Partial<AppStateData['personalInfo']>) => void;
  addTask: (task: Omit<Task, 'id' | 'createdAt'>) => void;
  toggleTaskCompleted: (id: string) => void;
  deleteTask: (id: string) => void;
  addGoal: (type: 'long' | 'mid' | 'short', goal: Omit<Goal, 'id'>) => void;
  deleteGoal: (type: 'long' | 'mid' | 'short', id: string) => void;
}

const STORAGE_KEY = 'asta_v1_app_state';

export const useStore = create<AppState>((set, get) => ({
  onboardingCompleted: false,
  personalInfo: { name: '', age: '', occupation: '', category: '', targetDate: '' },
  longTermGoals: [],
  midTermGoals: [],
  shortTermGoals: [],
  tasks: [],

  hydrateFromLegacy: () => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const raw = JSON.parse(stored);
        // Safe parse validates and strips unknown fields
        const parsed = AppStateSchema.safeParse(raw);
        if (parsed.success) {
          set(parsed.data);
          console.log('[SYS] Migration from legacy storage successful.');
        } else {
          console.error('[SYS] Migration failed due to invalid schema:', parsed.error);
        }
      }
    } catch (e) {
      console.error('[SYS] Failed to parse legacy storage:', e);
    }
  },

  setOnboardingCompleted: (val) => {
    set({ onboardingCompleted: val });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(get()));
  },

  updatePersonalInfo: (info) => {
    set((state) => {
      const updated = { ...state, personalInfo: { ...state.personalInfo, ...info } };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  },

  addTask: (taskData) => {
    set((state) => {
      const newTask: Task = {
        ...taskData,
        id: `task_${Date.now()}`,
        createdAt: new Date().toISOString()
      };
      const updated = { ...state, tasks: [...state.tasks, newTask] };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  },

  toggleTaskCompleted: (id) => {
    set((state) => {
      const updatedTasks = state.tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
      const updated = { ...state, tasks: updatedTasks };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  },

  deleteTask: (id) => {
    set((state) => {
      const updatedTasks = state.tasks.filter(t => t.id !== id);
      const updated = { ...state, tasks: updatedTasks };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  },

  addGoal: (type, goalData) => {
    set((state) => {
      const newGoal: Goal = { ...goalData, id: `goal_${Date.now()}` };
      let updated: Partial<AppStateData> = {};
      
      if (type === 'long') updated = { longTermGoals: [...state.longTermGoals, newGoal] };
      if (type === 'mid') updated = { midTermGoals: [...state.midTermGoals, newGoal] };
      if (type === 'short') updated = { shortTermGoals: [...state.shortTermGoals, newGoal] };
      
      const newState = { ...state, ...updated };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newState));
      return newState;
    });
  },

  deleteGoal: (type, id) => {
    set((state) => {
      let updated: Partial<AppStateData> = {};
      if (type === 'long') updated = { longTermGoals: state.longTermGoals.filter(g => g.id !== id) };
      if (type === 'mid') updated = { midTermGoals: state.midTermGoals.filter(g => g.id !== id) };
      if (type === 'short') updated = { shortTermGoals: state.shortTermGoals.filter(g => g.id !== id) };
      
      const newState = { ...state, ...updated };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newState));
      return newState;
    });
  }
}));
