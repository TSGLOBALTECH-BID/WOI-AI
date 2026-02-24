'use client';

import { useMemo } from 'react';
import { useSceneStore } from '@/stores/sceneStore';
import { DEFAULT_MATERIALS } from '@/lib/constants';

export function Room() {
  const { roomDimensions } = useSceneStore();
  
  const { width, height, depth } = roomDimensions;
  
  // Floor dimensions
  const floorWidth = width;
  const floorDepth = depth || width;
  
  // Wall materials
  const wallMaterial = useMemo(() => ({
    color: DEFAULT_MATERIALS.wall.color,
    roughness: DEFAULT_MATERIALS.wall.roughness,
    metalness: DEFAULT_MATERIALS.wall.metalness,
  }), []);
  
  const floorMaterial = useMemo(() => ({
    color: DEFAULT_MATERIALS.floor.color,
    roughness: DEFAULT_MATERIALS.floor.roughness,
    metalness: DEFAULT_MATERIALS.floor.metalness,
  }), []);
  
  const ceilingMaterial = useMemo(() => ({
    color: DEFAULT_MATERIALS.ceiling.color,
    roughness: DEFAULT_MATERIALS.ceiling.roughness,
    metalness: DEFAULT_MATERIALS.ceiling.metalness,
  }), []);
  
  return (
    <group>
      {/* Floor */}
      <mesh 
        rotation={[-Math.PI / 2, 0, 0]} 
        position={[0, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[floorWidth, floorDepth]} />
        <meshStandardMaterial {...floorMaterial} />
      </mesh>
      
      {/* Ceiling */}
      <mesh 
        rotation={[Math.PI / 2, 0, 0]} 
        position={[0, height, 0]}
      >
        <planeGeometry args={[floorWidth, floorDepth]} />
        <meshStandardMaterial {...ceilingMaterial} />
      </mesh>
      
      {/* Back Wall */}
      <mesh 
        position={[0, height / 2, -floorDepth / 2]}
        receiveShadow
      >
        <planeGeometry args={[floorWidth, height]} />
        <meshStandardMaterial {...wallMaterial} side={0} />
      </mesh>
      
      {/* Left Wall */}
      <mesh 
        position={[-floorWidth / 2, height / 2, 0]}
        rotation={[0, Math.PI / 2, 0]}
        receiveShadow
      >
        <planeGeometry args={[floorDepth, height]} />
        <meshStandardMaterial {...wallMaterial} side={0} />
      </mesh>
      
      {/* Right Wall (optional, can be toggled) */}
      <mesh 
        position={[floorWidth / 2, height / 2, 0]}
        rotation={[0, -Math.PI / 2, 0]}
        receiveShadow
      >
        <planeGeometry args={[floorDepth, height]} />
        <meshStandardMaterial {...wallMaterial} side={0} />
      </mesh>
    </group>
  );
}
