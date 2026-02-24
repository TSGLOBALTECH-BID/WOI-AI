'use client';

import { useRef, useEffect, useState } from 'react';
import { TransformControls as DreiTransformControls } from '@react-three/drei';
import { useSceneStore } from '@/stores/sceneStore';
import { ThreeObject } from '@/lib/types';

interface TransformControlsProps {
  objectId: string;
}

export function TransformControls({ objectId }: TransformControlsProps) {
  const { objects, updateObject } = useSceneStore();
  const [selectedObject, setSelectedObject] = useState<ThreeObject | null>(null);
  const transformRef = useRef<any>(null);
  
  useEffect(() => {
    const obj = objects.find((o) => o.id === objectId);
    setSelectedObject(obj || null);
  }, [objectId, objects]);
  
  const handleTransform = (type: 'position' | 'rotation' | 'scale', newValue: any) => {
    if (selectedObject) {
      updateObject(objectId, { [type]: newValue });
    }
  };
  
  if (!selectedObject) return null;
  
  return (
    <DreiTransformControls
      ref={transformRef}
      mode="translate"
      showX={true}
      showY={true}
      showZ={true}
      size={0.75}
      space="world"
      translationSnap={0.1}
      rotationSnap={Math.PI / 12}
    />
  );
}
