'use client';

import { useState } from 'react';
import { useSceneStore } from '@/stores/sceneStore';
import { DEFAULT_FURNITURE } from '@/lib/constants';
import { FurnitureItem, FurnitureCategory } from '@/lib/types';

const categories: { id: FurnitureCategory; label: string }[] = [
  { id: 'seating', label: 'Seating' },
  { id: 'tables', label: 'Tables' },
  { id: 'storage', label: 'Storage' },
  { id: 'beds', label: 'Beds' },
  { id: 'lighting', label: 'Lighting' },
  { id: 'decor', label: 'Decor' },
];

export function FurnitureLibrary() {
  const [selectedCategory, setSelectedCategory] = useState<FurnitureCategory | 'all'>('all');
  const { addObject, roomDimensions } = useSceneStore();
  
  const filteredFurniture = selectedCategory === 'all'
    ? DEFAULT_FURNITURE
    : DEFAULT_FURNITURE.filter((item) => item.category === selectedCategory);
  
  const handleAddFurniture = (item: FurnitureItem) => {
    // Calculate position based on room dimensions
    const roomWidth = roomDimensions.width;
    const roomDepth = roomDimensions.depth || roomWidth;
    
    addObject({
      type: 'furniture',
      name: item.name,
      meshType: item.meshType,
      dimensions: item.dimensions,
      material: item.defaultMaterial,
      position: {
        x: 0,
        y: 0,
        z: 0,
      },
      rotation: {
        x: 0,
        y: 0,
        z: 0,
      },
      scale: {
        x: 1,
        y: 1,
        z: 1,
      },
    });
  };
  
  return (
    <div className="space-y-4">
      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setSelectedCategory('all')}
          className={`px-3 py-1 text-xs rounded-full transition-colors ${
            selectedCategory === 'all'
              ? 'bg-blue-500 text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          All
        </button>
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            className={`px-3 py-1 text-xs rounded-full transition-colors ${
              selectedCategory === category.id
                ? 'bg-blue-500 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {category.label}
          </button>
        ))}
      </div>
      
      {/* Furniture Grid */}
      <div className="grid grid-cols-2 gap-2">
        {filteredFurniture.map((item) => (
          <button
            key={item.id}
            onClick={() => handleAddFurniture(item)}
            className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors text-left"
          >
            <div className="w-full h-16 bg-gray-200 rounded mb-2 flex items-center justify-center text-2xl">
              {getFurnitureIcon(item.category)}
            </div>
            <p className="text-xs text-gray-700 truncate">{item.name}</p>
            <p className="text-xs text-gray-400">
              {item.dimensions.width}m x {item.dimensions.depth}m
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}

function getFurnitureIcon(category: FurnitureCategory): string {
  const icons: Record<FurnitureCategory, string> = {
    seating: '🪑',
    tables: '🪵',
    storage: '🗄️',
    beds: '🛏️',
    lighting: '💡',
    decor: '🌿',
    outdoor: '🌳',
  };
  return icons[category] || '📦';
}
