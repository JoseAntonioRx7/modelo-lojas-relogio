import { useRef } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ProceduralWatch, type WatchDriver } from '../models/ProceduralWatch'
import { StudioLighting } from './StudioLighting'
import type { FilmState } from '../../animations/scroll/filmTimeline'
import type { Quality } from '../materials/materials'
import type { WatchVariantId } from '../models/variants'

interface RigProps {
  state: FilmState
  driver: WatchDriver
  pointer: React.RefObject<{ x: number; y: number }>
  shadows: boolean
  onReady?: () => void
}

/** Aplica o estado da timeline à câmera, ao relógio e à luz — com amortecimento por frame. */
function FilmRig({ state, driver, pointer, shadows, onReady, children }: React.PropsWithChildren<RigProps>) {
  const group = useRef<THREE.Group>(null)
  const key = useRef<THREE.DirectionalLight>(null)
  const fill = useRef<THREE.PointLight>(null)
  const { camera, scene } = useThree()
  const cur = useRef({ ...state })
  const target = useRef(new THREE.Vector3())
  const readyFired = useRef(false)

  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05)
    const c = cur.current
    const lambda = 5
    ;(Object.keys(state) as (keyof FilmState)[]).forEach((k) => {
      c[k] = THREE.MathUtils.damp(c[k], state[k], lambda, d)
    })
    const p = pointer.current ?? { x: 0, y: 0 }

    camera.position.set(c.camX, c.camY, c.camZ)
    target.current.set(c.tgtX, c.tgtY, c.tgtZ)
    camera.lookAt(target.current)

    const g = group.current
    if (g) {
      const intro = c.intro
      g.position.set(c.posX, c.posY - (1 - intro) * 0.9, 0)
      g.rotation.set(c.rotX + p.y * 0.08, c.rotY + p.x * 0.12 - (1 - intro) * 0.6, c.rotZ)
      g.scale.setScalar(0.92 + 0.08 * intro)
    }
    scene.environmentRotation.y = c.light
    if (key.current) {
      const a = c.light - 0.6
      key.current.position.set(Math.sin(a) * 7, 4, Math.cos(a) * 7)
      key.current.intensity = 0.7 * c.intro
    }
    if (fill.current) {
      fill.current.position.set(c.camX - 1.5, c.camY + 2, c.camZ - 3)
      fill.current.intensity = c.fill * 0.5 * c.camZ * c.camZ
    }
    driver.explode = c.explode
    driver.rotorSpin = c.rotY * 1.6

    if (!readyFired.current) {
      readyFired.current = true
      onReady?.()
    }
  })

  return (
    <>
      <StudioLighting ref={key} shadows={shadows} />
      <pointLight ref={fill} intensity={0} decay={2} distance={20} color="#fff4e6" />
      <group ref={group}>{children}</group>
    </>
  )
}

export interface FilmSceneProps {
  state: FilmState
  variant: WatchVariantId
  quality: Quality
  active: boolean
  pointer: React.RefObject<{ x: number; y: number }>
  onReady?: () => void
}

/** Canvas do filme de scroll. Carregado sob demanda (code-splitting) pela seção. */
export default function FilmScene({ state, variant, quality, active, pointer, onReady }: FilmSceneProps) {
  const driver = useRef<WatchDriver>({ explode: 0, rotorSpin: 0 })
  const high = quality === 'high'
  return (
    <Canvas
      className="film__canvas"
      frameloop={active ? 'always' : 'never'}
      dpr={high ? [1, 2] : [1, 1.5]}
      shadows={high}
      camera={{ fov: 30, near: 0.1, far: 100, position: [0, 0, 11] }}
      gl={{ antialias: true, powerPreference: 'high-performance', alpha: false }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping
        gl.toneMappingExposure = 1.15
      }}
      aria-hidden="true"
    >
      <color attach="background" args={['#050505']} />
      <FilmRig state={state} driver={driver.current} pointer={pointer} shadows={high} onReady={onReady}>
        <ProceduralWatch variant={variant} quality={quality} driver={driver.current} castShadows={high} />
      </FilmRig>
    </Canvas>
  )
}
