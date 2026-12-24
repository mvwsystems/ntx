# NTX Boatworks · Turbo Performance System

An interactive walkthrough of the 993 cc Vanguard V-twin. Open `index.html` in a modern browser or serve this directory from a static host. The single HTML file contains the page source, photos, fonts and bundled runtime. No build step is required.

## Explore the engine

- Scroll through assembly, inspection and reassembly, or use the three numbered stops.
- At the middle stop, select a component to read the specs and browse its photos. Press Escape to release it.
- Use the 3D schematic to rotate the assembly in a WebGL 2 browser. The schematic illustrates the layout. The workshop photos show the actual hardware.
- Select **Thermal flow** to follow coolant from the 1 L aluminum reservoir through the pump and front-mounted cooler. At the intercooler the liquid absorbs heat from the charge air and returns to the reservoir.

The power and boost figures are targets.

## Integrate a model

The page runs without an external model. To substitute a GLB, set `data-model-url` on `#ntx` and serve the page and model over HTTP. The loader expects these named groups with a common engine origin.

- `Garrett_Turbocharger`
- `Air_To_Water_Charge_Cooler`
- `Front_Heat_Exchanger`
- `Blueprinted_Cylinder_Heads` with children `Bank_L` and `Bank_R`
- `Exhaust_Manifold`
- `Vanguard_993cc_Core_Block`
- `Coolant_Reservoir`

Check the hotspot anchors, hose endpoints and separation distances against the model scale before publishing.

## Check the interactions

With Node.js and npm available, run the following from the repository root.

```sh
npm install --no-save --package-lock=false playwright@1.62.1
npx playwright install chromium
node tests/smoke.cjs
```

The test checks eight inspection points, gallery navigation, dismissal, the four cooling stages and the scroll controls at desktop and mobile viewport sizes. Set `CHROMIUM_PATH` to use an existing Chromium executable.
