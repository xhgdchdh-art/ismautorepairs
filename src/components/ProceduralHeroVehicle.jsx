import { Center, RoundedBox } from "@react-three/drei";
import { useMemo } from "react";

const PRESENTATION_YAW = 0.42;

function Wheel({ position, segments = 20 }) {
  return (
    <group position={position}>
      <mesh rotation={[Math.PI / 2, 0, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.33, 0.33, 0.24, segments]} />
        <meshStandardMaterial
          color="#0a0a0c"
          metalness={0.92}
          roughness={0.38}
        />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.2, 0.2, 0.27, segments]} />
        <meshStandardMaterial
          color="#141418"
          metalness={0.88}
          roughness={0.22}
        />
      </mesh>
    </group>
  );
}

/**
 * Fallback SUV when `public/models/hero-suv.glb` is missing or invalid.
 * Same OrbitControls as the GLB path — drag to orbit, no auto spin.
 */
export default function ProceduralHeroVehicle({ lowPower }) {
  const segs = lowPower ? 12 : 20;

  const paint = useMemo(
    () => ({
      color: "#040406",
      metalness: 0.95,
      roughness: 0.15,
    }),
    [],
  );

  const glass = useMemo(
    () => ({
      color: "#05070a",
      metalness: 0.35,
      roughness: 0.08,
      transparent: true,
      opacity: 0.88,
    }),
    [],
  );

  return (
    <group rotation={[0, PRESENTATION_YAW, 0]}>
      <Center bottom precise>
        <group position={[0, 0.48, 0]}>
          <RoundedBox
            args={[2.32, 0.52, 4.95]}
            radius={0.11}
            smoothness={lowPower ? 3 : 4}
            castShadow
            receiveShadow
          >
            <meshStandardMaterial {...paint} />
          </RoundedBox>

          <RoundedBox
            args={[1.92, 0.17, 1.55]}
            radius={0.055}
            smoothness={3}
            position={[0, 0.32, 1.42]}
            castShadow
          >
            <meshStandardMaterial {...paint} />
          </RoundedBox>

          <RoundedBox
            args={[2.08, 0.7, 2.65]}
            radius={0.095}
            smoothness={lowPower ? 3 : 4}
            position={[0, 0.78, -0.38]}
            castShadow
          >
            <meshStandardMaterial
              color="#040406"
              metalness={0.91}
              roughness={0.19}
            />
          </RoundedBox>

          <RoundedBox
            args={[1.96, 0.06, 2.52]}
            radius={0.02}
            smoothness={2}
            position={[0, 1.08, -0.38]}
            castShadow
          >
            <meshStandardMaterial
              color="#020304"
              metalness={0.5}
              roughness={0.15}
            />
          </RoundedBox>

          <RoundedBox
            args={[1.86, 0.12, 2.42]}
            radius={0.05}
            smoothness={3}
            position={[0, 1.2, -0.38]}
            castShadow
          >
            <meshStandardMaterial {...paint} />
          </RoundedBox>

          <mesh position={[0, 0.84, 0.95]} rotation={[-0.36, 0, 0]} castShadow>
            <planeGeometry args={[1.78, 0.8]} />
            <meshStandardMaterial {...glass} />
          </mesh>

          <mesh position={[0, 0.9, -1.72]} rotation={[0.2, 0, Math.PI]} castShadow>
            <planeGeometry args={[1.72, 0.66]} />
            <meshStandardMaterial {...glass} />
          </mesh>

          <RoundedBox
            args={[2.02, 0.33, 0.24]}
            radius={0.032}
            smoothness={2}
            position={[0, 0.27, 2.52]}
            castShadow
          >
            <meshStandardMaterial
              color="#010102"
              metalness={0.84}
              roughness={0.3}
            />
          </RoundedBox>

          <mesh position={[0, 0.27, 2.62]}>
            <planeGeometry args={[1.62, 0.11]} />
            <meshStandardMaterial
              color="#000000"
              metalness={0.78}
              roughness={0.48}
            />
          </mesh>

          <Wheel position={[-1.02, -0.18, 1.44]} segments={segs} />
          <Wheel position={[1.02, -0.18, 1.44]} segments={segs} />
          <Wheel position={[-1.02, -0.18, -1.48]} segments={segs} />
          <Wheel position={[1.02, -0.18, -1.48]} segments={segs} />
        </group>
      </Center>
    </group>
  );
}
