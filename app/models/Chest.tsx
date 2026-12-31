import { useEffect, useRef, useState } from "react";
import { useGLTF, useAnimations, useCursor, Outlines } from "@react-three/drei";
import * as THREE from "three";
import { useMemo } from "react";
import { clone } from "three/examples/jsm/utils/SkeletonUtils.js";

export default function Chest(props: any) {
  const { scene, animations } = useGLTF("/assets/ChestNew.glb") as any;
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState<boolean>(false);
  useCursor(hovered);

  const { actions } = useAnimations(animations, groupRef);
  const chest = actions["Chest"];
  const chest001 = actions["Chest.001"];
  const chest002 = actions["Chest.003"];
  const chest003 = actions["Chest.005"];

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

  function playOpen() {
    if (chest) {
      chest.reset();
      chest.setLoop(THREE.LoopOnce, 1);
      chest.clampWhenFinished = true;
      chest.play();
    }

    if (chest001) {
      chest001.reset();
      chest001.setLoop(THREE.LoopOnce, 1);
      chest001.clampWhenFinished = true;
      chest001.play();
    }

    if (chest002) {
      chest002.reset();
      chest002.setLoop(THREE.LoopOnce, 1);
      chest002.clampWhenFinished = true;
      chest002.play();
    }

    if (chest003) {
      chest003.reset();
      chest003.setLoop(THREE.LoopOnce, 1);
      chest003.clampWhenFinished = true;
      chest003.play();
    }
  }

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
    if (hovered && props.location.type == "chest") {
      playOpen();

      setOpacity(outline1, 1);
      setOpacity(outline2, 1);
    } else {
      chest?.stop();
      chest001?.stop();
      chest002?.stop();
      chest003?.stop();

      setOpacity(outline1, 0);
      setOpacity(outline2, 0);
    }
  }, [hovered, actions, clonedScene]);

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
    >
      <primitive
        object={clonedScene}
        position={props.position}
        rotation={props.rotation}
      />
    </group>
  );
}

useGLTF.preload("/assets/Chest.glb");
