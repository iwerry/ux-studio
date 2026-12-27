# Motion, elevation and sound

Define purpose, trigger, state transition, interruption, final state and accessible alternative. Adjust intensity and repetition to usage frequency.

For ordinary control feedback, start around 100–160 ms; for a layer transition, 180–280 ms. These are starting values. Store duration and easing in tokens. Follow direct manipulation immediately, preserve position when interrupted and keep application state independent of animation completion.

Prefer native CSS or platform APIs for appropriate effects. Feature-detect newer APIs and verify support by subfeature and target browser. Use libraries when their behavior justifies the dependency. Test reduced motion, fast repeated actions, reversal and resize.

Use [Canvas 2D](canvas-2d.md) for particles and procedural drawing and [Canvas 3D](canvas-3d.md) for depth, lighting, camera or shaders. With reduced motion, remove decorative loops and large displacement while retaining state feedback. Keep scroll under user control.

For elevation, map shadows to real layers. Combine contact and diffuse shadows if needed; preserve a visible focus cue. In dark themes, surface contrast and edges may communicate separation more clearly.

For sound, identify events where hearing helps. Optional sounds need explicit activation, volume and persistent silence preferences. Keep visual confirmation available. On the web, resume audio after a gesture and handle blocked playback. Group repeated events and drop stale sounds. Generate original effects or use authorized assets. Test timing, headphones, low volume and silence, and disclose an unavailable listening check.
