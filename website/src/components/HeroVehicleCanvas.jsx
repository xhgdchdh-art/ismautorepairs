import { Canvas, useThree } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  MeshReflectorMaterial,
  OrbitControls,
} from "@react-three/drei";
import React, { Suspense, useMemo, useLayoutEffect } from "react";
import * as THREE from "three";
import { HERO_GLB_URL } from "../heroModelConfig";
import { useValidatedHeroGlb } from "../hooks/useValidatedHeroGlb";
import HeroGltfFromScene from "./HeroGltfFromScene";
import ProceduralHeroVehicle from "./ProceduralHeroVehicle";

class HeroGltfErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(err) {
    console.warn(
      "[ISM Auto Repairs Hero GLB] useGLTF / scene graph error — showing procedural fallback.",
      err,
    );
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

/**
 * Interactive hero vehicle — file must be at:
 *   public/models/hero-suv.glb  →  served as  /models/hero-suv.glb
 *
 * Drag on the canvas to orbit 360° (OrbitControls). Zoom disabled.
 * If the file is missing or HTML is returned, a procedural SUV is shown instead.
 */

function HeroOrbitControls({ reducedMotion }) {
  const { camera } = useThree();
  useLayoutEffect(() => {
    camera.lookAt(0, 0.52, 0);
  }, [camera]);

  return (
    <OrbitControls
      makeDefault
      enableZoom={false}
      enablePan={false}
      enableRotate={!reducedMotion}
      enableDamping
      dampingFactor={0.065}
      rotateSpeed={0.62}
      minPolarAngle={Math.PI * 0.2}
      maxPolarAngle={Math.PI * 0.49}
      minAzimuthAngle={-Infinity}
      maxAzimuthAngle={Infinity}
      target={[0, 0.52, 0]}
      autoRotate={false}
    />
  );
}

function GlSettings({ glbReady }) {
  const { gl } = useThree();
  useLayoutEffect(() => {
    gl.outputColorSpace = THREE.SRGBColorSpace;
    gl.toneMappingExposure = glbReady ? 1.18 : 1.1;
  }, [gl, glbReady]);
  return null;
}

function RendererPolish() {
  const { gl } = useThree();
  useLayoutEffect(() => {
    gl.shadowMap.enabled = true;
    gl.shadowMap.type = THREE.PCFSoftShadowMap;
  }, [gl]);
  return null;
}

function StudioLights({ usesGltf, lowPower }) {
  const shadowSize = usesGltf && !lowPower ? 2048 : 1024;
  return (
    <>
      <ambientLight intensity={usesGltf ? 0.042 : 0.072} />
      <hemisphereLight
        intensity={usesGltf ? 0.09 : 0.13}
        groundColor="#030306"
        color="#243044"
      />
      <directionalLight
        castShadow
        position={[7.2, 12.8, 7.1]}
        intensity={usesGltf ? 1.78 : 1.35}
        color="#fff9f4"
        shadow-mapSize={[shadowSize, shadowSize]}
        shadow-camera-far={48}
        shadow-camera-near={0.35}
        shadow-camera-left={-11}
        shadow-camera-right={11}
        shadow-camera-top={11}
        shadow-camera-bottom={-11}
        shadowBias={-0.00022}
        shadow-normalBias={0.045}
      />
      <directionalLight
        position={[-5.5, 5.2, -4.2]}
        intensity={usesGltf ? 0.28 : 0.2}
        color="#c5ddff"
      />
      <spotLight
        position={[0.35, 8.6, 3.2]}
        angle={0.34}
        penumbra={1}
        intensity={usesGltf ? 0.68 : 0.52}
        color="#ffffff"
      />
      <spotLight
        position={[4.5, 3.8, 5]}
        angle={0.55}
        penumbra={0.95}
        intensity={usesGltf ? 0.38 : 0.26}
        color="#cffafe"
      />
      <pointLight
        position={[-8.2, 2.15, -0.4]}
        intensity={usesGltf ? 3.4 : 2.75}
        color="#22d3ee"
        distance={24}
        decay={2}
      />
      <pointLight
        position={[8, 1.55, 3.4]}
        intensity={usesGltf ? 2.7 : 2.05}
        color="#06b6d4"
        distance={20}
        decay={2}
      />
      <pointLight
        position={[0, 1.1, 7.8]}
        intensity={usesGltf ? 0.55 : 0.5}
        color="#ecfeff"
        distance={14}
        decay={2}
      />
    </>
  );
}

function ReflectiveFloor({ lowPower, usesGltf }) {
  const res = lowPower ? 256 : usesGltf ? 768 : 512;
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
      <planeGeometry args={[56, 56]} />
      <MeshReflectorMaterial
        blur={[
          lowPower ? 220 : usesGltf ? 380 : 300,
          lowPower ? 90 : usesGltf ? 155 : 120,
        ]}
        resolution={res}
        mixBlur={usesGltf ? 0.92 : 0.88}
        mixStrength={usesGltf ? 0.56 : 0.42}
        roughness={usesGltf ? 0.82 : 0.9}
        depthScale={usesGltf ? 0.62 : 0.55}
        minDepthThreshold={0.28}
        maxDepthThreshold={1.25}
        color={usesGltf ? "#020208" : "#010104"}
        metalness={usesGltf ? 0.88 : 0.76}
        mirror={usesGltf ? 0.58 : 0.48}
      />
    </mesh>
  );
}

function HeroVehicleContent({
  glbReady,
  blobUrl,
  reducedMotion,
  lowPower,
}) {
  const usesGltf = glbReady === true;

  const procedural = (
    <ProceduralHeroVehicle lowPower={lowPower} />
  );

  return (
    <>
      <RendererPolish />
      <GlSettings glbReady={glbReady} />
      <HeroOrbitControls reducedMotion={reducedMotion} />
      <StudioLights usesGltf={usesGltf} lowPower={lowPower} />
      {!lowPower ? (
        <Suspense fallback={null}>
          <Environment
            preset="studio"
            environmentIntensity={usesGltf ? 0.52 : 0.4}
          />
        </Suspense>
      ) : null}
      {usesGltf && blobUrl ? (
        <Suspense fallback={procedural}>
          <HeroGltfErrorBoundary key={blobUrl} fallback={procedural}>
            <HeroGltfFromScene blobUrl={blobUrl} />
          </HeroGltfErrorBoundary>
        </Suspense>
      ) : (
        procedural
      )}
      <ReflectiveFloor lowPower={lowPower} usesGltf={usesGltf} />
      <ContactShadows
        position={[0, 0.006, 0]}
        opacity={usesGltf ? 0.42 : 0.52}
        scale={usesGltf ? 17 : 13}
        blur={lowPower ? 2 : usesGltf ? 3.4 : 2.4}
        far={usesGltf ? 6.5 : 5.2}
        color="#000000"
      />
    </>
  );
}

export default function HeroVehicleCanvas({
  reducedMotion,
  lowPower = false,
}) {
  const { blobUrl, glbReady } = useValidatedHeroGlb(HERO_GLB_URL);

  const dpr = useMemo(() => {
    if (typeof window === "undefined") return [1, 1.5];
    const cap = lowPower ? 1.28 : glbReady ? 2 : 1.85;
    return [1, Math.min(window.devicePixelRatio, cap)];
  }, [lowPower, glbReady]);

  return (
    <Canvas
      shadows
      dpr={dpr}
      gl={{
        antialias: !lowPower,
        alpha: true,
        powerPreference: "high-performance",
        stencil: false,
      }}
      camera={{
        fov: 29,
        position: [5.35, 1.58, 5.42],
        near: 0.06,
        far: 90,
      }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.1;
      }}
      className="h-full w-full touch-none"
    >
      <HeroVehicleContent
        glbReady={glbReady}
        blobUrl={blobUrl}
        reducedMotion={reducedMotion}
        lowPower={lowPower}
      />
    </Canvas>
  );
}
