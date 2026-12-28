"use client";
import * as THREE from "three";
import { Canvas } from "@react-three/fiber";
import Scene from "./Scene";
import { color } from "three/tsl";

export default function SceneWindow() {
  return (
    <div className="w-screen h-screen">
      <Canvas
        shadows
        gl={{
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.1,
        }}
        camera={{
          // position: [0.3, 0.12, 0.3],
          fov: 50,
          near: 0.1,
          far: 1000,
        }}
      >
        <Scene />
      </Canvas>
    </div>
  );
}
