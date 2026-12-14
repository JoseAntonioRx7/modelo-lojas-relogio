import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import { WATCH_VARIANTS, type WatchVariantId } from './variants'
import { capsuleShape, extrude, gearShape, hairspringGeometry, handShape, latheZ, lugGeometry, rotorShape } from './geometry'
import { createWatchMaterials, type Quality } from '../materials/materials'

/**
 * Relógio construído proceduralmente com componentes separados e nomeados.
 * Escala: 1 unidade = 10 mm (caixa de ~40 mm). Mostrador voltado para +Z, 12h em +Y.
 *
 * É uma representação estilizada — não reproduz um calibre real. Os componentes do movimento
 * (platina, trem de engrenagens, balanço, pontes com rubis, rotor) são os elementos genéricos
 * de qualquer relógio automático.
 */
export const PART_NAMES = [
  'crystal',
  'bezel',
  'hand-second',
  'hand-minute',
  'hand-hour',
  'dial',
  'case',
  'crown',
  'movement-plate',
  'movement-train',
  'movement-balance',
  'movement-bridges',
  'movement-rotor',
  'caseback',
  'strap-top',
  'strap-bottom',
] as const
export type PartName = (typeof PART_NAMES)[number]

/** Deslocamento de cada peça na vista explodida (unidades) e atraso relativo (0–1). */
const EXPLODE: Record<PartName, { offset: [number, number, number]; delay: number }> = {
  crystal: { offset: [0, 0, 3.1], delay: 0 },
  bezel: { offset: [0, 0, 2.45], delay: 0.04 },
  'hand-second': { offset: [0, 0, 1.95], delay: 0.08 },
  'hand-minute': { offset: [0, 0, 1.7], delay: 0.1 },
  'hand-hour': { offset: [0, 0, 1.45], delay: 0.12 },
  dial: { offset: [0, 0, 0.95], delay: 0.16 },
  case: { offset: [0, 0, 0], delay: 0 },
  crown: { offset: [1.0, 0, 0], delay: 0.1 },
  'movement-plate': { offset: [0, 0, -0.9], delay: 0.18 },
  'movement-train': { offset: [0.15, 0, -1.45], delay: 0.2 },
  'movement-balance': { offset: [-0.2, -0.1, -1.75], delay: 0.22 },
  'movement-bridges': { offset: [0, 0, -2.05], delay: 0.24 },
  'movement-rotor': { offset: [0, 0, -2.75], delay: 0.26 },
  caseback: { offset: [0, 0, -3.4], delay: 0.28 },
  'strap-top': { offset: [0, 0.75, 0], delay: 0.06 },
  'strap-bottom': { offset: [0, -0.75, 0], delay: 0.06 },
}

export interface WatchDriver {
  /** 0 = montado, 1 = explodido. */
  explode: number
  /** Ângulo adicional do rotor (acompanha a rotação do relógio). */
  rotorSpin: number
}

interface Props {
  variant: WatchVariantId
  quality?: Quality
  /** Objeto mutável lido a cada frame (sem re-render do React). */
  driver?: WatchDriver
  /** 'live' segue a hora local; 'static' fixa em 10:10:32 (padrão fotográfico). */
  timeMode?: 'live' | 'static'
  castShadows?: boolean
}

const clamp01 = (x: number) => Math.min(1, Math.max(0, x))
const easeInOut = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2)

export function ProceduralWatch({ variant, quality = 'high', driver, timeMode = 'live', castShadows = true }: Props) {
  const v = WATCH_VARIANTS[variant]
  const seg = quality === 'high' ? 160 : 72
  const mats = useMemo(() => createWatchMaterials(v, quality), [v, quality])
  useEffect(() => () => mats.dispose(), [mats])

  // ---------- Geometrias (memoizadas e liberadas ao desmontar) ----------
  const geo = useMemo(() => {
    const caseBody = latheZ(
      [
        [[1.64, -0.44], [1.86, -0.46]],
        [[1.86, -0.46], [1.95, -0.41], [2.01, -0.3], [2.045, -0.14]],
        [[2.045, -0.14], [2.05, 0.0], [2.045, 0.12]],
        [[2.045, 0.12], [2.02, 0.23], [1.97, 0.3]],
        [[1.97, 0.3], [1.64, 0.3]],
        [[1.64, 0.3], [1.64, -0.44]],
      ],
      seg,
    )
    const bezelBottom: [number, number][] = [[1.67, 0.3], [1.98, 0.3]]
    const bezel =
      v.bezel === 'thin'
        ? latheZ(
            [
              bezelBottom,
              [[1.98, 0.3], [1.985, 0.33]],
              [[1.985, 0.33], [1.93, 0.37], [1.8, 0.395], [1.71, 0.4]],
              [[1.71, 0.4], [1.68, 0.385], [1.67, 0.3]],
            ],
            seg,
          )
        : v.bezel === 'tachymeter'
          ? latheZ(
              [
                bezelBottom,
                [[1.98, 0.3], [2.0, 0.34], [1.99, 0.39]],
                [[1.99, 0.39], [1.96, 0.42]],
                [[1.96, 0.42], [1.69, 0.42]],
                [[1.69, 0.42], [1.67, 0.3]],
              ],
              seg,
            )
          : latheZ(
              [
                bezelBottom,
                [[1.98, 0.3], [1.995, 0.335]],
                [[1.995, 0.335], [1.95, 0.375], [1.86, 0.405], [1.76, 0.42]],
                [[1.76, 0.42], [1.7, 0.42]],
                [[1.7, 0.42], [1.67, 0.395], [1.67, 0.3]],
              ],
              seg,
            )
    const bezelInsert = new THREE.RingGeometry(1.7, 1.96, seg)
    const crystal = latheZ(
      [
        [[0.001, 0.39], [1.69, 0.39]],
        [[1.69, 0.39], [1.69, 0.43]],
        [[1.69, 0.43], [1.52, 0.455], [1.2, 0.478], [0.7, 0.494], [0.001, 0.5]],
      ],
      seg,
    )
    const rehaut = latheZ([[[1.52, 0.105], [1.64, 0.105]], [[1.64, 0.105], [1.64, 0.3]], [[1.64, 0.3], [1.6, 0.3], [1.52, 0.105]]], seg)
    const dialFace = new THREE.CircleGeometry(1.64, seg)
    const dialEdge = new THREE.CylinderGeometry(1.64, 1.64, 0.1, seg, 1, true).rotateX(Math.PI / 2)
    // Perfis sempre no sentido anti-horário (r, h) para normais externas corretas
    const caseback = latheZ(
      [
        [[1.2, -0.44], [1.2, -0.57], [1.3, -0.6]],
        [[1.3, -0.6], [1.7, -0.57]],
        [[1.7, -0.57], [1.76, -0.5], [1.72, -0.44]],
        [[1.72, -0.44], [1.2, -0.44]],
      ],
      seg,
    )
    const backWindow = new THREE.CircleGeometry(1.21, seg).rotateY(Math.PI)
    const crown = extrude(gearShape({ teeth: 44, radius: 0.22, toothDepth: 0.016, hole: 0.001 }), 0.26, 0.014, 6).rotateY(
      Math.PI / 2,
    )
    const crownStem = new THREE.CylinderGeometry(0.085, 0.085, 0.12, 24).rotateZ(Math.PI / 2)
    const pusher = new THREE.CylinderGeometry(0.07, 0.075, 0.22, 24)
    const lug = lugGeometry(0.28)

    // Ponteiros
    const handStyle = v.hands.style
    const hourHand = extrude(handShape(0.86, 0.14, 0.12, handStyle), 0.016, 0.004, 12)
    const minuteHand = extrude(handShape(1.32, 0.11, 0.14, handStyle), 0.016, 0.004, 12)
    const hourLume = extrude(handShape(0.6, 0.07, -0.18, 'needle'), 0.006, 0, 4)
    const minuteLume = extrude(handShape(1.05, 0.055, -0.22, 'needle'), 0.006, 0, 4)
    const secondHand = extrude(handShape(1.42, 0.03, 0.36, 'needle'), 0.01, 0, 4)
    const subHand = extrude(handShape(0.27, 0.03, 0.05, 'needle'), 0.008, 0, 4)
    const hub = new THREE.CylinderGeometry(0.07, 0.07, 0.06, 32).rotateX(Math.PI / 2)
    const counterweight = new THREE.CylinderGeometry(0.05, 0.05, 0.012, 32).rotateX(Math.PI / 2)

    // Movimento
    const plate = new THREE.CylinderGeometry(1.55, 1.55, 0.1, seg).rotateX(Math.PI / 2)
    const barrel = extrude(gearShape({ teeth: 72, radius: 0.6, spokes: 0, hole: 0.12 }), 0.07, 0, 8)
    const centerWheel = extrude(gearShape({ teeth: 64, radius: 0.5, spokes: 4 }), 0.025, 0, 8)
    const thirdWheel = extrude(gearShape({ teeth: 48, radius: 0.36, spokes: 4 }), 0.025, 0, 8)
    const fourthWheel = extrude(gearShape({ teeth: 42, radius: 0.3, spokes: 4 }), 0.025, 0, 8)
    const escapeWheel = extrude(gearShape({ teeth: 15, radius: 0.2, toothDepth: 0.05, spokes: 3 }), 0.02, 0, 6)
    const pinion = new THREE.CylinderGeometry(0.05, 0.05, 0.1, 16).rotateX(Math.PI / 2)
    const balanceRim = new THREE.TorusGeometry(0.4, 0.028, 12, 96)
    const balanceArm = new THREE.BoxGeometry(0.8, 0.035, 0.02)
    const hairspring = hairspringGeometry(0.06, 0.3, 9)
    const jewel = new THREE.CylinderGeometry(0.038, 0.038, 0.02, 20).rotateX(Math.PI / 2)
    const screw = new THREE.CylinderGeometry(0.05, 0.05, 0.02, 20).rotateX(Math.PI / 2)
    const bridgeLong = extrude(capsuleShape(1.7, 0.34), 0.05, 0.01, 12)
    const bridgeShort = extrude(capsuleShape(0.95, 0.3), 0.05, 0.01, 12)
    const balanceCock = extrude(capsuleShape(0.7, 0.24), 0.05, 0.01, 12)
    const [rotorRing, rotorArm] = rotorShape(1.0, 1.5, 0.16)
    const rotor = extrude(rotorRing, 0.05, 0.008, 48)
    const rotorArmGeo = extrude(rotorArm, 0.04, 0.006, 16)

    const list = {
      caseBody, lug, bezel, bezelInsert, crystal, rehaut, dialFace, dialEdge, caseback, backWindow, crown, crownStem, pusher,
      hourHand, minuteHand, hourLume, minuteLume, secondHand, subHand, hub, counterweight,
      plate, barrel, centerWheel, thirdWheel, fourthWheel, escapeWheel, pinion, balanceRim, balanceArm, hairspring,
      jewel, screw, bridgeLong, bridgeShort, balanceCock, rotor, rotorArmGeo,
    }
    return list
  }, [v, seg])
  useEffect(() => () => Object.values(geo).forEach((g) => g.dispose()), [geo])

  // ---------- Refs das partes ----------
  const parts = useRef<Partial<Record<PartName, THREE.Group>>>({})
  const reg = (name: PartName) => (el: THREE.Group | null) => {
    if (el) parts.current[name] = el
  }
  const hourRef = useRef<THREE.Group>(null)
  const minuteRef = useRef<THREE.Group>(null)
  const secondRef = useRef<THREE.Group>(null)
  const subRefs = useRef<(THREE.Group | null)[]>([])
  const wheelRefs = useRef<(THREE.Mesh | null)[]>([])
  const balanceRef = useRef<THREE.Group>(null)
  const rotorRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    const t = state.clock.elapsedTime
    // Hora
    let h: number, m: number, s: number
    if (timeMode === 'live') {
      const now = new Date()
      h = now.getHours() % 12
      m = now.getMinutes()
      // 8 batidas por segundo: avanço em passos de 1/8 s
      s = now.getSeconds() + Math.floor(now.getMilliseconds() / 125) / 8
    } else {
      h = 10
      m = 9
      s = 36
    }
    const TAU = Math.PI * 2
    if (hourRef.current) hourRef.current.rotation.z = -((h + m / 60) / 12) * TAU
    if (minuteRef.current) minuteRef.current.rotation.z = -((m + s / 60) / 60) * TAU
    if (secondRef.current) secondRef.current.rotation.z = -(s / 60) * TAU
    subRefs.current.forEach((g, i) => {
      if (!g) return
      g.rotation.z = i === 2 ? -(s / 60) * TAU : -(i === 0 ? 0.35 : 1.1)
    })

    // Movimento
    const speeds = [0.02, -0.15, 0.6, -2.2, 0.004]
    wheelRefs.current.forEach((w, i) => {
      if (w) w.rotation.z = t * speeds[i]
    })
    if (balanceRef.current) balanceRef.current.rotation.z = Math.sin(t * Math.PI * 2 * 2.5) * 1.6
    if (rotorRef.current) rotorRef.current.rotation.z = t * 0.18 + (driver?.rotorSpin ?? 0)

    // Vista explodida (com atraso escalonado por peça)
    const e = driver?.explode ?? 0
    for (const name of PART_NAMES) {
      const g = parts.current[name]
      if (!g) continue
      const { offset, delay } = EXPLODE[name]
      const k = easeInOut(clamp01((e - delay) / (1 - 0.3)))
      g.position.set(offset[0] * k, offset[1] * k, offset[2] * k)
    }
  })

  // ---------- Índices ----------
  const indices = useMemo(() => {
    const out: { pos: [number, number, number]; rot: number; size: [number, number, number] }[] = []
    for (let i = 0; i < 12; i++) {
      if (v.indices === 'short' && (i === 3 || i === 6 || i === 9)) continue
      const a = Math.PI / 2 - (i * Math.PI) / 6
      const len = v.indices === 'slim' ? 0.22 : v.indices === 'short' ? 0.18 : 0.27
      const w = v.indices === 'slim' ? 0.04 : 0.075
      const r = v.indices === 'short' ? 1.4 : 1.32
      const twin = i === 0 && v.indices !== 'slim'
      const offsets = twin ? [-0.06, 0.06] : [0]
      offsets.forEach((o) => {
        const x = Math.cos(a) * r + Math.cos(a - Math.PI / 2) * o
        const y = Math.sin(a) * r + Math.sin(a - Math.PI / 2) * o
        out.push({ pos: [x, y, 0.135], rot: a - Math.PI / 2, size: [w, len, 0.05] })
      })
    }
    return out
  }, [v])

  // ---------- Pulseira ----------
  const links = useMemo(() => {
    const n = quality === 'high' ? 8 : 5
    const R = 2.4
    const L = 0.44
    const dTheta = L / R
    return Array.from({ length: n }, (_, i) => {
      const th = (i + 0.5) * dTheta
      return { y: 2.32 + R * Math.sin(th), z: -0.14 - R * (1 - Math.cos(th)), rx: -th, L }
    })
  }, [quality])

  const strap = (dir: 1 | -1) =>
    links.map((l, i) =>
      v.strap === 'bracelet' ? (
        <group key={i} position={[0, l.y * dir, l.z]} rotation={[l.rx * dir, 0, 0]}>
          <RoundedBox args={[0.62, l.L * 1.0, 0.17]} radius={0.04} smoothness={3} position={[-0.68, 0, 0]} material={mats.bracelet} castShadow={castShadows} />
          <RoundedBox args={[0.66, l.L * 1.0, 0.19]} radius={0.05} smoothness={3} material={mats.braceletPolished} castShadow={castShadows} />
          <RoundedBox args={[0.62, l.L * 1.0, 0.17]} radius={0.04} smoothness={3} position={[0.68, 0, 0]} material={mats.bracelet} castShadow={castShadows} />
        </group>
      ) : (
        <group key={i} position={[0, l.y * dir, l.z]} rotation={[l.rx * dir, 0, 0]}>
          <RoundedBox args={[1.9, l.L * 1.14, 0.13]} radius={0.025} smoothness={3} material={mats.leather} castShadow={castShadows} />
        </group>
      ),
    )

  const shadow = { castShadow: castShadows, receiveShadow: castShadows }

  return (
    <group name="watch">
      {/* CAIXA + alças + botões */}
      <group ref={reg('case')} name="case">
        <mesh geometry={geo.caseBody} material={mats.steel} {...shadow} />
        <mesh geometry={geo.rehaut} material={mats.rehaut} />
        {[0, Math.PI].map((rz) => (
          <group key={rz} rotation={[0, 0, rz]}>
            {[-1.12, 1.12].map((x) => (
              <mesh key={x} geometry={geo.lug} material={mats.steel} position={[x, 0, 0]} {...shadow} />
            ))}
          </group>
        ))}
        {[-1, 1].map((sy) => (
          <RoundedBox
            key={sy}
            args={[2.0, 0.26, 0.2]}
            radius={0.07}
            smoothness={3}
            position={[0, sy * 2.22, -0.16]}
            material={v.strap === 'bracelet' ? mats.braceletPolished : mats.steelBrushed}
          />
        ))}
        {v.pushers &&
          [0.62, -0.62].map((a) => (
            <mesh
              key={a}
              geometry={geo.pusher}
              material={mats.steel}
              position={[Math.cos(a) * 2.1, Math.sin(a) * 2.1, -0.04]}
              rotation={[0, 0, a - Math.PI / 2]}
              {...shadow}
            />
          ))}
      </group>

      <group ref={reg('crown')} name="crown">
        <mesh geometry={geo.crownStem} material={mats.steelBrushed} position={[2.08, 0, -0.04]} />
        <mesh geometry={geo.crown} material={mats.steel} position={[2.22, 0, -0.04]} {...shadow} />
      </group>

      {/* LUNETA */}
      <group ref={reg('bezel')} name="bezel">
        <mesh geometry={geo.bezel} material={mats.steel} {...shadow} />
        {mats.bezelInsert && <mesh geometry={geo.bezelInsert} material={mats.bezelInsert} position={[0, 0, 0.425]} />}
      </group>

      {/* MOSTRADOR + índices */}
      <group ref={reg('dial')} name="dial">
        <mesh geometry={geo.dialFace} material={mats.dial} position={[0, 0, 0.105]} receiveShadow={castShadows} />
        <mesh geometry={geo.dialEdge} material={mats.dialEdge} position={[0, 0, 0.055]} />
        {indices.map((ix, i) => (
          <group key={i} position={ix.pos} rotation={[0, 0, ix.rot]}>
            <RoundedBox args={ix.size} radius={0.012} smoothness={2} material={mats.index} castShadow={castShadows} />
            {v.hands.lume && (
              <mesh position={[0, 0, 0.026]}>
                <boxGeometry args={[ix.size[0] * 0.45, ix.size[1] * 0.78, 0.004]} />
                <primitive object={mats.lume} attach="material" />
              </mesh>
            )}
          </group>
        ))}
        {v.dial.style === 'chrono' &&
          [
            [0.79, 0],
            [0, -0.79],
            [-0.79, 0],
          ].map(([x, y], i) => (
            <group key={i} position={[x, y, 0.13]} ref={(el) => (subRefs.current[i] = el)}>
              <mesh geometry={geo.subHand} material={mats.secondHand} castShadow={castShadows} />
            </group>
          ))}
      </group>

      {/* PONTEIROS */}
      <group ref={reg('hand-hour')} name="hand-hour">
        <group ref={hourRef} position={[0, 0, 0.175]}>
          <mesh geometry={geo.hourHand} material={v.hands.style === 'leaf' ? mats.blued : mats.hands} castShadow={castShadows} />
          {v.hands.lume && <mesh geometry={geo.hourLume} material={mats.lume} position={[0, 0, 0.012]} />}
          <mesh geometry={geo.hub} material={mats.hands} />
        </group>
      </group>
      <group ref={reg('hand-minute')} name="hand-minute">
        <group ref={minuteRef} position={[0, 0, 0.2]}>
          <mesh geometry={geo.minuteHand} material={v.hands.style === 'leaf' ? mats.blued : mats.hands} castShadow={castShadows} />
          {v.hands.lume && <mesh geometry={geo.minuteLume} material={mats.lume} position={[0, 0, 0.012]} />}
        </group>
      </group>
      <group ref={reg('hand-second')} name="hand-second">
        <group ref={secondRef} position={[0, 0, 0.225]}>
          <mesh geometry={geo.secondHand} material={mats.secondHand} castShadow={castShadows} />
          <mesh geometry={geo.counterweight} material={mats.secondHand} position={[0, -0.26, 0]} />
          <mesh geometry={geo.hub} material={mats.secondHand} scale={[0.6, 0.6, 0.5]} />
        </group>
      </group>

      {/* CRISTAL */}
      <group ref={reg('crystal')} name="crystal">
        <mesh geometry={geo.crystal} material={mats.crystal} renderOrder={10} />
      </group>

      {/* MOVIMENTO */}
      <group ref={reg('movement-plate')} name="movement-plate">
        <mesh geometry={geo.plate} material={mats.plate} position={[0, 0, -0.05]} />
      </group>
      <group ref={reg('movement-train')} name="movement-train" position={[0, 0, 0]}>
        <group position={[-0.5, 0.55, -0.155]}>
          <mesh geometry={geo.barrel} material={mats.brass} ref={(el) => (wheelRefs.current[4] = el)} />
        </group>
        {(
          [
            [geo.centerWheel, 0.12, 0.0],
            [geo.thirdWheel, 0.72, 0.42],
            [geo.fourthWheel, 0.78, -0.34],
          ] as const
        ).map(([g, x, y], i) => (
          <group key={i} position={[x, y, -0.15]}>
            <mesh geometry={g} material={mats.brass} ref={(el) => (wheelRefs.current[i] = el)} />
            <mesh geometry={geo.pinion} material={mats.plate} />
          </group>
        ))}
        <group position={[0.3, -0.82, -0.15]}>
          <mesh geometry={geo.escapeWheel} material={mats.plate} ref={(el) => (wheelRefs.current[3] = el)} />
        </group>
      </group>
      <group ref={reg('movement-balance')} name="movement-balance">
        <group position={[-0.62, -0.6, -0.17]}>
          <group ref={balanceRef}>
            <mesh geometry={geo.balanceRim} material={mats.brass} />
            {[0, Math.PI / 3, (2 * Math.PI) / 3].map((r) => (
              <mesh key={r} geometry={geo.balanceArm} material={mats.brass} rotation={[0, 0, r]} />
            ))}
          </group>
          <mesh geometry={geo.hairspring} material={mats.blued} position={[0, 0, -0.03]} />
        </group>
      </group>
      <group ref={reg('movement-bridges')} name="movement-bridges">
        <mesh geometry={geo.bridgeLong} material={mats.bridge} position={[0.25, 0.25, -0.24]} rotation={[0, 0, -0.55]} />
        <mesh geometry={geo.bridgeShort} material={mats.bridge} position={[-0.55, 0.62, -0.24]} rotation={[0, 0, 0.35]} />
        <mesh geometry={geo.balanceCock} material={mats.bridge} position={[-0.98, -0.82, -0.24]} rotation={[0, 0, 0.55]} />
        {(
          [
            [0.12, 0.0],
            [0.72, 0.42],
            [0.78, -0.34],
            [0.3, -0.82],
            [-0.62, -0.6],
          ] as const
        ).map(([x, y], i) => (
          <mesh key={i} geometry={geo.jewel} material={mats.jewel} position={[x, y, -0.27]} />
        ))}
        {(
          [
            [-0.3, 0.95],
            [1.0, -0.35],
            [-1.25, -0.95],
          ] as const
        ).map(([x, y], i) => (
          <mesh key={i} geometry={geo.screw} material={mats.blued} position={[x, y, -0.27]} />
        ))}
      </group>
      <group ref={reg('movement-rotor')} name="movement-rotor">
        <group ref={rotorRef} position={[0, 0, -0.36]}>
          <mesh geometry={geo.rotor} material={mats.rotor} />
          <mesh geometry={geo.rotorArmGeo} material={mats.rotor} />
          <mesh geometry={geo.screw} material={mats.steel} position={[0, 0, -0.035]} scale={[2.2, 2.2, 2]} />
        </group>
      </group>

      {/* FUNDO com janela de safira */}
      <group ref={reg('caseback')} name="caseback">
        <mesh geometry={geo.caseback} material={mats.steelBrushed} {...shadow} />
        <mesh geometry={geo.backWindow} material={mats.sapphireBack} position={[0, 0, -0.565]} renderOrder={10} />
      </group>

      {/* PULSEIRA */}
      <group ref={reg('strap-top')} name="strap-top">
        {strap(1)}
      </group>
      <group ref={reg('strap-bottom')} name="strap-bottom">
        {strap(-1)}
      </group>
    </group>
  )
}
