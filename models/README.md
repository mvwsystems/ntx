# Original NTX model exports

From the repository root, run `npm run models`. The command reconstructs these three complete GLB 2.0 files from the binary pieces checked into `parts/`. It works offline with Node.js 20+. No external account, download link or Git LFS setup is needed.

| Restored file | Source filename | Triangles |
| --- | --- | ---: |
| `boat-motor.glb` | boat motor 3d model.glb | 4,986,174 |
| `industrial-pipe.glb` | industrial pipe 3d model.glb | 4,998,206 |
| `metal-manifold.glb` | metal manifold 3d model.glb | 4,972,728 |

Each file is an independent Tripo export with one node and one mesh. The files have separate coordinate systems and lack named subsystem pivots. Use the product photos to identify and align each part before working on separation. Treat these as visual references. They do not establish manufacturing dimensions.

Each GLB requires Meshopt decoding and support for quantized attributes. With Three.js, import MeshoptDecoder from `three/addons/libs/meshopt_decoder.module.js` and call `loader.setMeshoptDecoder(MeshoptDecoder)` before loading the originals. Use a compatible desktop viewer to inspect the high-resolution meshes. Create optimized derivatives before serving on a phone.

## File integrity

The transfer limit required storing each file as contiguous binary pieces of up to 3,750,000 bytes. The manifest records the original SHA-256 digest, size and mesh information. The restore script verifies these and refuses to overwrite changed local models. Keep edited derivatives at separate paths. Only the reconstructed originals are ignored by Git.

## Mapping to the page

The optional loader in `src/js/model.js` expects seven named groups and separate left and right banks. See the root README for those names. Assigning a raw download to `data-model-url` will fail that check. Segment or retopologize the geometry first, then match the ports and anchors. The existing schematic stays available while this work is in progress.
