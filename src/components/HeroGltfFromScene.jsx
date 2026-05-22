import { Center, useGLTF } from "@react-three/drei";
import { useMemo } from "react";
import * as THREE from "three";

const TARGET_SIZE = 4.65;

/** Static 3/4 presentation yaw — rotation is handled by OrbitControls on the camera. */
const PRESENTATION_YAW = 0.42;

function tuneMaterials(root) {
  root.traverse((obj) => {
    if (!obj.isMesh) return;
    obj.castShadow = true;
    obj.receiveShadow = true;
    const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
    for (const m of mats) {
      if (!m) continue;
      if (m.map) {
        m.map.anisotropy = 8;
        m.map.needsUpdate = true;
      }
      if (m.isMeshStandardMaterial || m.isMeshPhysicalMaterial) {
        m.envMapIntensity =
          (m.envMapIntensity ?? 1) *
          (m.isMeshPhysicalMaterial ? 1.12 : 1.28);
        m.roughness = THREE.MathUtils.clamp(
          (m.roughness ?? 0.28) * 0.78,
          0.028,
          0.9,
        );
        m.metalness = THREE.MathUtils.clamp(
          Math.max(m.metalness ?? 0, 0.86),
          0,
          1,
        );
        if (m.isMeshPhysicalMaterial) {
          if (m.clearcoat !== undefined) {
            m.clearcoat = Math.max(m.clearcoat ?? 0, 0.12);
            m.clearcoatRoughness = THREE.MathUtils.clamp(
              m.clearcoatRoughness ?? 0.15,
              0.02,
              0.35,
            );
          }
        }
        if (m.color?.getHSL) {
          const hsl = { h: 0, s: 0, l: 0 };
          m.color.getHSL(hsl);
          if (hsl.l > 0.22) {
            m.color.multiplyScalar(0.72);
          }
        }
        m.needsUpdate = true;
      }
    }
  });
}

/**
 * `useGLTF(blobUrl, true)` — Draco on. Blob URL comes from `useValidatedHeroGlb`
 * after verifying the file is real binary GLB (not HTML).
 *
 * Model file: `public/models/hero-suv.glb` → URL `/models/hero-suv.glb`
 */
export default function HeroGltfFromScene({ blobUrl }) {
  const gltf = useGLTF(blobUrl, true);

  const { root, uniformScale } = useMemo(() => {
    const clone = gltf.scene.clone(true);
    tuneMaterials(clone);
    const box = new THREE.Box3().setFromObject(clone);
    const size = new THREE.Vector3();
    box.getSize(size);
    const max = Math.max(size.x, size.y, size.z, 0.001);
    return { root: clone, uniformScale: TARGET_SIZE / max };
  }, [gltf]);

  return (
    <group rotation={[0, PRESENTATION_YAW, 0]}>
      <Center bottom precise>
        <group scale={uniformScale}>
          <primitive object={root} />
        </group>
      </Center>
    </group>
  );
}
