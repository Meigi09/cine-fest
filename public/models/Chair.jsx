import React, { useRef } from "react";
import { useGLTF } from "@react-three/drei";
import { Group } from "three";

export function Chair({ seatNumber, ...props }) {
  const { nodes, materials } = useGLTF("/models/chair.glb");
  const groupRef = useRef();

  const handleClick = (e) => {
    e.stopPropagation(); // Prevent event from bubbling up
    alert(`This is seat number ${seatNumber}`);
  };

  return (
    <group ref={groupRef} {...props} dispose={null} onClick={handleClick}>
      <group scale={0.01}>
        <mesh
          geometry={nodes.Cube_Material001_0.geometry}
          material={materials["Material.001"]}
          position={[63.47, 3.654, 161.542]}
          rotation={[-1.643, -0.157, -0.433]}
          scale={100}
        />
        <mesh
          geometry={nodes.Plane_Material001_0.geometry}
          material={materials["Material.001"]}
          position={[-13.198, 217.175, 22.913]}
          rotation={[-Math.PI / 2, 0, -0.427]}
          scale={100}
        />
        <mesh
          geometry={nodes.Plane001_Material001_0.geometry}
          material={materials["Material.001"]}
          position={[36.389, 344.879, -85.995]}
          rotation={[-0.294, -0.411, -0.12]}
          scale={100}
        />
        <mesh
          geometry={nodes.Cube001_Material001_0.geometry}
          material={materials["Material.001"]}
          position={[-46.874, 160.186, 98.108]}
          rotation={[-1.651, 0.037, -0.426]}
          scale={100}
        />
        <mesh
          geometry={nodes.Cube002_Material001_0.geometry}
          material={materials["Material.001"]}
          position={[30.858, 156.315, -72.616]}
          rotation={[-1.57, -0.001, -0.427]}
          scale={100}
        />
        <mesh
          geometry={nodes.Circle_Material002_0.geometry}
          material={materials["Material.002"]}
          position={[-78.219, 233.567, -53.375]}
          rotation={[-1.529, 0.229, -0.433]}
          scale={100}
        />
        <mesh
          geometry={nodes.Circle001_Material002_0.geometry}
          material={materials["Material.002"]}
          position={[-78.219, 233.567, -53.375]}
          rotation={[-1.529, 0.229, -0.433]}
          scale={100}
        />
        <mesh
          geometry={nodes.Circle002_Material002_0.geometry}
          material={materials["Material.002"]}
          position={[-127.83, 239.364, 57.523]}
          rotation={[-1.516, 0.223, -0.433]}
          scale={100}
        />
        <mesh
          geometry={nodes.Circle003_Material002_0.geometry}
          material={materials["Material.002"]}
          position={[-36.909, 359.645, -102.491]}
          rotation={[-0.274, -0.096, -0.312]}
          scale={100}
        />
        <mesh
          geometry={nodes.Circle004_Material002_0.geometry}
          material={materials["Material.002"]}
          position={[-52.043, 296.575, -86.291]}
          rotation={[-0.207, -0.09, -0.194]}
          scale={100}
        />
      </group>
    </group>
  );
}

useGLTF.preload("/chair.glb");




