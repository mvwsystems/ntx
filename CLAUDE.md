# NTX Boatworks development guide

Run `npm run setup` on a fresh clone. This restores the three source GLBs to `models/` and assembles the standalone site. No package install is needed for this step. Use `npm install`, `npx playwright install chromium` and `npm test` for browser checks.

## Where to edit

- `src/index.template.html` contains the markup, import map and build order. `src/styles.css` contains the responsive layout.
- `src/js/components.js` holds the specs, copy and photo keys. The two heads share a description.
- `src/js/photography.js` defines masks, cropping and positions. Source images and the approved logo are in `assets/`.
- `src/js/scene.js` defines the camera, materials, anchors and motion vectors. `geometry.js` draws the procedural schematic and `model.js` handles replacement meshes.
- `src/js/flow-3d.js` and `src/js/circuit.js` cover the 3D paths and the photo diagram respectively. Keep the liquid route consistent in both.
- `inspection.js`, `controls.js` and `render.js` cover the gallery, pointer input, keyboard access, scroll phases, rendering and cleanup.
- `vendor/` contains the packaged browser runtime and license notices. The source fragments share one module scope. Build them together with `npm run build`. Commit source and generated index.html together.

## Product behavior

Preserve the workshop photography and the optional rotatable schematic. Keep the assembly, inspection and reassembly phases. Check both mobile and desktop layouts, Escape dismissal, click locking, gallery navigation and thermal mode after edits.

Liquid flows from the 1 L aluminum reservoir through the pump, front-mounted cooler, intercooler and back to the reservoir. Liquid exits the front cooler colder and gains heat in the intercooler. Charge air cools separately as it passes through the core. Use “Front-Mounted Cooler” and “Advanced Metal Manufacturing” in product copy. Keep the intercooler housing unbranded. Treat boost and horsepower as targets.

## Next 3D work

Read `models/README.md` before importing the GLBs. They each have a single mesh. A true exploded view requires splitting and aligning the parts, preserving the two cylinder banks, and checking the coolant ports against workshop photographs. Keep the heavy source geometry out of the default page load. Test the production model separately before switching the existing viewer.
