'use client';

import { useSceneStore } from '@/stores/sceneStore';

export function Lighting() {
  const { lighting } = useSceneStore();
  
  const { ambient, directional } = lighting;
  
  return (
    <>
      {/* Ambient Light - overall illumination */}
      <ambientLight
        intensity={ambient.intensity}
        color={ambient.color}
      />
      
      {/* Directional Light - main light source (sun-like) */}
      <directionalLight
        position={[
          directional.position.x,
          directional.position.y,
          directional.position.z
        ]}
        intensity={directional.intensity}
        color={directional.color}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={50}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
      />
      
      {/* Hemisphere Light for more natural lighting */}
      <hemisphereLight
        args={['#ffffff', '#f0f0f0', 0.4]}
      />
    </>
  );
}
