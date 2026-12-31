"use client";
import {
  Suspense,
  useEffect,
  useRef,
  useState,
  ComponentProps,
  ReactNode,
} from "react";
import { Billboard, Html, OrbitControls } from "@react-three/drei";
import {
  EffectComposer,
  Bloom,
  N8AO,
  BrightnessContrast,
  HueSaturation,
  Vignette,
} from "@react-three/postprocessing";
import IslandScene from "../models/IslandScene";
import Chest from "../models/Chest";
import Sign from "../models/Sign";
import SkyLayer from "./SkyLayer";
import { mx_bilerp_0 } from "three/src/nodes/materialx/MaterialXNoise.js";

type Location = {
  type: "island" | "gazebo" | "chest";
  minDistance: number;
  maxDistance: number;
  pivot: readonly [number, number, number];
};

const locationSettings = {
  island: { minDistance: 1, maxDistance: 2, pivot: [-0.92, 0, -0.75] },
  gazebo: { minDistance: 0.25, maxDistance: 0.6, pivot: [-0.92, 0, -0.75] },
  chest: { minDistance: 0.5, maxDistance: 1.5, pivot: [-0.6, -0.4, 0.1] },
} as const;

export default function Scene() {
  const controlsRef = useRef<any>(null);
  const [location, setLocation] = useState<Location>({
    type: "chest",
    ...locationSettings.chest,
  });

  useEffect(() => {
    const controls = controlsRef.current;
    if (controlsRef.current) {
      if (location.type == "chest") {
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
      } else if (location.type == "gazebo") {
        controlsRef.current.object.position.set(
          -0.9148342734841739,
          -0.05231842563395088,
          -0.3007940877220259,
        );
        controlsRef.current.target.set(
          -0.9196140057721277,
          -0.047341574417187636,
          -0.7244249840799603,
        );
        controlsRef.current.update();
      } else {
        controlsRef.current.object.position.set(
          0.12185713773316975,
          0.021729327528579145,
          0.2659831014670806,
        );
        controlsRef.current.target.set(
          -0.8122665455098175,
          -0.19903853670772473,
          -0.6817510418453246,
        );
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
      {location.type == "chest" ? (
        <Marker
          scale={0.12}
          position={[-0.4, -0.08, -0.12]}
          rotation={[0, Math.PI / 2, 0]}
        >
          <div className="flex items-center justify-center select-none cursor-pointer">
            <div className="sign-text text-2xl text-center text-black">
              Projects
            </div>
          </div>
        </Marker>
      ) : null}
      <Suspense>
        <IslandScene />
        <Chest
          location={location}
          position={[-0.6, -0.4, 0.05]}
          rotation={[0, Math.PI / 2, 0]}
        />
        <Chest
          location={location}
          position={[-0.6, -0.4, 0.1]}
          rotation={[0, Math.PI / 2, 0]}
        />
        <Chest
          location={location}
          position={[-0.6, -0.4, 0]}
          rotation={[0, Math.PI / 2, 0]}
        />
      </Suspense>
      <OrbitControls
        ref={controlsRef}
        // enablePan={false}
        // enableRotate={location.type == "island"}
        // minDistance={location.minDistance}
        // maxDistance={location.maxDistance}
        // maxPolarAngle={location.type == "island" ? Math.PI / 2.1 : Math.PI}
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

function Marker({
  children,
  ...props
}: ComponentProps<any> & { children?: ReactNode }) {
  return (
    <group {...props}>
      <Suspense>
        <Sign
          scale={props.scale}
          position={props.position}
          children={children}
        />
      </Suspense>
    </group>
  );
}
