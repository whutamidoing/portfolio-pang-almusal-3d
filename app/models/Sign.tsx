import { useEffect, useRef, useState } from "react";
import { useGLTF, useCursor, Html } from "@react-three/drei";
import * as THREE from "three";
import { useMemo } from "react";
import { clone } from "three/examples/jsm/utils/SkeletonUtils.js";

export default function Chest(props: any) {
  const { scene } = useGLTF("/assets/Sign.glb") as any;
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState<boolean>(false);
  useCursor(hovered);

  const clonedScene = useMemo(() => {
    const cloned = clone(scene);

    cloned.traverse((object) => {
      if (object instanceof THREE.Mesh) {
        object.material = Array.isArray(object.material)
          ? object.material.map((material) => material.clone())
          : object.material.clone();
      }
    });

    return cloned;
  }, [scene]);

  function setOpacity(mesh: THREE.Mesh | null, opacity: number) {
    if (!mesh) return;

    const materials = Array.isArray(mesh.material)
      ? mesh.material
      : [mesh.material];

    materials.forEach((material) => {
      material.transparent = true;

      if ("opacity" in material) {
        material.opacity = opacity;
      }

      material.needsUpdate = true;
    });
  }

  useEffect(() => {
    const outline1 = clonedScene.getObjectByName("ChestOut") as THREE.Mesh;
    const outline2 = clonedScene.getObjectByName("ChestTopOut") as THREE.Mesh;
    if (hovered) {
      setOpacity(outline1, 1);
      setOpacity(outline2, 1);
    } else {
      setOpacity(outline1, 0);
      setOpacity(outline2, 0);
    }
  }, [hovered, clonedScene]);

  return (
    <group
      ref={groupRef}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={(e) => {
        e.stopPropagation();
        setHovered(false);
      }}
      position={props.position}
      scale={props.scale}
      rotation={props.rotation}
    >
      <primitive scale={650} object={clonedScene} />
      <Html position={[0, 0, 0.15]} scale={1} transform>
        {props.children}
      </Html>
    </group>
  );
}

useGLTF.preload("/assets/Chest.glb");
