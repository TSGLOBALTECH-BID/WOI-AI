// Scene Store - Zustand state management for 3D scene

import { create } from 'zustand';
import { v4 as uuidv4 } from 'uuid';
import { 
  ThreeObject, 
  SceneState, 
  CameraState, 
  LightingState, 
  Dimensions, 
  RoomType,
  MeshMaterial 
} from '@/lib/types';
import { 
  DEFAULT_CAMERA_STATE, 
  DEFAULT_LIGHTING_STATE, 
  DEFAULT_ROOM_DIMENSIONS 
} from '@/lib/constants';

interface SceneActions {
  // Object management
  addObject: (object: Omit<ThreeObject, 'id'>) => string;
  removeObject: (id: string) => void;
  updateObject: (id: string, props: Partial<ThreeObject>) => void;
  setSelectedObject: (id: string | null) => void;
  duplicateObject: (id: string) => string | null;
  
  // Scene management
  clearScene: () => void;
  loadScene: (state: Partial<SceneState>) => void;
  serializeScene: () => string;
  
  // Room settings
  setRoomDimensions: (dimensions: Dimensions) => void;
  setRoomType: (type: RoomType) => void;
  
  // Camera
  setCamera: (camera: Partial<CameraState>) => void;
  
  // Lighting
  setLighting: (lighting: Partial<LightingState>) => void;
  
  // Grid
  toggleGrid: () => void;
  setGridSize: (size: number) => void;
}

type SceneStore = SceneState & SceneActions;

const initialState: SceneState = {
  objects: [],
  selectedObjectId: null,
  camera: DEFAULT_CAMERA_STATE,
  lighting: DEFAULT_LIGHTING_STATE,
  roomDimensions: DEFAULT_ROOM_DIMENSIONS,
  roomType: 'living',
  gridVisible: true,
  gridSize: 10,
};

export const useSceneStore = create<SceneStore>((set, get) => ({
  ...initialState,

  // Object management
  addObject: (object) => {
    const id = uuidv4();
    const newObject: ThreeObject = {
      ...object,
      id,
    };
    set((state) => ({
      objects: [...state.objects, newObject],
    }));
    return id;
  },

  removeObject: (id) => {
    set((state) => ({
      objects: state.objects.filter((obj) => obj.id !== id),
      selectedObjectId: state.selectedObjectId === id ? null : state.selectedObjectId,
    }));
  },

  updateObject: (id, props) => {
    set((state) => ({
      objects: state.objects.map((obj) =>
        obj.id === id ? { ...obj, ...props } : obj
      ),
    }));
  },

  setSelectedObject: (id) => {
    set({ selectedObjectId: id });
  },

  duplicateObject: (id) => {
    const state = get();
    const objectToDuplicate = state.objects.find((obj) => obj.id === id);
    
    if (!objectToDuplicate) return null;
    
    const newId = uuidv4();
    const duplicatedObject: ThreeObject = {
      ...objectToDuplicate,
      id: newId,
      name: `${objectToDuplicate.name} (Copy)`,
      position: {
        x: objectToDuplicate.position.x + 0.5,
        y: objectToDuplicate.position.y,
        z: objectToDuplicate.position.z + 0.5,
      },
    };
    
    set((state) => ({
      objects: [...state.objects, duplicatedObject],
    }));
    
    return newId;
  },

  // Scene management
  clearScene: () => {
    set({
      objects: [],
      selectedObjectId: null,
    });
  },

  loadScene: (sceneState) => {
    set((state) => ({
      ...state,
      ...sceneState,
    }));
  },

  serializeScene: () => {
    const state = get();
    return JSON.stringify({
      objects: state.objects,
      camera: state.camera,
      lighting: state.lighting,
      roomDimensions: state.roomDimensions,
      roomType: state.roomType,
      gridVisible: state.gridVisible,
      gridSize: state.gridSize,
    });
  },

  // Room settings
  setRoomDimensions: (dimensions) => {
    set({ roomDimensions: dimensions });
  },

  setRoomType: (type) => {
    set({ roomType: type });
  },

  // Camera
  setCamera: (camera) => {
    set((state) => ({
      camera: { ...state.camera, ...camera },
    }));
  },

  // Lighting
  setLighting: (lighting) => {
    set((state) => ({
      lighting: { ...state.lighting, ...lighting },
    }));
  },

  // Grid
  toggleGrid: () => {
    set((state) => ({ gridVisible: !state.gridVisible }));
  },

  setGridSize: (size) => {
    set({ gridSize: size });
  },
}));

// Selector hooks for optimized re-renders
export const useSelectedObject = () => {
  const objects = useSceneStore((state) => state.objects);
  const selectedObjectId = useSceneStore((state) => state.selectedObjectId);
  return objects.find((obj) => obj.id === selectedObjectId) || null;
};

export const useObjectsByType = (type: string) => {
  const objects = useSceneStore((state) => state.objects);
  return objects.filter((obj) => obj.type === type);
};
