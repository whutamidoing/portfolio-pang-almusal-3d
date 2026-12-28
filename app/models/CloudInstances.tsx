import { useRef, useEffect } from "react";
import { extend } from "@react-three/fiber";
import { useGLTF, shaderMaterial } from "@react-three/drei";
import * as THREE from "three";

declare module "@react-three/fiber" {
  interface ThreeElements {
    yGradientMaterial: ThreeElements["shaderMaterial"] & {
      colorTop?: THREE.ColorRepresentation;
      colorBottom?: THREE.ColorRepresentation;
      yMin?: number;
      yMax?: number;
      fadeStart: number;
      fadeEnd: number;
    };
  }
}

export default function CloudInstances() {
  // 1. Define the custom shader
  const YGradientMaterial = shaderMaterial(
    {
      transparent: true,
      depthWrite: false,
      colorTop: new THREE.Color("#000"),
      colorBottom: new THREE.Color("#000"),
      yMin: -1.5, // Adjust based on your model's height bounds
      yMax: 0.5,
      fadeStart: 20,
      fadeEnd: 40,
    },
    // Vertex Shader: Pass the Y position to the fragment shader
    /* glsl */ `
    varying vec3 vPosition;
    varying float vDistance;

    void main() {
        vec4 worldPosition = instanceMatrix * vec4(position, 1.0);
        vec4 mvPosition = modelViewMatrix * worldPosition;

        vPosition = position;
        vDistance = -mvPosition.z;
        gl_Position = projectionMatrix * mvPosition;
    }
  `,
    // Fragment Shader: Interpolate colors based on Y position
    /* glsl */ `
    uniform vec3 colorTop;
    uniform vec3 colorBottom;
    uniform float yMin;
    uniform float yMax;
    varying vec3 vPosition;
    varying float vDistance;

    uniform float fadeStart;
    uniform float fadeEnd;

    void main() {
        // Normalize Y position between 0.0 and 1.0
        float v = clamp((vPosition.y - yMin) / (yMax - yMin), 0.0, 1.0);
        vec3 finalColor = mix(colorBottom, colorTop, v);
        float fade = 1.0 - smoothstep(
            fadeStart,
            fadeEnd,
            vDistance
        );
        gl_FragColor = vec4(finalColor, fade);
    }
  `,
  );

  // 2. Make it available as a JSX element
  extend({ YGradientMaterial });

  const { nodes } = useGLTF("/assets/Clouds.glb") as any;

  const MIN_DISTANCE = 4;

  const MIN_X = -32;
  const MAX_X = 32;

  const MIN_Z = -32;
  const MAX_Z = 32;

  const meshRefs = [
    useRef<THREE.InstancedMesh>(null),
    useRef<THREE.InstancedMesh>(null),
    useRef<THREE.InstancedMesh>(null),
    useRef<THREE.InstancedMesh>(null),
  ];

  const COUNT = 64;
  const PER_TYPE = COUNT / 4;

  useEffect(() => {
    const meshes = meshRefs
      .map((ref) => ref.current)
      .filter((mesh): mesh is THREE.InstancedMesh => mesh !== null);

    const positions: THREE.Vector3[] = [];

    const dummy = new THREE.Object3D();
    const minDistanceSq = MIN_DISTANCE * MIN_DISTANCE;

    for (let i = 0; i < COUNT; i++) {
      let position = new THREE.Vector3();
      let valid = false;

      while (!valid) {
        position = new THREE.Vector3(
          THREE.MathUtils.randFloat(MIN_X, MAX_X),
          THREE.MathUtils.randFloat(3, 6),
          THREE.MathUtils.randFloat(MIN_Z, MAX_Z),
        );

        valid = positions.every((cloud) => {
          const dx = position.x - cloud.x;
          const dz = position.z - cloud.z;

          return dx * dx + dz * dz >= minDistanceSq;
        });
      }

      positions.push(position);

      const meshIndex = Math.floor(i / PER_TYPE);
      const instanceIndex = i % PER_TYPE;

      const mesh = meshes[meshIndex];

      dummy.position.copy(position);
      dummy.scale.setScalar(0.25);
      dummy.rotation.y = THREE.MathUtils.randInt(1, 4) * Math.PI;

      dummy.updateMatrix();

      mesh.setMatrixAt(instanceIndex, dummy.matrix);
    }

    meshes.forEach((mesh) => {
      mesh.instanceMatrix.needsUpdate = true;
    });
  }, []);

  return (
    <>
      <instancedMesh
        ref={meshRefs[0]}
        args={[nodes.Cloud_1.geometry, undefined, COUNT / 4]}
      >
        <yGradientMaterial
          transparent
          depthWrite={false}
          attach="material"
          colorTop="#FFEACA"
          colorBottom="#AAAAAA"
          yMin={-1.5}
          yMax={0.5}
          fadeStart={10}
          fadeEnd={25}
        />
      </instancedMesh>
      <instancedMesh
        ref={meshRefs[1]}
        args={[nodes.Cloud_2.geometry, undefined, COUNT / 4]}
      >
        <yGradientMaterial
          transparent
          depthWrite={false}
          attach="material"
          colorTop="#FFDBA0"
          colorBottom="#AAAAAA"
          yMin={-1.5}
          yMax={0.5}
          fadeStart={10}
          fadeEnd={25}
        />
      </instancedMesh>
      <instancedMesh
        ref={meshRefs[2]}
        args={[nodes.Cloud_3.geometry, undefined, COUNT / 4]}
      >
        <yGradientMaterial
          transparent
          depthWrite={false}
          attach="material"
          colorTop="#FFD0A2"
          colorBottom="#AAAAAA"
          yMin={-1.5}
          yMax={0.5}
          fadeStart={10}
          fadeEnd={25}
        />
      </instancedMesh>
      <instancedMesh
        ref={meshRefs[3]}
        args={[nodes.Cloud_4.geometry, undefined, COUNT / 4]}
      >
        <yGradientMaterial
          transparent
          depthWrite={false}
          attach="material"
          colorTop="#E8A37F"
          colorBottom="#AAAAAA"
          yMin={-1.5}
          yMax={0.5}
          fadeStart={10}
          fadeEnd={25}
        />
      </instancedMesh>
    </>
  );
}

useGLTF.preload("/assets/Clouds.glb");
