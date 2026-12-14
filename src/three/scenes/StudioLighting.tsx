import { forwardRef } from 'react'
import * as THREE from 'three'
import { Environment, Lightformer } from '@react-three/drei'

/**
 * Iluminação de estúdio: softboxes (Lightformers) renderizados num mapa de ambiente
 * local — sem HDR externo — mais uma luz direcional para sombras de ponteiros e índices.
 */
export const StudioLighting = forwardRef<THREE.DirectionalLight, { shadows?: boolean; intensity?: number }>(
  function StudioLighting({ shadows = true, intensity = 1 }, keyRef) {
    return (
      <>
        <Environment resolution={256} frames={1}>
          {/* Softbox principal lateral (esquerda) */}
          <Lightformer form="rect" intensity={2.6 * intensity} color="#ffffff" scale={[2.6, 7, 1]} position={[-6, 1.5, 3]} target={[0, 0, 0]} />
          {/* Recorte (rim) à direita */}
          <Lightformer form="rect" intensity={2.4 * intensity} color="#f3f0ea" scale={[0.5, 6, 1]} position={[6, 0.5, -1]} target={[0, 0, 0]} />
          {/* Faixa superior para brilho nas arestas polidas */}
          <Lightformer form="rect" intensity={1.4 * intensity} color="#ffffff" scale={[5, 0.4, 1]} position={[0, 6, 2]} target={[0, 0, 0]} />
          {/* Rebatedor quente (champagne) discreto */}
          <Lightformer form="rect" intensity={0.35 * intensity} color="#c5a46d" scale={[3, 3, 1]} position={[2, -6, 3]} target={[0, 0, 0]} />
          {/* Preenchimento amplo e fraco: gradiente de base nas superfícies polidas */}
          <Lightformer form="rect" intensity={0.22 * intensity} color="#ffffff" scale={[14, 7, 1]} position={[0, 3, 7]} target={[0, 0, 0]} />
          {/* Anel frontal suave para leitura do mostrador */}
          <Lightformer form="ring" intensity={0.12 * intensity} color="#ffffff" scale={2} position={[2, 1, 9]} target={[0, 0, 0]} />
        </Environment>
        <ambientLight intensity={0.06} />
        <directionalLight
          ref={keyRef}
          position={[-4, 4, 6]}
          intensity={0.7 * intensity}
          castShadow={shadows}
          shadow-mapSize={[1024, 1024]}
          shadow-bias={-0.0004}
          shadow-normalBias={0.02}
          shadow-camera-left={-3}
          shadow-camera-right={3}
          shadow-camera-top={3}
          shadow-camera-bottom={-3}
          shadow-camera-near={1}
          shadow-camera-far={20}
        />
      </>
    )
  },
)
