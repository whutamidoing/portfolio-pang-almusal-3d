import React, { useMemo, useRef } from "react";
import { useGLTF } from "@react-three/drei";

export default function Blocky() {
  const { nodes, materials } = useGLTF("/assets/minecraft.glb") as any;

  const waterMaterial = useMemo(() => {
    const mat = materials.VoxelMat.clone();
    mat.transparent = true;
    mat.opacity = 0.8;
    mat.depthWrite = false;
    return mat;
  }, [materials.VoxelMat]);

  return (
    <group scale={0.04} position={[-0.9, -0.318, -0.66]}>
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.islandchunkwater_1.geometry}
        material={materials.VoxelMat}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.islandchunkwater_2.geometry}
        material={waterMaterial}
      />
      <pointLight
        intensity={0.05}
        position={[-0.5, 8, -1.15]}
        color={"#fac280"}
      />
      {/* <mesh position={[-0.5, 10, -1.15]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="blue" />
      </mesh> */}
      {/* <mesh
        castShadow
        receiveShadow
        geometry={nodes.islandchunk002.geometry}
        material={materials.VoxelMat}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.islandchunk003.geometry}
        material={materials.VoxelMat}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.islandchunk004.geometry}
        material={materials.VoxelMat}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.islandchunk005.geometry}
        material={materials.VoxelMat}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.islandchunk006.geometry}
        material={materials.VoxelMat}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.islandchunk007.geometry}
        material={materials.VoxelMat}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.islandchunk008.geometry}
        material={materials.VoxelMat}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.islandchunk009.geometry}
        material={materials.VoxelMat}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.islandchunk010.geometry}
        material={materials.VoxelMat}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.islandchunk011.geometry}
        material={materials.VoxelMat}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.islandchunk012.geometry}
        material={materials.VoxelMat}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.islandchunk013.geometry}
        material={materials.VoxelMat}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.islandchunk014.geometry}
        material={materials.VoxelMat}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.islandchunk015.geometry}
        material={materials.VoxelMat}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.islandchunk016.geometry}
        material={materials.VoxelMat}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.islandchunk017.geometry}
        material={materials.VoxelMat}
      /> */}
    </group>
  );
}

useGLTF.preload("/assets/Island.glb");
