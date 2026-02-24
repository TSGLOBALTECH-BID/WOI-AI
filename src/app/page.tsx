'use client';

import dynamic from 'next/dynamic';
import { Sidebar } from '@/components/ui/Sidebar';
import { Toolbar } from '@/components/ui/Toolbar';
import { useUIStore } from '@/stores/uiStore';

// Dynamic imports for client-side components
const Scene3D = dynamic(
  () => import('@/components/canvas/Scene3D').then((mod) => mod.Scene3D),
  { 
    ssr: false,
    loading: () => (
      <div className="w-full h-full flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading 3D Scene...</p>
        </div>
      </div>
    ),
  }
);

const FloorPlan2D = dynamic(
  () => import('@/components/canvas/FloorPlan2D').then((mod) => mod.FloorPlan2D),
  { 
    ssr: false,
    loading: () => (
      <div className="w-full h-full flex items-center justify-center bg-gray-200">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading 2D View...</p>
        </div>
      </div>
    ),
  }
);

export default function HomePage() {
  const { viewMode, isLoading } = useUIStore();
  
  return (
    <main className="flex h-screen w-screen overflow-hidden bg-gray-100">
      {/* Sidebar */}
      <Sidebar />
      
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        {/* Toolbar */}
        <Toolbar />
        
        {/* Canvas Area */}
        <div className="flex-1 relative">
          {viewMode === '3d' ? (
            <Scene3D />
          ) : (
            <FloorPlan2D />
          )}
          
          {/* Loading Overlay */}
          {isLoading && (
            <div className="absolute inset-0 bg-black/30 flex items-center justify-center z-50">
              <div className="bg-white rounded-lg p-6 shadow-lg">
                <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-500 mx-auto mb-4"></div>
                <p className="text-gray-700">Loading...</p>
              </div>
            </div>
          )}
        </div>
        
        {/* Status Bar */}
        <div className="h-8 bg-gray-800 text-white text-xs px-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span>InteriorViz AI v0.1.0</span>
            <span className="text-gray-400">|</span>
            <span>3D View</span>
          </div>
          <div className="flex items-center gap-4">
            <span>Left Click: Select</span>
            <span>Right Click: Rotate</span>
            <span>Scroll: Zoom</span>
          </div>
        </div>
      </div>
    </main>
  );
}
