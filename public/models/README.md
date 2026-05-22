# Hero 3D model (`hero-suv.glb`)

## Sketchfab asset

1. Open **https://skfb.ly/6R7zG** (short link to the Sketchfab listing).
2. Use **Download 3D Model** on Sketchfab (choose **glTF Binary (.glb)** if available).
3. Save the file as **`hero-suv.glb`** in this folder:  
   `lux-garage/public/models/hero-suv.glb`
4. Restart the dev server so Vite serves the new static file.

Until `hero-suv.glb` is present, the hero falls back to a lightweight procedural SUV so the site still runs.

## License (Sketchfab page)

The listing indicates **CC Attribution-ShareAlike** and credits **K E N | 3DModels**.  
You must comply with that license (e.g. attribution, share-alike terms) in your shipped product and not redistribute the model contrary to the author’s terms.

## Performance (recommended)

The Sketchfab page notes **~1.5M triangles** — too heavy for most web heroes. Before shipping:

- Simplify meshes (e.g. [gltf-transform](https://gltf-transform.donmccurdy.com/)): `gltf-transform simplify` / `meshopt` / `draco`.
- Target roughly **150k–400k** triangles for a balance of quality and load time.
- Keep a single **.glb** and test on mid-range phones.

Example (with `@gltf-transform/cli` installed):

```bash
npx gltf-transform optimize input.glb public/models/hero-suv.glb --compress draco --texture-compress webp
```

Adjust flags to match your pipeline.
