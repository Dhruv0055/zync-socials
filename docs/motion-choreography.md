# Zync Socials — Motion Choreography

## 1. Shared Rendering Architecture
- **Three.js / React Three Fiber (`SceneCanvas.tsx`)**: Owns the 7 physical 3D artwork cards (`work-01` through `work-07`), camera dolly/parallax (`CameraController.tsx`), and soft studio lighting (`SceneLighting.tsx`).
- **GSAP + ScrollTrigger (`HeroWorksStage.tsx`)**: Drives `scrollAnimationState.heroToWorksProgress` (`0` → `1`) with `scrub: 0.65` and synchronizes the HTML Hero exit and Works entrance.
- **Motion/react**: Drives UI micro-interactions, navigation mobile drawer, lightbox modal, service accordion, moodboard spring states, and viewport-triggered editorial reveals.

## 2. Hero Entrance (~2.0s, Interruptible)
1. `0.00–0.55s`: Center card (`index === 3`) rises from below (`y = -2.2` → Hero pose) while outer cards follow with `0.1s` stagger per step from center.
2. `0.35–1.00`: Cards fan outward into the approved curved arc (`+16°` to `-16°`).
3. **Scroll Interruption**: If the user scrolls before the intro finishes, `effectiveIntro = max(introProgress, clamp01(tScroll * 4))` smoothly resolves the entrance into the scroll-controlled state with zero snapping.

## 3. Animation 03 — Hero to Works (`0.00` → `1.00`)
- `0.00–0.32`: Hero headline, tags, and CTAs translate upward and fade out.
- `0.00–1.00`: The exact same 7 3D meshes interpolate in position, rotation (`rotZ` → `0`), depth (`z` → `0`), and dimensions (`182px` width, `194px` spacing, alternating `350–392px` height).
- `0.45–0.85`: Works heading (`02 / WORKS — A world of work.`) and filter pills emerge.
- **Reverse Scroll**: Scrolling up smoothly reverses every property back to the Hero curved fan.
