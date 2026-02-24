'use client';

import { useRef, useMemo } from 'react';
import { Mesh, Group } from 'three';
import { useFrame } from '@react-three/fiber';
import { ThreeObject } from '@/lib/types';

interface SceneObjectProps {
  object: ThreeObject;
  isSelected: boolean;
  onSelect: () => void;
}

// Basic furniture mesh components
function FurnitureMesh({ 
  meshType, 
  dimensions, 
  material 
}: { 
  meshType: string; 
  dimensions: { width: number; height: number; depth: number };
  material: { color: string; roughness?: number; metalness?: number };
}) {
  const meshRef = useRef<Mesh>(null);
  
  // Animate subtle hover effect for selected items
  useFrame((state) => {
    if (meshRef.current) {
      // Could add animation needed
    }
  });
  
  const { width, height, depth } = dimensions;
  
  // Create geometry based on meshType
  const geometry = useMemo(() => {
    switch (meshType) {
      case 'cylinder':
        return <cylinderGeometry args={[width / 2, width / 2, height, 32]} />;
      case 'sphere':
        return <sphereGeometry args={[width / 2, 32, 32]} />;
      case 'box':
      default:
        return <boxGeometry args={[width, height, depth]} />;
    }
  }, [meshType, width, height, depth]);
  
  return (
    <mesh 
      ref={meshRef}
      castShadow 
      receiveShadow
      position={[0, height / 2, 0]}
    >
      {geometry}
      <meshStandardMaterial 
        color={material.color} 
        roughness={material.roughness ?? 0.5}
        metalness={material.metalness ?? 0}
      />
    </mesh>
  );
}

export function SceneObject({ object, isSelected, onSelect }: SceneObjectProps) {
  const groupRef = useRef<Group>(null);
  
  const { 
    position, 
    scale, 
    rotation, 
    meshType, 
    dimensions,
    material: objectMaterial 
  } = object;
  
  // Create material from object properties
  const material = useMemo(() => ({
    color: objectMaterial?.color || '#8b7355',
    roughness: objectMaterial?.roughness ?? 0.6,
    metalness: objectMaterial?.metalness ?? 0.1,
  }), [objectMaterial]);
  
  // Determine dimensions with defaults
  const dim = {
    width: dimensions?.width || 1,
    height: dimensions?.height || 1,
    depth: dimensions?.depth || dimensions?.width || 1,
  };
  
  return (
    <group
      ref={groupRef}
      position={[position.x, position.y, position.z]}
      rotation={[rotation.x, rotation.y, rotation.z]}
      scale={[scale.x, scale.y, scale.z]}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
    >
      <FurnitureMesh 
        meshType={meshType} 
        dimensions={dim} 
        material={material}
      />
      
      {/* Selection highlight */}
      {isSelected && (
        <mesh position={[0, dim.height / 2, 0]}>
          <boxGeometry args={[dim.width + 0.05, dim.height + 0.05, dim.depth + 0.05]} />
          <meshBasicMaterial 
            color="#3b82f6" 
            transparent 
            opacity={0.2} 
            wireframe 
          />
        </mesh>
      )}
    </group>
  );
}
