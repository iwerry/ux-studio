# Canvas 3D, WebGL, GLSL and Three.js

Confirm library versions and capabilities before choosing APIs. Preserve a meaningful static view and semantic controls for loading or GPU failure.

Frame the model's bounds with room for controls and narrow layouts. Update aspect and projection on resize. Keep near and far planes close enough to preserve depth precision. Define units, axes, materials, lighting and color management consistently.

Connect pointer selection and accessible controls to one state. Convert pointer coordinates relative to the canvas into normalized device coordinates, reversing Y on the web. Distinguish dragging from activation. Offer camera reset and keyboard operation.

For WebGL, check shader compilation and program linking. Keep coordinate spaces explicit. Update uniforms for time, resolution and interaction without recompiling each frame. Test actual depth occlusion.

In Three.js, share resources appropriately, use instancing for repeated meshes and buffers for particles. Test transparency order and depth writing. Isolate bloom from essential interface text. Measure draw calls, fill rate, texture memory, shadows and post-processing. Render static scenes on demand.

Test missing assets, unavailable WebGL, context loss/restoration, repeated mounting and orientation changes. Cancel loops and remove listeners. Release owned buffers, materials, geometry, textures and render targets after the final consumer exits. Avoid claiming WebGL or real 3D for a 2D projection.
