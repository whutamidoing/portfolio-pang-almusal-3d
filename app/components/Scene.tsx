"use client";
import { Suspense, useEffect, useRef, useState } from "react";
import { OrbitControls } from "@react-three/drei";
import {
  EffectComposer,
  Bloom,
  N8AO,
  BrightnessContrast,
  HueSaturation,
  Vignette,
} from "@react-three/postprocessing";
import Island from "../models/Island";
import Chest from "../models/Chest";
import SkyLayer from "./SkyLayer";

type Location = "island" | "gazebo" | "chest";

export default function SceneWindow() {
  const controlsRef = useRef<any>(null);
  const [location, setLocation] = useState<Location>("chest");
  const controls = controlsRef.current;
  useEffect(() => {
    if (controlsRef.current) {
      if (location == "chest") {
        controlsRef.current.object.position.set(
          -0.10193973934924339,
          -0.11052112424941068,
          -0.04810854039558654,
        );
        controlsRef.current.target.set(
          -0.9717448357904525,
          -0.1900671030265604,
          -0.417989457896224,
        );
        controlsRef.current.update();
      } else if (location == "gazebo") {
        controlsRef.current.target.set(-0.9, -0.1, -0.725);
        controlsRef.current.update();
      } else {
        controlsRef.current.target.set(-0.75, -0.125, -0.75);
        controlsRef.current.object.position.set(0.3, 0.12, 0.3);
        controlsRef.current.update();
      }
    }
  }, [location]);
  return (
    <>
      <directionalLight
        castShadow
        position={[-10, 4, 5]}
        intensity={3}
        color="#ffeaca"
        shadow-bias={-0.00005}
        shadow-mapSize={[1024, 1024]}
      />
      <ambientLight intensity={0.4} color="#a0affe" />
      <Suspense>
        <Island />
        <Chest position={[-0.6, -0.4, 0.05]} rotation={[0, Math.PI / 2, 0]} />
        <Chest position={[-0.6, -0.4, 0.1]} rotation={[0, Math.PI / 2, 0]} />
        <Chest position={[-0.6, -0.4, 0]} rotation={[0, Math.PI / 2, 0]} />
      </Suspense>
      <OrbitControls
        ref={controlsRef}
        // enablePan={false}
        // minDistance={0.75}
        // maxDistance={2.5}
        // maxPolarAngle={Math.PI / 2.1}
        makeDefault
        onChange={(event) => {
          if (!event) return;
          const controls = event.target;

          console.log("Position:", controls.object.position.toArray());
          console.log("Target:", controls.target.toArray());
        }}
      />
      <SkyLayer />
      <fogExp2 attach="fog" args={["#f4f8ff", 0.04]} />
      <EffectComposer>
        <Bloom
          intensity={1}
          luminanceThreshold={0.5}
          luminanceSmoothing={0.1}
        />
        <BrightnessContrast brightness={0.05} contrast={0.15} />
        <Vignette eskil={false} offset={0.2} darkness={0.5} />
        <HueSaturation hue={0} saturation={0.05} />
      </EffectComposer>
    </>
  );
}
