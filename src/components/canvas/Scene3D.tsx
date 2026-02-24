'use client';

import { Suspense, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment, ContactShadows } from '@react-three/drei';
import { useSceneStore } from '@/stores/sceneStore';
import { Room } from './Room';
import { SceneObject } from './SceneObject';
import { GridHelper } from './GridHelper';
import { TransformControls } from './TransformControls';
import { Lighting } from './Lighting';

function LoadingFallback() {
  return (
    <mesh>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#cccccc" wireframe />
    </mesh>
  );
}

export function Scene3D() {
  const { 
    objects, 
    selectedObjectId, 
    camera, 
    gridVisible, 
    gridSize,
    setSelectedObject,
  } = useSceneStore();
  
  const controlsRef = useRef<any>(null);
  
  return (
    <div className="w-full h-full bg-gray-100">
      <Canvas
        shadows
        gl={{ 
          antialias: true,
          preserveDrawingBuffer: true,
        }}
        onPointerMissed={() => setSelectedObject(null)}
      >
        <Suspense fallback={<LoadingFallback />}>
          {/* Camera */}
          <PerspectiveCamera
            makeDefault
            position={[camera.position.x, camera.position.y, camera.position.z]}
            fov={camera.fov}
            near={camera.near}
            far={camera.far}
          />
          
          {/* Camera Controls */}
          <OrbitControls
            ref={controlsRef}
            enableDamping
            dampingFactor={0.05}
            minDistance={1}
            maxDistance={50}
            maxPolarAngle={Math.PI / 2}
            target={[camera.target.x, camera.target.y, camera.target.z]}
          />
          
          {/* Lighting */}
          <Lighting />
          
          {/* Environment for reflections */}
          <Environment preset="apartment" />
          
          {/* Room (floor and walls) */}
          <Room />
          
          {/* Grid */}
          {gridVisible && <GridHelper size={gridSize} />}
          
          {/* Scene Objects */}
          {objects.map((obj) => (
            <SceneObject
              key={obj.id}
              object={obj}
              isSelected={obj.id === selectedObjectId}
              onSelect={() => setSelectedObject(obj.id)}
            />
          ))}
          
          {/* Transform Controls for selected object */}
          {selectedObjectId && (
            <TransformControls objectId={selectedObjectId} />
          )}
          
          {/* Contact shadows for grounding */}
          <ContactShadows
            position={[0, 0.01, 0]}
            opacity={0.4}
            scale={20}
            blur={2}
            far={10}
            resolution={256}
            color="#000000"
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
