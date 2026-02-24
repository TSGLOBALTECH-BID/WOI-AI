// UI Store - Zustand state management for UI state

import { create } from 'zustand';
import { v4 as uuidv4 } from 'uuid';
import { UIState, Notification } from '@/lib/types';

type PanelType = 'furniture' | 'assets' | 'ai' | 'render' | 'properties' | null;

interface UIActions {
  // Panel management
  setActivePanel: (panel: PanelType) => void;
  togglePanel: (panel: PanelType) => void;
  
  // View mode
  setViewMode: (mode: '2d' | '3d') => void;
  toggleViewMode: () => void;
  
  // Sidebar
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  
  // Toolbar
  setToolbarVisible: (visible: boolean) => void;
  
  // Loading
  setLoading: (loading: boolean) => void;
  
  // Notifications
  addNotification: (notification: Omit<Notification, 'id'>) => void;
  removeNotification: (id: string) => void;
  clearNotifications: () => void;
}

type UIStore = UIState & UIActions;

const initialState: UIState = {
  activePanel: 'furniture',
  viewMode: '3d',
  sidebarOpen: true,
  toolbarVisible: true,
  isLoading: false,
  notifications: [],
};

export const useUIStore = create<UIStore>((set) => ({
  ...initialState,

  // Panel management
  setActivePanel: (panel) => {
    set({ activePanel: panel });
  },

  togglePanel: (panel) => {
    set((state) => ({
      activePanel: state.activePanel === panel ? null : panel,
    }));
  },

  // View mode
  setViewMode: (mode) => {
    set({ viewMode: mode });
  },

  toggleViewMode: () => {
    set((state) => ({
      viewMode: state.viewMode === '3d' ? '2d' : '3d',
    }));
  },

  // Sidebar
  toggleSidebar: () => {
    set((state) => ({ sidebarOpen: !state.sidebarOpen }));
  },

  setSidebarOpen: (open) => {
    set({ sidebarOpen: open });
  },

  // Toolbar
  setToolbarVisible: (visible) => {
    set({ toolbarVisible: visible });
  },

  // Loading
  setLoading: (loading) => {
    set({ isLoading: loading });
  },

  // Notifications
  addNotification: (notification) => {
    const newNotification: Notification = {
      ...notification,
      id: uuidv4(),
    };
    
    set((state) => ({
      notifications: [...state.notifications, newNotification],
    }));
    
    // Auto-remove notification after duration
    const duration = notification.duration || 5000;
    if (duration > 0) {
      setTimeout(() => {
        set((state) => ({
          notifications: state.notifications.filter((n) => n.id !== newNotification.id),
        }));
      }, duration);
    }
  },

  removeNotification: (id) => {
    set((state) => ({
      notifications: state.notifications.filter((n) => n.id !== id),
    }));
  },

  clearNotifications: () => {
    set({ notifications: [] });
  },
}));

// Selector hooks
export const useViewMode = () => useUIStore((state) => state.viewMode);
export const useActivePanel = () => useUIStore((state) => state.activePanel);
export const useNotifications = () => useUIStore((state) => state.notifications);
