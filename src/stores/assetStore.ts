// Asset Store - Zustand state management for user assets

import { create } from 'zustand';
import { v4 as uuidv4 } from 'uuid';
import { Asset, AssetType } from '@/lib/types';

interface AssetActions {
  // Asset management
  addAsset: (asset: Omit<Asset, 'id' | 'createdAt'>) => Asset;
  removeAsset: (id: string) => void;
  updateAsset: (id: string, props: Partial<Asset>) => void;
  
  // Asset queries
  getAssetsByType: (type: AssetType) => Asset[];
  getAssetsByProject: (projectId: string) => Asset[];
  
  // Loading states
  setLoading: (loading: boolean) => void;
  setUploading: (uploading: boolean) => void;
}

interface AssetState {
  assets: Asset[];
  isLoading: boolean;
  isUploading: boolean;
}

type AssetStore = AssetState & AssetActions;

export const useAssetStore = create<AssetStore>((set, get) => ({
  assets: [],
  isLoading: false,
  isUploading: false,

  addAsset: (assetData) => {
    const newAsset: Asset = {
      ...assetData,
      id: uuidv4(),
      createdAt: new Date().toISOString(),
    };
    
    set((state) => ({
      assets: [...state.assets, newAsset],
    }));
    
    return newAsset;
  },

  removeAsset: (id) => {
    set((state) => ({
      assets: state.assets.filter((asset) => asset.id !== id),
    }));
  },

  updateAsset: (id, props) => {
    set((state) => ({
      assets: state.assets.map((asset) =>
        asset.id === id ? { ...asset, ...props } : asset
      ),
    }));
  },

  getAssetsByType: (type) => {
    return get().assets.filter((asset) => asset.type === type);
  },

  getAssetsByProject: (projectId) => {
    return get().assets.filter((asset) => asset.projectId === projectId);
  },

  setLoading: (loading) => {
    set({ isLoading: loading });
  },

  setUploading: (uploading) => {
    set({ isUploading: uploading });
  },
}));

// Selector hooks
export const useAssets = () => useAssetStore((state) => state.assets);
export const useImages = () => useAssetStore((state) => state.assets.filter((a) => a.type === 'image'));
export const useModels = () => useAssetStore((state) => state.assets.filter((a) => a.type === 'model'));
export const useTextures = () => useAssetStore((state) => state.assets.filter((a) => a.type === 'texture'));
