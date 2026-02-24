'use client';

import { useState } from 'react';
import { useUIStore } from '@/stores/uiStore';
import { FurnitureLibrary } from '@/components/furniture/FurnitureLibrary';
import { AssetLibrary } from '@/components/assets/AssetLibrary';
import { AIChatPanel } from '@/components/ai/AIChatPanel';

type PanelId = 'furniture' | 'assets' | 'ai' | 'render' | 'properties';

const panels: { id: PanelId; label: string; icon: string }[] = [
  { id: 'furniture', label: 'Furniture', icon: '🪑' },
  { id: 'assets', label: 'Assets', icon: '📁' },
  { id: 'ai', label: 'AI Design', icon: '🤖' },
  { id: 'render', label: 'Export', icon: '📷' },
  { id: 'properties', label: 'Properties', icon: '⚙️' },
];

export function Sidebar() {
  const { activePanel, setActivePanel, sidebarOpen, toggleSidebar } = useUIStore();
  const [expandedPanel, setExpandedPanel] = useState<PanelId | null>('furniture');
  
  return (
    <div 
      className={`bg-white border-r border-gray-200 flex flex-col transition-all duration-300 ${
        sidebarOpen ? 'w-72' : 'w-16'
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        {sidebarOpen && (
          <h1 className="text-lg font-bold text-gray-800">InteriorViz AI</h1>
        )}
        <button
          onClick={toggleSidebar}
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
          title={sidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'}
        >
          {sidebarOpen ? '◀' : '▶'}
        </button>
      </div>
      
      {/* Panel Tabs */}
      {sidebarOpen && (
        <div className="flex flex-wrap gap-1 p-2 border-b border-gray-200">
          {panels.map((panel) => (
            <button
              key={panel.id}
              onClick={() => {
                setActivePanel(panel.id);
                setExpandedPanel(expandedPanel === panel.id ? null : panel.id);
              }}
              className={`flex-1 min-w-[80px] py-2 px-2 text-xs rounded-lg transition-colors ${
                activePanel === panel.id
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <span className="block text-lg mb-1">{panel.icon}</span>
              {panel.label}
            </button>
          ))}
        </div>
      )}
      
      {/* Panel Content */}
      {sidebarOpen && expandedPanel && (
        <div className="flex-1 overflow-y-auto p-4">
          {expandedPanel === 'furniture' && <FurnitureLibrary />}
          {expandedPanel === 'assets' && <AssetLibrary />}
          {expandedPanel === 'ai' && <AIChatPanel />}
          {expandedPanel === 'render' && <RenderSettings />}
          {expandedPanel === 'properties' && <PropertyPanelContent />}
        </div>
      )}
      
      {/* Collapsed state - show icons only */}
      {!sidebarOpen && (
        <div className="flex flex-col items-center gap-2 py-4">
          {panels.map((panel) => (
            <button
              key={panel.id}
              onClick={() => {
                setActivePanel(panel.id);
                setExpandedPanel(panel.id);
              }}
              className={`p-3 rounded-lg transition-colors ${
                activePanel === panel.id
                  ? 'bg-blue-500 text-white'
                  : 'hover:bg-gray-100'
              }`}
              title={panel.label}
            >
              <span className="text-xl">{panel.icon}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// Render settings placeholder
function RenderSettings() {
  return (
    <div className="space-y-4">
      <h3 className="font-semibold text-gray-700">Export Settings</h3>
      
      <div className="space-y-2">
        <label className="block text-sm text-gray-600">Resolution</label>
        <select className="w-full p-2 border border-gray-300 rounded-lg">
          <option value="1280x720">1280 x 720 (HD)</option>
          <option value="1920x1080" selected>1920 x 1080 (Full HD)</option>
          <option value="2560x1440">2560 x 1440 (2K)</option>
          <option value="3840x2160">3840 x 2160 (4K)</option>
        </select>
      </div>
      
      <div className="space-y-2">
        <label className="block text-sm text-gray-600">Format</label>
        <select className="w-full p-2 border border-gray-300 rounded-lg">
          <option value="png">PNG</option>
          <option value="jpeg">JPEG</option>
        </select>
      </div>
      
      <button className="w-full py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
        Export Image
      </button>
    </div>
  );
}

// Property panel content placeholder
function PropertyPanelContent() {
  return (
    <div className="space-y-4">
      <h3 className="font-semibold text-gray-700">Object Properties</h3>
      <p className="text-sm text-gray-500">Select an object to view its properties</p>
    </div>
  );
}
