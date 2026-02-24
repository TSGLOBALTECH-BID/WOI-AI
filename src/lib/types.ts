// Core type definitions for InteriorViz AI

import { Vector3, Euler, MeshStandardMaterial, Color } from 'three';

// Room Types
export type RoomType = 
  | 'bedroom' 
  | 'living' 
  | 'kitchen' 
  | 'bathroom' 
  | 'dining' 
  | 'office' 
  | 'studio'
  | 'custom';

export type Unit = 'meters' | 'feet' | 'inches';

// Dimension type
export interface Dimensions {
  width: number;
  height: number;
  depth?: number;
  unit: Unit;
}

// Position and Rotation
export interface Position {
  x: number;
  y: number;
  z: number;
}

export interface Rotation {
  x: number;
  y: number;
  z: number;
}

// Three.js Object Types
export type ThreeObjectType = 
  | 'furniture'
  | 'wall'
  | 'floor'
  | 'ceiling'
  | 'door'
  | 'window'
  | 'light';

export interface ThreeObject {
  id: string;
  type: ThreeObjectType;
  name: string;
  position: Position;
  rotation: Rotation;
  scale: Position;
  meshType: string;
  dimensions: Dimensions;
  material?: MeshMaterial;
  children?: ThreeObject[];
  properties?: Record<string, unknown>;
}

export interface MeshMaterial {
  color: string;
  roughness?: number;
  metalness?: number;
  texture?: string;
  opacity?: number;
  transparent?: boolean;
}

// Camera State
export interface CameraState {
  position: Position;
  target: Position;
  fov: number;
  near: number;
  far: number;
}

// Lighting State
export interface LightingState {
  ambient: {
    intensity: number;
    color: string;
  };
  directional: {
    intensity: number;
    color: string;
    position: Position;
  };
  point: {
    intensity: number;
    color: string;
    position: Position;
  }[];
}

// Scene State
export interface SceneState {
  objects: ThreeObject[];
  selectedObjectId: string | null;
  camera: CameraState;
  lighting: LightingState;
  roomDimensions: Dimensions;
  roomType: RoomType;
  gridVisible: boolean;
  gridSize: number;
}

// Project Types
export interface Project {
  id: string;
  userId: string;
  name: string;
  roomType: RoomType;
  dimensions: Dimensions;
  thumbnail?: string;
  settings: ProjectSettings;
  createdAt: string;
  updatedAt: string;
}

export interface ProjectSettings {
  lighting: Partial<LightingState>;
  camera: Partial<CameraState>;
}

// Scene (for saving/loading)
export interface Scene {
  id: string;
  projectId: string;
  version: number;
  data: SceneState;
  thumbnail?: string;
  createdAt: string;
}

// Asset Types
export type AssetType = 'image' | 'model' | 'texture';

export interface Asset {
  id: string;
  userId: string;
  projectId?: string;
  type: AssetType;
  name: string;
  url: string;
  thumbnail?: string;
  metadata: {
    dimensions?: { width: number; height: number };
    format?: string;
    size?: number;
    vertices?: number;
    faces?: number;
  };
  createdAt: string;
}

// Furniture Item
export interface FurnitureItem {
  id: string;
  name: string;
  category: FurnitureCategory;
  meshType: string;
  dimensions: Dimensions;
  defaultMaterial: MeshMaterial;
  thumbnail?: string;
}

export type FurnitureCategory = 
  | 'seating'
  | 'tables'
  | 'storage'
  | 'beds'
  | 'lighting'
  | 'decor'
  | 'outdoor';

// UI State
export interface UIState {
  activePanel: 'furniture' | 'assets' | 'ai' | 'render' | 'properties' | null;
  viewMode: '2d' | '3d';
  sidebarOpen: boolean;
  toolbarVisible: boolean;
  isLoading: boolean;
  notifications: Notification[];
}

export interface Notification {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  message: string;
  duration?: number;
}

// Render Job
export type RenderType = 'image' | 'video' | 'panorama';
export type RenderStatus = 'queued' | 'processing' | 'completed' | 'failed';

export interface RenderJob {
  id: string;
  projectId: string;
  type: RenderType;
  status: RenderStatus;
  outputUrl?: string;
  settings: RenderSettings;
  progress?: number;
  createdAt: string;
}

export interface RenderSettings {
  resolution: { width: number; height: number };
  quality: 'low' | 'medium' | 'high' | 'ultra';
  format: 'png' | 'jpeg';
  includeWatermark?: boolean;
}

// User Types
export interface User {
  id: string;
  email: string;
  name?: string;
  avatar?: string;
  preferences: UserPreferences;
  createdAt: string;
}

export interface UserPreferences {
  designStyle?: string;
  colorPreferences?: string[];
  defaultUnits?: Unit;
}

// API Response Types
export interface ApiResponse<T> {
  data?: T;
  error?: string;
  success: boolean;
}

import type { Group } from 'three';

// Furniture Library Item (with geometry)
export interface FurnitureLibraryItem extends FurnitureItem {
  // Function to create the 3D mesh
  createMesh: () => Group;
}
