import { useEffect, useRef, useState } from "react";

const LOG_PREFIX = "[ISM Auto Repairs Hero GLB]";

/** Binary GLB container magic: first 4 bytes spell "glTF" (little-endian uint32). */
function isBinaryGlbArrayBuffer(buffer) {
  if (!buffer || buffer.byteLength < 12) return false;
  const view = new DataView(buffer);
  return view.getUint32(0, true) === 0x46546c67;
}

/**
 * Fetches `/models/hero-suv.glb`, rejects HTML / SPA fallbacks, checks GLB magic,
 * then exposes a short-lived `blob:` URL for drei's `useGLTF(blobUrl, true)`.
 *
 * Place the file at (repo path):
 *   public/models/hero-suv.glb
 * Browser URL:
 *   /models/hero-suv.glb
 *
 * Rename your export to `hero-suv.glb` or change `HERO_GLB_URL` in `heroModelConfig.js`.
 */
export function useValidatedHeroGlb(url) {
  const [status, setStatus] = useState("loading");
  const [blobUrl, setBlobUrl] = useState(null);
  const activeBlobRef = useRef(null);

  useEffect(() => {
    let cancelled = false;

    const revokeActive = () => {
      if (activeBlobRef.current) {
        URL.revokeObjectURL(activeBlobRef.current);
        activeBlobRef.current = null;
      }
    };

    async function load() {
      revokeActive();
      setBlobUrl(null);
      setStatus("loading");

      try {
        const res = await fetch(url, { cache: "no-store" });
        const ct = (res.headers.get("content-type") || "").toLowerCase();

        if (!res.ok) {
          console.warn(
            `${LOG_PREFIX} HTTP ${res.status} for`,
            url,
            "\n→ Add a valid binary GLB at: public/models/hero-suv.glb",
          );
          throw new Error(`HTTP ${res.status}`);
        }

        if (ct.includes("text/html")) {
          console.warn(
            `${LOG_PREFIX} Content-Type is HTML (missing .glb or SPA serving index.html).`,
            "\nURL:",
            url,
            "\n→ Place file at: public/models/hero-suv.glb then hard-refresh.",
          );
          throw new Error("HTML response");
        }

        const buffer = await res.arrayBuffer();

        if (!isBinaryGlbArrayBuffer(buffer)) {
          const head = new TextDecoder().decode(buffer.slice(0, 80));
          console.warn(
            `${LOG_PREFIX} Not a binary GLB (no glTF magic). Preview:`,
            head.slice(0, 50),
          );
          throw new Error("Invalid GLB payload");
        }

        if (cancelled) return;
        const next = URL.createObjectURL(
          new Blob([buffer], { type: "model/gltf-binary" }),
        );
        activeBlobRef.current = next;
        setBlobUrl(next);
        setStatus("ready");
      } catch (e) {
        if (cancelled) return;
        console.warn(
          `${LOG_PREFIX} Procedural hero fallback.`,
          e?.message || e,
        );
        revokeActive();
        setBlobUrl(null);
        setStatus("error");
      }
    }

    load();
    return () => {
      cancelled = true;
      // Do not revoke the blob URL here: drei's useGLTF may still be decoding.
      // The next run of this effect revokes the previous URL before replacing it.
    };
  }, [url]);

  const glbReady = status === "ready" && blobUrl != null;

  return { status, blobUrl, glbReady };
}
