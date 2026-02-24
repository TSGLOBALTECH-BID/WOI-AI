'use client';

import { useUIStore } from '@/stores/uiStore';
import { useSceneStore } from '@/stores/sceneStore';
import { useProjectStore } from '@/stores/projectStore';

export function Toolbar() {
  const { viewMode, setViewMode, toggleViewMode, addNotification } = useUIStore();
  const { toggleGrid, gridVisible, objects, serializeScene } = useSceneStore();
  const { currentProject } = useProjectStore();
  
  const handleSave = () => {
    const sceneData = serializeScene();
    localStorage.setItem(`scene_${currentProject?.id || 'default'}`, sceneData);
    addNotification({
      type: 'success',
      message: 'Scene saved successfully!',
      duration: 3000,
    });
  };
  
  const handleLoad = () => {
    const savedData = localStorage.getItem(`scene_${currentProject?.id || 'default'}`);
    if (savedData) {
      try {
        const data = JSON.parse(savedData);
        useSceneStore.getState().loadScene(data);
        addNotification({
          type: 'success',
          message: 'Scene loaded successfully!',
          duration: 3000,
        });
      } catch (e) {
        addNotification({
          type: 'error',
          message: 'Failed to load scene data',
          duration: 3000,
        });
      }
    } else {
      addNotification({
        type: 'info',
        message: 'No saved scene found',
        duration: 3000,
      });
    }
  };
  
  return (
    <div className="h-12 bg-white border-b border-gray-200 flex items-center px-4 gap-2">
      {/* Logo/Title */}
      <div className="flex items-center gap-2 mr-4">
        <span className="text-xl">🏠</span>
        <span className="font-semibold text-gray-800">
          {currentProject?.name || 'Untitled Project'}
        </span>
      </div>
      
      {/* Divider */}
      <div className="w-px h-8 bg-gray-200"></div>
      
      {/* View Mode Toggle */}
      <div className="flex rounded-lg overflow-hidden border border-gray-300">
        <button
          onClick={() => setViewMode('2d')}
          className={`px-3 py-1 text-sm transition-colors ${
            viewMode === '2d'
              ? 'bg-blue-500 text-white'
              : 'bg-white text-gray-600 hover:bg-gray-100'
          }`}
        >
          2D
        </button>
        <button
          onClick={() => setViewMode('3d')}
          className={`px-3 py-1 text-sm transition-colors ${
            viewMode === '3d'
              ? 'bg-blue-500 text-white'
              : 'bg-white text-gray-600 hover:bg-gray-100'
          }`}
        >
          3D
        </button>
      </div>
      
      {/* Divider */}
      <div className="w-px h-8 bg-gray-200"></div>
      
      {/* Tools */}
      <div className="flex items-center gap-1">
        {/* Grid Toggle */}
        <button
          onClick={toggleGrid}
          className={`p-2 rounded-lg transition-colors ${
            gridVisible
              ? 'bg-blue-100 text-blue-600'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
          title="Toggle Grid"
        >
          📐
        </button>
        
        {/* Undo/Redo Placeholders */}
        <button
          className="p-2 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors"
          title="Undo (Coming Soon)"
        >
          ↩️
        </button>
        <button
          className="p-2 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors"
          title="Redo (Coming Soon)"
        >
          ↪️
        </button>
      </div>
      
      {/* Spacer */}
      <div className="flex-1"></div>
      
      {/* Right side actions */}
      <div className="flex items-center gap-2">
        {/* Save/Load */}
        <button
          onClick={handleSave}
          className="px-3 py-1.5 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
        >
          Save
        </button>
        <button
          onClick={handleLoad}
          className="px-3 py-1.5 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
        >
          Load
        </button>
        
        {/* Object Count */}
        <span className="px-3 py-1 text-xs bg-gray-100 text-gray-600 rounded-full">
          {objects.length} objects
        </span>
      </div>
    </div>
  );
}
