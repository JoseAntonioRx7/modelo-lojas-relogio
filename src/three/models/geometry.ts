import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'

/**
 * Geometria de torno com eixo em Z a partir de "corridas" de perfil (raio, altura).
 * Cada corrida é suavizada internamente; entre corridas a aresta fica viva —
 * é isso que dá o aspecto de peça usinada às arestas polidas.
 */
export function latheZ(runs: [number, number][][], segments = 128) {
  const parts = runs.map((run) => {
    const g = new THREE.LatheGeometry(
      run.map(([r, h]) => new THREE.Vector2(r, h)),
      segments,
    )
    g.rotateX(Math.PI / 2)
    g.computeVertexNormals()
    return g
  })
  const merged = mergeGeometries(parts, false)
  parts.forEach((p) => p.dispose())
  if (!merged) throw new Error('Falha ao combinar perfil do torno')
  return merged
}

/** Engrenagem com dentes trapezoidais, furo central e raios vazados opcionais. */
export function gearShape(opts: {
  teeth: number
  radius: number
  toothDepth?: number
  hole?: number
  spokes?: number
  rim?: number
  hub?: number
}) {
  const { teeth, radius, toothDepth = radius * 0.09, hole = radius * 0.08, spokes = 0 } = opts
  const rRootTmp = radius - toothDepth
  const rim = opts.rim ?? rRootTmp - radius * 0.1
  const hub = opts.hub ?? radius * 0.24
  const rRoot = radius - toothDepth
  const shape = new THREE.Shape()
  const step = (Math.PI * 2) / teeth
  for (let i = 0; i < teeth; i++) {
    const a = i * step
    const p = [
      [rRoot, a],
      [radius, a + step * 0.18],
      [radius, a + step * 0.48],
      [rRoot, a + step * 0.66],
    ] as const
    p.forEach(([r, ang], j) => {
      const x = Math.cos(ang) * r
      const y = Math.sin(ang) * r
      if (i === 0 && j === 0) shape.moveTo(x, y)
      else shape.lineTo(x, y)
    })
  }
  shape.closePath()

  const axle = new THREE.Path()
  axle.absarc(0, 0, hole, 0, Math.PI * 2, true)
  shape.holes.push(axle)

  if (spokes > 0) {
    const gap = (Math.PI * 2) / spokes
    const spokeW = 0.22 // fração do ângulo ocupada pelo raio
    for (let s = 0; s < spokes; s++) {
      const a0 = s * gap + gap * spokeW * 0.5
      const a1 = (s + 1) * gap - gap * spokeW * 0.5
      const h = new THREE.Path()
      h.moveTo(Math.cos(a0) * hub, Math.sin(a0) * hub)
      h.absarc(0, 0, rim, a0, a1, false)
      h.lineTo(Math.cos(a1) * hub, Math.sin(a1) * hub)
      h.absarc(0, 0, hub, a1, a0, true)
      shape.holes.push(h)
    }
  }
  return shape
}

export function extrude(shape: THREE.Shape, depth: number, bevel = 0, curveSegments = 24) {
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: bevel > 0,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 2,
    curveSegments,
  })
  geo.translate(0, 0, -depth / 2)
  geo.computeVertexNormals()
  return geo
}

/** Ponteiro: perfil simétrico apontando para +Y a partir da origem. */
export function handShape(length: number, width: number, tail: number, style: 'sword' | 'leaf' | 'needle') {
  const s = new THREE.Shape()
  const w = width / 2
  if (style === 'needle') {
    s.moveTo(-w * 0.5, -tail)
    s.lineTo(w * 0.5, -tail)
    s.lineTo(w * 0.35, length)
    s.lineTo(-w * 0.35, length)
  } else if (style === 'leaf') {
    s.moveTo(0, -tail)
    s.quadraticCurveTo(w * 1.6, length * 0.35, 0, length)
    s.quadraticCurveTo(-w * 1.6, length * 0.35, 0, -tail)
  } else {
    s.moveTo(-w * 0.55, -tail)
    s.lineTo(w * 0.55, -tail)
    s.lineTo(w, length * 0.78)
    s.lineTo(0, length)
    s.lineTo(-w, length * 0.78)
  }
  s.closePath()
  return s
}

/** Setor anular (massa oscilante do rotor). */
export function rotorShape(inner: number, outer: number, hub: number) {
  const s = new THREE.Shape()
  s.absarc(0, 0, outer, Math.PI * 0.08, Math.PI * 0.92, false)
  s.absarc(0, 0, inner, Math.PI * 0.86, Math.PI * 0.14, true)
  s.closePath()
  const arm = new THREE.Shape()
  arm.moveTo(-hub * 0.9, 0)
  arm.lineTo(-hub * 0.55, inner + 0.02)
  arm.lineTo(hub * 0.55, inner + 0.02)
  arm.lineTo(hub * 0.9, 0)
  arm.absarc(0, 0, hub * 0.9, 0, Math.PI, true)
  return [s, arm]
}

/** Cápsula (ponte do movimento) centrada na origem, ao longo de X. */
export function capsuleShape(length: number, width: number) {
  const r = width / 2
  const h = length / 2
  const s = new THREE.Shape()
  s.moveTo(-h, -r)
  s.lineTo(h, -r)
  s.absarc(h, 0, r, -Math.PI / 2, Math.PI / 2, false)
  s.lineTo(-h, r)
  s.absarc(-h, 0, r, Math.PI / 2, Math.PI * 1.5, false)
  return s
}

/** Espiral (cabelo do balanço) como tubo fino no plano XY. */
export function hairspringGeometry(rInner: number, rOuter: number, turns: number) {
  const pts: THREE.Vector3[] = []
  const n = turns * 48
  for (let i = 0; i <= n; i++) {
    const t = i / n
    const a = t * turns * Math.PI * 2
    const r = rInner + (rOuter - rInner) * t
    pts.push(new THREE.Vector3(Math.cos(a) * r, Math.sin(a) * r, 0))
  }
  const curve = new THREE.CatmullRomCurve3(pts)
  return new THREE.TubeGeometry(curve, n, 0.006, 5, false)
}

/**
 * Alça (lug) com perfil lateral afunilado: desenhada no plano (Y, Z) e extrudada ao longo de X.
 * Retorna a alça superior direita; as demais são obtidas por rotação/espelhamento de grupo.
 */
export function lugGeometry(width: number) {
  const s = new THREE.Shape()
  s.moveTo(1.4, 0.24)
  s.bezierCurveTo(1.8, 0.22, 2.1, 0.14, 2.3, 0.02)
  s.quadraticCurveTo(2.42, -0.06, 2.36, -0.2)
  s.lineTo(2.22, -0.33)
  s.bezierCurveTo(1.95, -0.36, 1.65, -0.4, 1.4, -0.42)
  s.closePath()
  const geo = new THREE.ExtrudeGeometry(s, {
    depth: width,
    bevelEnabled: true,
    bevelThickness: 0.035,
    bevelSize: 0.035,
    bevelSegments: 3,
    curveSegments: 20,
  })
  geo.translate(0, 0, -width / 2)
  // (u, v, w) do shape → (X = w, Y = u, Z = v)
  geo.applyMatrix4(new THREE.Matrix4().set(0, 0, 1, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1))
  geo.computeVertexNormals()
  return geo
}
