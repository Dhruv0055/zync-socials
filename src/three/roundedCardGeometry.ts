import * as THREE from 'three'

/**
 * Creates a rounded rectangle THREE.Shape centered at (0, 0)
 */
export function createRoundedRectShape(width: number, height: number, radius: number): THREE.Shape {
  const shape = new THREE.Shape()
  const x = -width / 2
  const y = -height / 2
  const r = Math.min(radius, width / 2, height / 2)

  shape.moveTo(x + r, y)
  shape.lineTo(x + width - r, y)
  shape.quadraticCurveTo(x + width, y, x + width, y + r)
  shape.lineTo(x + width, y + height - r)
  shape.quadraticCurveTo(x + width, y + height, x + width - r, y + height)
  shape.lineTo(x + r, y + height)
  shape.quadraticCurveTo(x, y + height, x, y + height - r)
  shape.lineTo(x, y + r)
  shape.quadraticCurveTo(x, y, x + r, y)

  return shape
}

/**
 * Creates a physical thin card backing geometry with subtle bevelled edges,
 * normalized to unit 1x1 dimensions so cards can scale smoothly without
 * rebuilding geometry on every frame.
 */
export function createUnitCardBackingGeometry(): THREE.ExtrudeGeometry {
  const shape = createRoundedRectShape(1, 1, 0.065)
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: 0.022,
    bevelEnabled: true,
    bevelSegments: 2,
    steps: 1,
    bevelSize: 0.008,
    bevelThickness: 0.008,
    curveSegments: 6,
  })
  geometry.center()
  return geometry
}

/**
 * Creates a rounded-corner front artwork plane with clean 0..1 UVs
 * so textures map edge-to-edge without distortion.
 */
export function createUnitArtworkPlaneGeometry(): THREE.ShapeGeometry {
  const shape = createRoundedRectShape(0.985, 0.985, 0.06)
  const geometry = new THREE.ShapeGeometry(shape, 6)

  const pos = geometry.attributes.position
  const uv = new Float32Array(pos.count * 2)
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i)
    const y = pos.getY(i)
    uv[i * 2] = (x + 0.4925) / 0.985
    uv[i * 2 + 1] = (y + 0.4925) / 0.985
  }
  geometry.setAttribute('uv', new THREE.BufferAttribute(uv, 2))
  return geometry
}
