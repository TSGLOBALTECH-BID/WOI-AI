'use client';

import { useState, useRef } from 'react';
import { useAssetStore } from '@/stores/assetStore';
import { AssetType } from '@/lib/types';

export function AssetLibrary() {
  const { assets, addAsset, isUploading, setUploading } = useAssetStore();
  const [selectedType, setSelectedType] = useState<AssetType | 'all'>('all');
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const filteredAssets = selectedType === 'all'
    ? assets
    : assets.filter((asset) => asset.type === selectedType);
  
  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files || files.length === 0) return;
    
    setUploading(true);
    
    for (const file of Array.from(files)) {
      const url = URL.createObjectURL(file);
      
      // Determine asset type based on file extension
      let type: AssetType = 'image';
      if (file.name.endsWith('.glb') || file.name.endsWith('.gltf')) {
        type = 'model';
      } else if (file.name.endsWith('.jpg') || file.name.endsWith('.jpeg') || 
                 file.name.endsWith('.png') || file.name.endsWith('.webp')) {
        type = 'image';
      } else if (file.name.endsWith('.jpg') || file.name.endsWith('.png')) {
        type = 'texture';
      }
      
      addAsset({
        userId: 'local-user',
        type,
        name: file.name,
        url,
        metadata: {
          size: file.size,
          format: file.type,
        },
      });
    }
    
    setUploading(false);
    
    // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };
  
  return (
    <div className="space-y-4">
      {/* Upload Button */}
      <div>
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/*,.glb,.gltf"
          onChange={handleFileUpload}
          className="hidden"
        />
        <button
          onClick={() => fileInputRef.current?.click()}
          disabled={isUploading}
          className="w-full py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors disabled:opacity-50"
        >
          {isUploading ? 'Uploading...' : 'Upload Assets'}
        </button>
      </div>
      
      {/* Type Filter */}
      <div className="flex gap-2">
        {(['all', 'image', 'model', 'texture'] as const).map((type) => (
          <button
            key={type}
            onClick={() => setSelectedType(type)}
            className={`px-3 py-1 text-xs rounded-full transition-colors ${
              selectedType === type
                ? 'bg-blue-500 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {type === 'all' ? 'All' : type.charAt(0).toUpperCase() + type.slice(1)}
          </button>
        ))}
      </div>
      
      {/* Assets Grid */}
      {filteredAssets.length === 0 ? (
        <p className="text-sm text-gray-500 text-center py-8">
          No assets uploaded yet
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-2">
          {filteredAssets.map((asset) => (
            <div
              key={asset.id}
              className="p-2 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div className="w-full h-16 bg-gray-200 rounded mb-2 flex items-center justify-center overflow-hidden">
                {asset.type === 'image' || asset.type === 'texture' ? (
                  <img 
                    src={asset.url} 
                    alt={asset.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-2xl">📦</span>
                )}
              </div>
              <p className="text-xs text-gray-700 truncate">{asset.name}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
