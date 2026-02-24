// Project Store - Zustand state management for projects

import { create } from 'zustand';
import { v4 as uuidv4 } from 'uuid';
import { Project, ProjectSettings, RoomType, Dimensions } from '@/lib/types';
import { ROOM_TEMPLATES } from '@/lib/constants';

interface ProjectActions {
  // Project CRUD
  createProject: (name: string, roomType: RoomType, dimensions?: Dimensions) => Project;
  updateProject: (id: string, props: Partial<Project>) => void;
  deleteProject: (id: string) => void;
  setCurrentProject: (project: Project | null) => void;
  
  // Project settings
  updateSettings: (settings: Partial<ProjectSettings>) => void;
  
  // Loading states
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

interface ProjectState {
  projects: Project[];
  currentProject: Project | null;
  isLoading: boolean;
  error: string | null;
}

type ProjectStore = ProjectState & ProjectActions;

export const useProjectStore = create<ProjectStore>((set, get) => ({
  projects: [],
  currentProject: null,
  isLoading: false,
  error: null,

  createProject: (name, roomType, dimensions) => {
    const template = ROOM_TEMPLATES[roomType];
    const projectDimensions = dimensions || template;
    
    const newProject: Project = {
      id: uuidv4(),
      userId: '', // Will be set when auth is implemented
      name,
      roomType,
      dimensions: projectDimensions,
      settings: {
        lighting: {},
        camera: {},
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    set((state) => ({
      projects: [...state.projects, newProject],
      currentProject: newProject,
    }));
    
    return newProject;
  },

  updateProject: (id, props) => {
    set((state) => ({
      projects: state.projects.map((project) =>
        project.id === id
          ? { ...project, ...props, updatedAt: new Date().toISOString() }
          : project
      ),
      currentProject:
        state.currentProject?.id === id
          ? { ...state.currentProject, ...props, updatedAt: new Date().toISOString() }
          : state.currentProject,
    }));
  },

  deleteProject: (id) => {
    set((state) => ({
      projects: state.projects.filter((project) => project.id !== id),
      currentProject: state.currentProject?.id === id ? null : state.currentProject,
    }));
  },

  setCurrentProject: (project) => {
    set({ currentProject: project });
  },

  updateSettings: (settings) => {
    set((state) => ({
      currentProject: state.currentProject
        ? {
            ...state.currentProject,
            settings: { ...state.currentProject.settings, ...settings },
            updatedAt: new Date().toISOString(),
          }
        : null,
    }));
  },

  setLoading: (loading) => {
    set({ isLoading: loading });
  },

  setError: (error) => {
    set({ error });
  },
}));

// Selector hooks
export const useCurrentProject = () => useProjectStore((state) => state.currentProject);
export const useProjects = () => useProjectStore((state) => state.projects);
