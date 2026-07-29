import { Suspense, useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, MeshWobbleMaterial } from '@react-three/drei';
import * as THREE from 'three';
import useMousePosition from '../../hooks/useMousePosition';

function FloatingShape({ position, color, geometry, speed = 1, distort = 0.3, scale = 1 }) {
  const meshRef = useRef();

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * speed * 0.3) * 0.2;
      meshRef.current.rotation.y += 0.003 * speed;
    }
  });

  const Geometry = () => {
    switch (geometry) {
      case 'icosahedron':
        return <icosahedronGeometry args={[1, 1]} />;
      case 'torus':
        return <torusGeometry args={[1, 0.4, 16, 32]} />;
      case 'octahedron':
        return <octahedronGeometry args={[1, 0]} />;
      case 'dodecahedron':
        return <dodecahedronGeometry args={[1, 0]} />;
      default:
        return <sphereGeometry args={[1, 32, 32]} />;
    }
  };

  return (
    <Float speed={speed * 1.5} rotationIntensity={0.6} floatIntensity={1.2}>
      <mesh ref={meshRef} position={position} scale={scale}>
        <Geometry />
        <MeshDistortMaterial
          color={color}
          transparent
          opacity={0.6}
          roughness={0.2}
          metalness={0.8}
          distort={distort}
          speed={2}
          envMapIntensity={1}
        />
      </mesh>
    </Float>
  );
}

function ParticleField() {
  const pointsRef = useRef();
  const count = 200;

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i += 3) {
      pos[i] = (Math.random() - 0.5) * 15;
      pos[i + 1] = (Math.random() - 0.5) * 15;
      pos[i + 2] = (Math.random() - 0.5) * 10;
    }
    return pos;
  }, []);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.02;
      pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.01) * 0.1;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#7FA8C9"
        size={0.03}
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

function Scene() {
  const groupRef = useRef();
  const mouse = useMousePosition();

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        mouse.normalizedX * 0.15,
        0.05
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -mouse.normalizedY * 0.1,
        0.05
      );
    }
  });

  return (
    <group ref={groupRef}>
      <FloatingShape
        position={[2, 1, 0]}
        color="#7FA8C9"
        geometry="icosahedron"
        speed={0.8}
        distort={0.35}
        scale={1.2}
      />
      <FloatingShape
        position={[-1.5, -1, 1]}
        color="#4E7A5C"
        geometry="octahedron"
        speed={1.2}
        distort={0.25}
        scale={0.9}
      />
      <FloatingShape
        position={[0.5, -2, -1]}
        color="#C9A24B"
        geometry="torus"
        speed={0.6}
        distort={0.2}
        scale={0.7}
      />
      <FloatingShape
        position={[-2.5, 2, -2]}
        color="#9FC1DE"
        geometry="dodecahedron"
        speed={1}
        distort={0.3}
        scale={0.6}
      />
      <ParticleField />
    </group>
  );
}

export default function HeroScene() {
  return (
    <div className="absolute inset-0 z-0">
      <Suspense fallback={null}>
        <Canvas
          camera={{ position: [0, 0, 6], fov: 50 }}
          dpr={[1, 1.5]}
          gl={{ antialias: true, alpha: true }}
          style={{ pointerEvents: 'none' }}
        >
          <ambientLight intensity={0.4} />
          <directionalLight position={[5, 5, 5]} intensity={0.6} color="#EDEFF2" />
          <pointLight position={[-5, -3, 3]} intensity={0.4} color="#7FA8C9" />
          <pointLight position={[3, -2, -3]} intensity={0.3} color="#C9A24B" />
          <Scene />
        </Canvas>
      </Suspense>
    </div>
  );
}
