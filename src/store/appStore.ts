import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Task {
  id: string;
  title: string;
  linkedGoalId: string;
  priority: 'Low' | 'Medium' | 'High';
  deadline: string;
  completed: boolean;
  createdAt: string;
}

export interface Goal {
  id: string;
  title: string;
  targetDate: string;
  linkedGoalId?: string; // For mid and short term to link upwards
}

export interface AppState {
  onboardingCompleted: boolean;
  personalInfo: {
    name: string;
    age: string;
    occupation: string;
    category: string;
    targetDate: string;
  };
  longTermGoals: Goal[];
  midTermGoals: Goal[];
  shortTermGoals: Goal[];
  tasks: Task[];
  settings: {
    avatar: string;
  };
  
  // Actions
  completeOnboarding: () => void;
  initializeStore: () => void;
  addTask: (task: Omit<Task, 'id' | 'createdAt'>) => void;
  toggleTask: (taskId: string) => void;
}

const DEFAULT_STATE = {
  onboardingCompleted: false,
  personalInfo: {
    name: "",
    age: "",
    occupation: "",
    category: "",
    targetDate: ""
  },
  longTermGoals: [],
  midTermGoals: [],
  shortTermGoals: [],
  tasks: [],
  settings: {
    avatar: "assets/images/profiles/Asta.jfif"
  }
};

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      ...DEFAULT_STATE,

      completeOnboarding: () => set({ onboardingCompleted: true }),

      initializeStore: () => {
        // Attempt to migrate from vanilla app state if our zustand state is fresh
        const vanillaStateStr = localStorage.getItem('asta_v1_app_state');
        if (vanillaStateStr) {
          try {
            const vanillaState = JSON.parse(vanillaStateStr);
            set((state) => {
              // Only merge if we haven't already migrated
              if (!state.onboardingCompleted && vanillaState.onboardingCompleted) {
                return { ...state, ...vanillaState };
              }
              return state;
            });
          } catch (e) {
            console.error('Migration failed', e);
          }
        }
      },

      addTask: (taskData) => set((state) => ({
        tasks: [
          ...state.tasks,
          {
            ...taskData,
            id: `task_${Date.now()}`,
            createdAt: new Date().toISOString()
          }
        ]
      })),

      toggleTask: (taskId) => set((state) => ({
        tasks: state.tasks.map(t => t.id === taskId ? { ...t, completed: !t.completed } : t)
      })),
    }),
    {
      name: 'asta-react-storage',
    }
  )
);
