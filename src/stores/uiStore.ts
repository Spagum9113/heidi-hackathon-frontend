import { create } from 'zustand';
import type { TabName, RecordingState } from '@/types';

interface UIStore {
  activeTab: TabName;
  recordingState: RecordingState;
  selectedTemplateId: string | null;
  sidebarCollapsed: boolean;
  
  // Actions
  setActiveTab: (tab: TabName) => void;
  setRecordingState: (state: RecordingState) => void;
  setTemplate: (id: string) => void;
  toggleSidebar: () => void;
}

export const useUIStore = create<UIStore>((set) => ({
  activeTab: 'note',
  recordingState: 'idle',
  selectedTemplateId: null,
  sidebarCollapsed: false,
  
  setActiveTab: (tab) => set({ activeTab: tab }),
  
  setRecordingState: (state) => set({ recordingState: state }),
  
  setTemplate: (id) => set({ selectedTemplateId: id }),
  
  toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
}));

