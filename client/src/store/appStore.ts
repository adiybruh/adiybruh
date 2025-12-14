import { create } from 'zustand';

interface HealthStatus {
  status: string;
  timestamp: string;
  lastCheck?: string;
}

interface AppState {
  healthStatus: HealthStatus | null;
  loading: boolean;
  error: string | null;
  fetchHealth: () => Promise<void>;
  resetError: () => void;
}

const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export const useAppStore = create<AppState>((set) => ({
  healthStatus: null,
  loading: false,
  error: null,

  fetchHealth: async () => {
    set({ loading: true, error: null });
    try {
      const response = await fetch(`${apiUrl}/api/health`);
      if (!response.ok) throw new Error('Failed to fetch health status');
      const data = await response.json();
      set({ healthStatus: data, loading: false });
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Unknown error',
        loading: false,
      });
    }
  },

  resetError: () => set({ error: null }),
}));
