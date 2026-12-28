import {
  Environment,
  useTexture,
  Cloud,
  useCubeTexture,
} from "@react-three/drei";
import * as THREE from "three";
import CloudInstances from "../models/CloudInstances";
import { Suspense } from "react";

export default function SkyLayer() {
  const envMap = useCubeTexture(
    [
      "px.png", // +X (Right)
      "nx.png", // -X (Left)
      "py.png", // +Y (Top)
      "ny.png", // -Y (Bottom)
      "pz.png", // +Z (Front)
      "nz.png", // -Z (Back)]
    ],
    { path: "/assets/skybox/" },
  );
  return (
    <>
      {/* <Environment map={sky} background environmentIntensity={0.5} /> */}
      <Environment
        background
        backgroundBlurriness={0} // optional blur factor between 0 and 1 (default: 0, only works with three 0.146 and up)
        backgroundIntensity={1} // optional intensity factor (default: 1, only works with three 0.163 and up)
        backgroundRotation={[0, Math.PI / 2, 0]} // optional rotation (default: 0, only works with three 0.163 and up)
        environmentIntensity={0.4} // optional intensity factor (default: 1, only works with three 0.163 and up)
        environmentRotation={[0, Math.PI / 2, 0]} // optional rotation (default: 0, only works with three 0.163 and up)
        map={envMap}
      />
      <Suspense>
        <group position={[0, 0, 0]} scale={0.4}>
          <CloudInstances />
        </group>
      </Suspense>
      <mesh position={[-16, 1, 4]}>
        <sphereGeometry args={[0.8, 12, 12]} />
        <meshBasicMaterial
          color={new THREE.Color().setRGB(10, 6, 4)}
          toneMapped={false}
        />
      </mesh>
      <Cloud
        opacity={0.8}
        speed={0.2}
        bounds={[12, 0, 12]}
        segments={24}
        position={[-5, -4, 0]}
        color={new THREE.Color().setRGB(4, 5, 2)}
      />
    </>
  );
}
