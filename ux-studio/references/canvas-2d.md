# Canvas 2D

Keep essential content and controls semantic. Decorative canvas should ignore pointer events and stay out of the accessibility tree. For data, provide a readable summary or table.

Separate logical size from backing pixels. Observe the container, cap effective pixel density according to the budget, and reset absolute transforms after resizing. Map pointers using the displayed rectangle.

Use a monotonic clock and elapsed seconds. Bound elapsed time after suspension. Reproducible physics can use a fixed step, capped substeps and a stable seed. Pause offscreen and when hidden. Dispose observers and callbacks on unmount.

For particle emission, accumulate rate times elapsed time, emit whole particles and retain the remainder. Recycle position, velocity, age and lifespan. Cap the live count. A confirmation burst should stop after its last particle expires.

For procedural fields, sample a smooth function of space and time and integrate velocity with exponential drag. For seamless loops, derive phases from a shared period and inspect the seam.

For point projection, transform into camera coordinates, clip against a positive near plane, use focal-length/depth scaling, and sort sprites back to front. Intersecting surfaces generally warrant [3D](canvas-3d.md).

Pre-render repeated sprites and avoid allocation in the hot loop. Measure interaction and frame time on target devices. Verify resize, pause, resume, unmount and a static alternative with equivalent information.
