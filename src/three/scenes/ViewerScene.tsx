import { useRef } from 'react'
import * as THREE from 'three'
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { ProceduralWatch, type WatchDriver } from '../models/ProceduralWatch'
import { StudioLighting } from './StudioLighting'
import type { WatchVariantId } from '../models/variants'
import type { Quality } from '../materials/materials'

export interface ViewerSceneProps {
  variant: WatchVariantId
  quality: Quality
  reducedMotion: boolean
  onReady?: () => void
}

/** Visualizador interativo do produto: arrastar para girar, sem zoom de página. */
export default function ViewerScene({ variant, quality, reducedMotion, onReady }: ViewerSceneProps) {
  const driver = useRef<WatchDriver>({ explode: 0, rotorSpin: 0 })
  const high = quality === 'high'
  return (
    <Canvas
      dpr={high ? [1, 2] : [1, 1.5]}
      shadows={high}
      camera={{ fov: 30, position: [3.6, 2.4, 14.5] }}
      gl={{ antialias: true, alpha: true }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping
        gl.toneMappingExposure = 1.15
        onReady?.()
      }}
    >
      <StudioLighting shadows={high} />
      <group rotation={[-0.25, -0.35, 0.08]}>
        <ProceduralWatch variant={variant} quality={quality} driver={driver.current} castShadows={high} />
      </group>
      <OrbitControls
        enablePan={false}
        enableZoom
        minDistance={8}
        maxDistance={20}
        autoRotate={!reducedMotion}
        autoRotateSpeed={0.6}
        enableDamping
        dampingFactor={0.08}
      />
    </Canvas>
  )
}
