# Hanbom tree asset library

Reusable Blender and glTF assets inside the existing `hslcrb/iris-theme` repository. This collection packages the actual licensed trees used by Review the Times Hanbom High, together with lighter web variants and a self-contained Blender Asset Browser library for the Third Portfolio's seasonal world.

The tree models and textures are **Poly Haven assets**, not models claimed as original Rhee artwork. Their original authors and public sources are retained below. The original GLB files are byte-for-byte copies of the active Hanbom runtime files; the web variants are separate derivatives made in Blender.

![Original trees and web variants rendered in Blender](preview.png)

Left to right: original broadleaf, web broadleaf, original pine, web pine. This is an actual Blender render of this package, not a screenshot of a production website. The pine web variant retains fewer complete needle cards; it intentionally looks more open than the original.

## Files

| Asset | Original | Web variant |
| --- | --- | --- |
| Tree Small 02 | [polyhaven-tree-small-02.glb](assets/trees/polyhaven-tree-small-02.glb) | [hanbom-tree.glb](../../../public/third-portfolio/seasons/hanbom-tree.glb) |
| Pine Sapling Medium | [polyhaven-pine-sapling.glb](assets/trees/polyhaven-pine-sapling.glb) | [hanbom-pine.glb](../../../public/third-portfolio/seasons/hanbom-pine.glb) |

[hanbom-trees.blend](hanbom-trees.blend) contains four marked asset collections: each original and each web variant. Textures are packed. The files do not need the Hanbom application or a remote texture service to render.

[manifest.json](manifest.json) records the exact source project revision and path, sizes, SHA-256 digests, triangle counts, material names, object bounds and root-contact coordinates. Check those values when integrating a release.

## Use in Blender

Open the `.blend` file or add this directory as an Asset Library. Append one of the `Hanbom … Original` or `Hanbom … Web LOD` collections. Original and web variants occupy the same origin for comparison; display only the collection you need. The web objects are hidden in the default Blender viewport to avoid overlapping the originals; unhide the selected variant when editing it.

The original glTF files use Y-up coordinates in metres. Blender imports them in Z-up coordinates. Neither the original mesh coordinates nor their textures have been overwritten. Use `root_contact_gltf_y_up` or `root_contact_blender_z_up` from the manifest when grounding a tree. The pine includes dead branches below its trunk contact, so its whole-object bounding-box minimum is not its planting anchor.

## Use on the web

Load a web GLB with Three.js `GLTFLoader`, preserve its embedded textures, and instance its three material primitives. Match foliage by material names (`tree_small_02_leaves` and `pine_sapling_medium_twig`), so seasonal colors do not recolor bark accidentally. Pine twig and dead-branch materials use alpha masking at approximately 0.4 and double-sided rendering. Broadleaf leaves are opaque modeled surfaces. Do not replace alpha masking with transparent blending, which changes sorting and appearance.

The broadleaf derivative uses Blender mesh reduction. The pine preserves its bark and dead-branch geometry while deterministically retaining complete disconnected needle-card islands. An initial whole-mesh reduction produced oversized triangular membranes in the pine bark and was rejected after a rendered comparison. The final pine keeps the original card geometry and UVs for every retained island. The supplied preview makes the resulting density tradeoff inspectable. Counts in the manifest are mesh budgets, not measured device frame rates.

## Rebuild

```sh
blender -b --python docs/artwork/hanbom-trees/scripts/build_tree_library.py
blender -b --python docs/artwork/hanbom-trees/scripts/render_tree_preview.py
```

Run these commands from the `iris-theme` root. The scripts were run with Blender 4.3.2. They read the bundled original GLBs, regenerate the web GLBs, save the packed library and write a fresh manifest. The second command renders the comparison image with Cycles. No external Python dependencies are required. Blender version changes can change binary serialization and image bytes; compare geometry and material contracts as well as digests.

## Provenance and license

| Model | Author | Public upstream source |
| --- | --- | --- |
| Tree Small 02 | Rico Cilliers | https://polyhaven.com/a/tree_small_02 |
| Pine Sapling Medium | Rico Cilliers / Rob Tuytel | https://polyhaven.com/a/pine_sapling_medium |

Both are distributed under **CC0-1.0**; see [LICENSE](LICENSE) and [Poly Haven's asset license](https://polyhaven.com/license). The package preserves attribution although CC0 does not require it. The tree meshes are generic visual assets, not a botanical survey of Korean school trees. The original source catalog's species description is not evidence of the species at Hanbom.

Only the explicitly selected reusable tree assets are included from the source application. School geometry, application code, personal data and unrelated private project files are not part of this package. Packaging scripts and accompanying documentation in this asset directory are also supplied under CC0-1.0.
