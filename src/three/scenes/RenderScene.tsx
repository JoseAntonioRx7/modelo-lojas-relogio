import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ProceduralWatch, type WatchDriver } from '../models/ProceduralWatch'
import { StudioLighting } from './StudioLighting'
import type { WatchVariantId } from '../models/variants'

export type RenderView = 'hero' | 'front' | 'side' | 'back' | 'exploded' | 'macro'

/** Enquadramentos dos renders estáticos (imagens do catálogo e fallback sem WebGL). */
const VIEWS: Record<RenderView, { cam: [number, number, number]; tgt: [number, number, number]; rot: [number, number, number]; explode: number; light: number }> = {
  hero: { cam: [0, 0.1, 14.5], tgt: [0, 0, 0], rot: [-0.42, -0.62, 0.18], explode: 0, light: 0 },
  front: { cam: [0, 0, 15], tgt: [0, 0, 0], rot: [-0.05, -0.06, 0], explode: 0, light: 0.5 },
  side: { cam: [0.4, 0.2, 6.8], tgt: [0.45, 0.1, 0], rot: [-0.22, -1.05, 0.05], explode: 0, light: -0.7 },
  back: { cam: [0, 0, 13.5], tgt: [0, 0, 0], rot: [-0.18, Math.PI - 0.42, 0], explode: 0, light: 2.5 },
  exploded: { cam: [0, 0.3, 21], tgt: [0, 0, 0], rot: [-0.62, -0.95, 0.14], explode: 1, light: 0.25 },
  macro: { cam: [-0.2, -0.4, 4.2], tgt: [-0.25, -0.3, 0], rot: [-0.1, Math.PI - 0.25, 0], explode: 0, light: 1.0 },
}

function Rig({ view, children }: React.PropsWithChildren<{ view: RenderView }>) {
  const { camera, scene } = useThree()
  const key = useRef<THREE.DirectionalLight>(null)
  const frames = useRef(0)
  const cfg = VIEWS[view]
  useEffect(() => {
    camera.position.set(...cfg.cam)
    camera.lookAt(new THREE.Vector3(...cfg.tgt))
    scene.environmentRotation.y = cfg.light
    if (key.current) {
      const a = cfg.light - 0.6
      key.current.position.set(Math.sin(a) * 7, 4, Math.cos(a) * 7)
    }
  }, [camera, scene, cfg])
  useFrame(() => {
    frames.current++
    if (frames.current === 30) (window as unknown as { __renderReady?: boolean }).__renderReady = true
  })
  return (
    <>
      <StudioLighting ref={key} />
      <group rotation={cfg.rot}>{children}</group>
    </>
  )
}

export default function RenderScene({ variant, view }: { variant: WatchVariantId; view: RenderView }) {
  const driver = useRef<WatchDriver>({ explode: VIEWS[view].explode, rotorSpin: 0.6 })
  return (
    <Canvas
      shadows
      dpr={1}
      camera={{ fov: 30 }}
      gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping
        gl.toneMappingExposure = 1.15
        gl.setClearColor(0x000000, 0)
      }}
    >
      <Rig view={view}>
        <ProceduralWatch variant={variant} quality="high" driver={driver.current} timeMode="static" />
      </Rig>
    </Canvas>
  )
}
