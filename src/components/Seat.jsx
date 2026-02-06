import React from 'react'
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
import { Chair } from '../../public/models/Chair';


function Model() {
  const { scene } = useGLTF("/models/chair.glb");
  return <primitive object={scene} scale={1.5} />;
}

function MultipleChairs({ count = 10 }) {
  // Configuration for chair arrangement
  const gridConfig = {
    rows: Math.ceil(Math.sqrt(count)),
    spacing: 5,
    startX: -10,
    startZ: -10,
  };

  const chairs = [];

  // Create grid of chairs
  for (let i = 0; i < count; i++) {
    const row = Math.floor(i / gridConfig.rows);
    const col = i % gridConfig.rows;
    const x = gridConfig.startX + col * gridConfig.spacing;
    const z = gridConfig.startZ + row * gridConfig.spacing;

    chairs.push(
      <Chair
        key={i}
        position={[x, 0, z]}
        rotation={[0, 0, 0]} // Face forward (no rotation)
        scale={1}
        seatNumber={i + 1}
      />,
    );
  }

  return <>{chairs}</>;
}

function CircularChairs({ count = 12, radius = 15 }) {
  const chairs = [];

  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2;
    const x = Math.sin(angle) * radius;
    const z = Math.cos(angle) * radius;

    // Calculate rotation to make chairs face outward (away from center)
    const rotationY = -angle;

    chairs.push(
      <Chair
        key={i}
        position={[x, 0, z]}
        rotation={[0, rotationY, 0]} // Rotate to face outward
        scale={1}
        seatNumber={i + 1}
      />,
    );
  }

  return <>{chairs}</>;
}

function TheaterSeating({ rows = 5, chairsPerRow = 10 }) {
  const chairs = [];
  let seatCounter = 1;

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < chairsPerRow; col++) {
      const x = (col - chairsPerRow / 2) * 3;
      const z = row * -3.5;
      const y = 0; // You can add slight elevation for each row: row * 0.2

      chairs.push(
        <Chair
          key={`${row}-${col}`}
          position={[x, y, z]}
          rotation={[0, 0, 0]} // All chairs face forward
          scale={1}
          seatNumber={seatCounter++}
        />,
      );
    }
  }

  return <>{chairs}</>;
}

export default function Seat() {
  return (
    <div>
      <Canvas camera={{ position: [0, 20, 30], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} />
        {/* <MultipleChairs count={25} /> */}
        <TheaterSeating rows={4} chairsPerRow={8} />
         {/* <CircularChairs count={10} radius={6}/> */}
        <OrbitControls />
      </Canvas>
    </div>
  );
}


// Example usage in your scene:
/*
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { MultipleChairs } from './Chair'

function Scene() {
  return (
    <Canvas camera={{ position: [0, 20, 30], fov: 50 }}>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} />
      <MultipleChairs count={25} />
      <OrbitControls />
    </Canvas>
  )
}
*/