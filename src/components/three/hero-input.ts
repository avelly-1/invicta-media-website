// Shared, mutable input state between the hero DOM layer and the WebGL scene.
// Kept outside React so pointer moves never trigger re-renders.
export const heroInput = {
  // Normalized pointer position, -1..1
  x: 0,
  y: 0,
  // Drag-to-spin velocity (radians / frame), decays in the scene
  spin: 0,
  dragging: false,
  // 0 when the hero is fully visible, 1 once it has scrolled out
  scroll: 0,
};
