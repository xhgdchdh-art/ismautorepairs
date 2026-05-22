/**
 * HERO VEHICLE — where to put the Sketchfab (or any) export
 * ==========================================================
 *
 * 1. Save your binary glTF as a `.glb` file.
 * 2. Put it here (repo path):
 *      lux-garage/public/models/hero-suv.glb
 *    Vite serves `public/` at the site root, so the browser URL is:
 *      /models/hero-suv.glb
 *
 * 3. If your file is named differently (e.g. `model.glb`), rename it to:
 *      hero-suv.glb
 *    or change HERO_GLB_URL below to match your filename.
 *
 * The app validates the response (GLB magic + not HTML) before parsing so a
 * missing file or SPA fallback never crashes the Three.js canvas.
 */
export const HERO_GLB_URL = "/models/hero-suv.glb";
