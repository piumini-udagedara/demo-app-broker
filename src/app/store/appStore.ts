import { create } from 'zustand';
import { TabValue } from '../types';
import { BorrowerDetailResponse } from '../types/api';

interface AppState {
  activeTab: TabValue;
  activeBorrower: BorrowerDetailResponse | null;
  aiAssistantEnabled: boolean;
  setActiveTab: (tab: TabValue) => void;
  setActiveBorrower: (borrower: BorrowerDetailResponse) => void;
  toggleAiAssistant: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  activeTab: 'new',
  activeBorrower: null,
  aiAssistantEnabled: true,
  setActiveTab: (tab) => set({ activeTab: tab }),
  setActiveBorrower: (borrower) => set({ activeBorrower: borrower }),
  toggleAiAssistant: () => set((state) => ({ aiAssistantEnabled: !state.aiAssistantEnabled })),
}));