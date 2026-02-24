'use client';

import { GridHelper as ThreeGridHelper } from 'three';
import { useThree } from '@react-three/fiber';
import { useEffect, useRef } from 'react';

interface GridHelperProps {
  size?: number;
  divisions?: number;
}

export function GridHelper({ 
  size = 10, 
  divisions = 10 
}: GridHelperProps) {
  const gridRef = useRef<ThreeGridHelper>(null);
  
  return (
    <gridHelper
      ref={gridRef}
      args={[size, divisions, '#888888', '#cccccc']}
      position={[0, 0.01, 0]}
    />
  );
}

// Measurement line component for showing dimensions
export function MeasurementLine({
  start,
  end,
  color = '#ff0000',
}: {
  start: [number, number, number];
  end: [number, number, number];
  color?: string;
}) {
  const { scene } = useThree();
  
  useEffect(() => {
    // This would create a line in a real implementation
    // For now, we'll use a simple approach
    return () => {
      // Cleanup
    };
  }, [start, end, color]);
  
  return null;
}
