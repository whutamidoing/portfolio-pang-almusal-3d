import React, { useEffect, useMemo, useRef } from "react";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";

export default function Blocky() {
  const { scene } = useGLTF("/assets/minecraftv0_02.glb") as any;
  useEffect(() => {
    scene.traverse((object: any) => {
      if (object instanceof THREE.Mesh) {
        object.castShadow = true;
        object.receiveShadow = true;
      }
    });
  }, [scene]);

  return (
    <group scale={0.95} position={[-0.9, -0.325, -0.66]}>
      <primitive object={scene} />
      <group scale={0.1} position={[-0.025, 0.4, -0.05]}>
        <pointLight intensity={0.08} color={"#fac280"} />
        {/* <mesh>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="blue" />
        </mesh> */}
      </group>
    </group>
  );
}

useGLTF.preload("/assets/minecraftv0_02.glb");
