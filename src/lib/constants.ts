// Application constants and default values

import { CameraState, LightingState, Dimensions, FurnitureItem } from './types';

// Default room dimensions
export const DEFAULT_ROOM_DIMENSIONS: Dimensions = {
  width: 5,
  height: 2.8,
  depth: 4,
  unit: 'meters',
};

// Default camera state
export const DEFAULT_CAMERA_STATE: CameraState = {
  position: { x: 5, y: 5, z: 5 },
  target: { x: 0, y: 0, z: 0 },
  fov: 50,
  near: 0.1,
  far: 1000,
};

// Default lighting state
export const DEFAULT_LIGHTING_STATE: LightingState = {
  ambient: {
    intensity: 0.4,
    color: '#ffffff',
  },
  directional: {
    intensity: 0.8,
    color: '#ffffff',
    position: { x: 5, y: 10, z: 5 },
  },
  point: [],
};

// Grid settings
export const GRID_SIZE = 10;
export const GRID_DIVISIONS = 10;
export const GRID_COLOR = '#cccccc';
export const GRID_CENTER_LINE_COLOR = '#888888';

// Room types with default dimensions
export const ROOM_TEMPLATES = {
  bedroom: { width: 4, height: 2.8, depth: 3.5, unit: 'meters' as const },
  living: { width: 5, height: 2.8, depth: 4, unit: 'meters' as const },
  kitchen: { width: 3, height: 2.8, depth: 4, unit: 'meters' as const },
  bathroom: { width: 2.5, height: 2.5, depth: 2, unit: 'meters' as const },
  dining: { width: 3.5, height: 2.8, depth: 3, unit: 'meters' as const },
  office: { width: 3, height: 2.8, depth: 3, unit: 'meters' as const },
  studio: { width: 6, height: 2.8, depth: 5, unit: 'meters' as const },
  custom: { width: 5, height: 2.8, depth: 4, unit: 'meters' as const },
};

// Default materials
export const DEFAULT_MATERIALS = {
  wall: {
    color: '#f5f5f5',
    roughness: 0.9,
    metalness: 0,
  },
  floor: {
    color: '#d4a574',
    roughness: 0.7,
    metalness: 0.1,
  },
  ceiling: {
    color: '#ffffff',
    roughness: 1,
    metalness: 0,
  },
  furniture: {
    color: '#8b7355',
    roughness: 0.6,
    metalness: 0.1,
  },
};

// Default furniture items (built-in library)
export const DEFAULT_FURNITURE: FurnitureItem[] = [
  // Seating
  {
    id: 'sofa-3seater',
    name: '3-Seater Sofa',
    category: 'seating',
    meshType: 'box',
    dimensions: { width: 2.2, height: 0.85, depth: 0.9, unit: 'meters' },
    defaultMaterial: { color: '#4a5568', roughness: 0.8 },
  },
  {
    id: 'sofa-2seater',
    name: '2-Seater Sofa',
    category: 'seating',
    meshType: 'box',
    dimensions: { width: 1.6, height: 0.85, depth: 0.9, unit: 'meters' },
    defaultMaterial: { color: '#4a5568', roughness: 0.8 },
  },
  {
    id: 'armchair',
    name: 'Armchair',
    category: 'seating',
    meshType: 'box',
    dimensions: { width: 0.9, height: 0.95, depth: 0.85, unit: 'meters' },
    defaultMaterial: { color: '#718096', roughness: 0.8 },
  },
  {
    id: 'dining-chair',
    name: 'Dining Chair',
    category: 'seating',
    meshType: 'box',
    dimensions: { width: 0.45, height: 0.9, depth: 0.45, unit: 'meters' },
    defaultMaterial: { color: '#8b7355', roughness: 0.6 },
  },
  {
    id: 'office-chair',
    name: 'Office Chair',
    category: 'seating',
    meshType: 'cylinder',
    dimensions: { width: 0.6, height: 1.2, depth: 0.6, unit: 'meters' },
    defaultMaterial: { color: '#2d3748', roughness: 0.5 },
  },
  // Tables
  {
    id: 'dining-table',
    name: 'Dining Table',
    category: 'tables',
    meshType: 'box',
    dimensions: { width: 1.6, height: 0.75, depth: 0.9, unit: 'meters' },
    defaultMaterial: { color: '#8b7355', roughness: 0.6 },
  },
  {
    id: 'coffee-table',
    name: 'Coffee Table',
    category: 'tables',
    meshType: 'box',
    dimensions: { width: 1.2, height: 0.45, depth: 0.6, unit: 'meters' },
    defaultMaterial: { color: '#5d4e37', roughness: 0.5 },
  },
  {
    id: 'side-table',
    name: 'Side Table',
    category: 'tables',
    meshType: 'cylinder',
    dimensions: { width: 0.5, height: 0.55, depth: 0.5, unit: 'meters' },
    defaultMaterial: { color: '#8b7355', roughness: 0.6 },
  },
  {
    id: 'desk',
    name: 'Desk',
    category: 'tables',
    meshType: 'box',
    dimensions: { width: 1.4, height: 0.75, depth: 0.7, unit: 'meters' },
    defaultMaterial: { color: '#5d4e37', roughness: 0.5 },
  },
  // Storage
  {
    id: 'bookshelf',
    name: 'Bookshelf',
    category: 'storage',
    meshType: 'box',
    dimensions: { width: 0.9, height: 1.8, depth: 0.35, unit: 'meters' },
    defaultMaterial: { color: '#8b7355', roughness: 0.6 },
  },
  {
    id: 'tv-stand',
    name: 'TV Stand',
    category: 'storage',
    meshType: 'box',
    dimensions: { width: 1.5, height: 0.5, depth: 0.4, unit: 'meters' },
    defaultMaterial: { color: '#2d3748', roughness: 0.5 },
  },
  {
    id: 'wardrobe',
    name: 'Wardrobe',
    category: 'storage',
    meshType: 'box',
    dimensions: { width: 1.8, height: 2.2, depth: 0.6, unit: 'meters' },
    defaultMaterial: { color: '#8b7355', roughness: 0.6 },
  },
  {
    id: 'cabinet',
    name: 'Cabinet',
    category: 'storage',
    meshType: 'box',
    dimensions: { width: 0.8, height: 1.0, depth: 0.45, unit: 'meters' },
    defaultMaterial: { color: '#5d4e37', roughness: 0.5 },
  },
  // Beds
  {
    id: 'double-bed',
    name: 'Double Bed',
    category: 'beds',
    meshType: 'box',
    dimensions: { width: 2.0, height: 0.5, depth: 1.6, unit: 'meters' },
    defaultMaterial: { color: '#f7fafc', roughness: 0.9 },
  },
  {
    id: 'single-bed',
    name: 'Single Bed',
    category: 'beds',
    meshType: 'box',
    dimensions: { width: 1.0, height: 0.5, depth: 2.0, unit: 'meters' },
    defaultMaterial: { color: '#f7fafc', roughness: 0.9 },
  },
  // Lighting
  {
    id: 'floor-lamp',
    name: 'Floor Lamp',
    category: 'lighting',
    meshType: 'cylinder',
    dimensions: { width: 0.3, height: 1.6, depth: 0.3, unit: 'meters' },
    defaultMaterial: { color: '#ecc94b', roughness: 0.3, metalness: 0.5 },
  },
  {
    id: 'table-lamp',
    name: 'Table Lamp',
    category: 'lighting',
    meshType: 'cylinder',
    dimensions: { width: 0.25, height: 0.45, depth: 0.25, unit: 'meters' },
    defaultMaterial: { color: '#ecc94b', roughness: 0.3, metalness: 0.2 },
  },
  // Decor
  {
    id: 'plant',
    name: 'Indoor Plant',
    category: 'decor',
    meshType: 'cylinder',
    dimensions: { width: 0.4, height: 1.2, depth: 0.4, unit: 'meters' },
    defaultMaterial: { color: '#48bb78', roughness: 0.8 },
  },
  {
    id: 'rug',
    name: 'Area Rug',
    category: 'decor',
    meshType: 'box',
    dimensions: { width: 2.0, height: 0.02, depth: 1.5, unit: 'meters' },
    defaultMaterial: { color: '#9f7aea', roughness: 0.95 },
  },
  {
    id: 'mirror',
    name: 'Wall Mirror',
    category: 'decor',
    meshType: 'box',
    dimensions: { width: 0.8, height: 1.2, depth: 0.05, unit: 'meters' },
    defaultMaterial: { color: '#e2e8f0', roughness: 0.1, metalness: 0.9 },
  },
];

// Render settings presets
export const RENDER_QUALITY_PRESETS = {
  low: { width: 1280, height: 720 },
  medium: { width: 1920, height: 1080 },
  high: { width: 2560, height: 1440 },
  ultra: { width: 3840, height: 2160 },
};

// Animation durations
export const ANIMATION_DURATION = {
  fast: 150,
  normal: 300,
  slow: 500,
};

// API endpoints
export const API_ENDPOINTS = {
  projects: '/api/projects',
  assets: '/api/assets',
  upload: '/api/assets/upload',
  ai: {
    chat: '/api/ai/chat',
    layout: '/api/ai/generate-layout',
    render: '/api/ai/render',
  },
  render: {
    submit: '/api/render/submit',
    status: (id: string) => `/api/render/${id}/status`,
  },
};
