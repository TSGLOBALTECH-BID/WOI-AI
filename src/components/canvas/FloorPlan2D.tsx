'use client';

import { useEffect, useRef, useState } from 'react';
import { useSceneStore } from '@/stores/sceneStore';
import * as fabric from 'fabric';

export function FloorPlan2D() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fabricRef = useRef<fabric.Canvas | null>(null);
  const { objects, roomDimensions, setSelectedObject } = useSceneStore();
  const [isReady, setIsReady] = useState(false);
  
  // Initialize Fabric.js canvas
  useEffect(() => {
    if (!canvasRef.current) return;
    
    const canvas = new fabric.Canvas(canvasRef.current, {
      backgroundColor: '#f5f5f5',
      selection: true,
    });
    
    fabricRef.current = canvas;
    setIsReady(true);
    
    // Handle selection
    canvas.on('selection:created', (e: any) => {
      if (e.selected && e.selected.length > 0) {
        const selected = e.selected[0];
        if (selected && selected.name) {
          // Find corresponding object in store
          const obj = objects.find((o) => o.name === selected.name);
          if (obj) {
            setSelectedObject(obj.id);
          }
        }
      }
    });
    
    canvas.on('selection:cleared', () => {
      setSelectedObject(null);
    });
    
    return () => {
      canvas.dispose();
    };
  }, []);
  
  // Draw room when dimensions change
  useEffect(() => {
    if (!isReady || !fabricRef.current) return;
    
    const canvas = fabricRef.current;
    canvas.clear();
    canvas.backgroundColor = '#f5f5f5';
    
    const width = roomDimensions.width;
    const depth = roomDimensions.depth || roomDimensions.width;
    const scale = 50; // pixels per meter
    
    // Draw floor
    const floor = new fabric.Rect({
      left: 0,
      top: 0,
      width: width * scale,
      height: depth * scale,
      fill: '#e8dcc8',
      stroke: '#8b7355',
      strokeWidth: 2,
      selectable: false,
    });
    canvas.add(floor);
    
    // Draw walls
    const wallHeight = 2.8 * scale * 0.1; // Visual wall height
    
    // Back wall
    canvas.add(new fabric.Rect({
      left: 0,
      top: -wallHeight,
      width: width * scale,
      height: wallHeight,
      fill: '#d4d4d4',
      stroke: '#888888',
      selectable: false,
    }));
    
    // Left wall
    canvas.add(new fabric.Rect({
      left: -wallHeight,
      top: 0,
      width: wallHeight,
      height: depth * scale,
      fill: '#d4d4d4',
      stroke: '#888888',
      selectable: false,
    }));
    
    // Right wall
    canvas.add(new fabric.Rect({
      left: width * scale,
      top: 0,
      width: wallHeight,
      height: depth * scale,
      fill: '#d4d4d4',
      stroke: '#888888',
      selectable: false,
    }));
    
    // Front wall (partial for visibility)
    canvas.add(new fabric.Rect({
      left: 0,
      top: depth * scale,
      width: width * scale,
      height: wallHeight,
      fill: '#d4d4d4',
      stroke: '#888888',
      selectable: false,
    }));
    
    // Add grid lines
    const gridSize = 1 * scale; // 1 meter grid
    for (let x = 0; x <= width * scale; x += gridSize) {
      canvas.add(new fabric.Line([x, 0, x, depth * scale], {
        stroke: '#cccccc',
        strokeWidth: 1,
        selectable: false,
        evented: false,
      }));
    }
    for (let y = 0; y <= depth * scale; y += gridSize) {
      canvas.add(new fabric.Line([0, y, width * scale, y], {
        stroke: '#cccccc',
        strokeWidth: 1,
        selectable: false,
        evented: false,
      }));
    }
    
    // Draw furniture objects
    objects.forEach((obj) => {
      const objWidth = (obj.dimensions?.width || 1) * scale;
      const objDepth = (obj.dimensions?.depth || obj.dimensions?.width || 1) * scale;
      const posX = obj.position.x * scale;
      const posZ = obj.position.z * scale;
      
      const rect = new fabric.Rect({
        left: posX,
        top: posZ,
        width: objWidth,
        height: objDepth,
        fill: obj.material?.color || '#8b7355',
        stroke: '#333333',
        strokeWidth: 1,
        angle: (obj.rotation.y * 180) / Math.PI,
        originX: 'center',
        originY: 'center',
        data: { name: obj.name },
      });
      
      const text = new fabric.Text(obj.name, {
        fontSize: 10,
        originX: 'center',
        originY: 'center',
        left: posX,
        top: posZ,
      });
      
      canvas.add(rect);
    });
    
    canvas.renderAll();
  }, [isReady, roomDimensions, objects, setSelectedObject]);
  
  return (
    <div className="w-full h-full flex items-center justify-center bg-gray-200 overflow-auto">
      <canvas
        ref={canvasRef}
        width={800}
        height={600}
        className="border border-gray-300 shadow-lg"
      />
    </div>
  );
}
