import { Canvas } from '@react-three/fiber';
import { OrbitControls, Html } from '@react-three/drei';
import { useRef, useState, useEffect } from 'react';
import * as THREE from 'three';

interface Bar3DProps {
  position: [number, number, number];
  height: number;
  color: string;
  label: string;
  value: number;
}

function Bar3D({ position, height, color, label, value }: Bar3DProps) {
  const meshRef = useRef<THREE.Mesh>(null);

  return (
    <group position={position}>
      <mesh ref={meshRef} position={[0, height / 2, 0]}>
        <boxGeometry args={[0.8, height, 0.8]} />
        <meshStandardMaterial color={color} />
      </mesh>
      <Html position={[0, height + 0.5, 0]} center>
        <div className="bg-background border border-border rounded px-2 py-1 text-xs font-medium shadow-lg text-foreground">
          {label}: {value}
        </div>
      </Html>
      <Html position={[0, -0.8, 0]} center>
        <div className="text-xs font-medium text-foreground">
          {label}
        </div>
      </Html>
    </group>
  );
}

interface Data3DChartProps {
  data: Array<{ label: string; value: number; color: string }>;
}

export default function Data3DChart({ data }: Data3DChartProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    // Check if required modules are available
    try {
      if (typeof Canvas === 'undefined' || typeof OrbitControls === 'undefined') {
        setHasError(true);
      }
    } catch (error) {
      console.warn('3D Chart dependencies not available:', error);
      setHasError(true);
    }
  }, []);

  if (hasError) {
    return (
      <div className="w-full h-96 border border-border rounded-lg flex items-center justify-center bg-muted/50">
        <div className="text-center p-6">
          <p className="text-sm text-muted-foreground">
            3D visualization is temporarily unavailable
          </p>
        </div>
      </div>
    );
  }

  const maxValue = Math.max(...data.map(d => d.value));
  const normalizedData = data.map(d => ({
    ...d,
    height: (d.value / maxValue) * 5 // Scale to max height of 5
  }));

  try {
    return (
      <div className="w-full h-96 border border-border rounded-lg overflow-hidden">
        <Canvas camera={{ position: [10, 10, 10], fov: 50 }}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} />
          <OrbitControls enablePan={true} enableZoom={true} enableRotate={true} />

          {/* Grid */}
          <gridHelper args={[20, 20]} />

          {/* Bars */}
          {normalizedData.map((item, index) => (
            <Bar3D
              key={item.label}
              position={[index * 2 - (normalizedData.length - 1), 0, 0]}
              height={item.height}
              color={item.color}
              label={item.label}
              value={item.value}
            />
          ))}

          {/* Axes labels */}
          <Html position={[0, -2, -3]} center>
            <div className="text-sm font-medium text-foreground">Loan Types</div>
          </Html>
          <Html position={[-10, 3, 0]} center>
            <div className="text-sm font-medium text-foreground transform -rotate-90">Risk Score</div>
          </Html>
        </Canvas>
      </div>
    );
  } catch (error) {
    console.warn('Error rendering 3D chart:', error);
    return (
      <div className="w-full h-96 border border-border rounded-lg flex items-center justify-center bg-muted/50">
        <div className="text-center p-6">
          <p className="text-sm text-muted-foreground">
            3D visualization is temporarily unavailable
          </p>
        </div>
      </div>
    );
  }
}