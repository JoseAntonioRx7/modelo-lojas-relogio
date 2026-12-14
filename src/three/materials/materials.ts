import * as THREE from 'three'
import type { WatchVariant } from '../models/variants'
import { createDialTexture, createStripesTexture, createTachymeterTexture } from './dialTextures'

export type Quality = 'high' | 'low'

/** Cria todos os materiais PBR de uma variante. Chame `dispose()` ao desmontar. */
export function createWatchMaterials(v: WatchVariant, quality: Quality) {
  const texSize = quality === 'high' ? 2048 : 1024
  const dialMap = createDialTexture(v, texSize)
  const stripes = createStripesTexture(quality === 'high' ? 512 : 256)
  const tachy = v.bezel === 'tachymeter' ? createTachymeterTexture(1.7 / 1.96, texSize) : null

  const steel = new THREE.MeshPhysicalMaterial({
    color: v.caseColor,
    metalness: 1,
    roughness: v.caseRoughness,
    clearcoat: 0.3,
    clearcoatRoughness: 0.1,
    envMapIntensity: 1.25,
  })
  const steelBrushed = new THREE.MeshPhysicalMaterial({
    color: v.caseColor,
    metalness: 1,
    roughness: 0.26,
    envMapIntensity: 1.1,
  })
  const bracelet = new THREE.MeshPhysicalMaterial({
    color: v.strapColor,
    metalness: 1,
    roughness: 0.24,
    envMapIntensity: 1.1,
  })
  const braceletPolished = new THREE.MeshPhysicalMaterial({
    color: v.strapColor,
    metalness: 1,
    roughness: 0.12,
    envMapIntensity: 1.3,
  })
  const leather = new THREE.MeshPhysicalMaterial({
    color: v.strapColor,
    metalness: 0,
    roughness: 0.68,
    sheen: 0.6,
    sheenRoughness: 0.6,
    sheenColor: new THREE.Color('#6b4a36'),
  })
  const dial = new THREE.MeshPhysicalMaterial({
    map: dialMap,
    metalness: v.dial.style === 'cream' ? 0.05 : 0.2,
    roughness: v.dial.style === 'cream' ? 0.6 : 0.4,
    clearcoat: v.dial.style === 'cream' ? 0.2 : 0.7,
    clearcoatRoughness: 0.25,
    envMapIntensity: 0.9,
  })
  const dialEdge = new THREE.MeshStandardMaterial({ color: v.dial.base, metalness: 0.3, roughness: 0.5 })
  const rehaut = new THREE.MeshStandardMaterial({ color: '#2b2d31', metalness: 0.8, roughness: 0.35 })
  const index = new THREE.MeshPhysicalMaterial({
    color: v.indexColor,
    metalness: 1,
    roughness: 0.14,
    envMapIntensity: 1.4,
  })
  const hands = new THREE.MeshPhysicalMaterial({
    color: v.hands.color,
    metalness: 1,
    roughness: v.hands.style === 'leaf' ? 0.22 : 0.12,
    envMapIntensity: 1.4,
  })
  const secondHand = new THREE.MeshPhysicalMaterial({
    color: v.secondHandColor,
    metalness: 1,
    roughness: 0.2,
  })
  const lume = new THREE.MeshStandardMaterial({
    color: '#eaf0e4',
    roughness: 0.55,
    emissive: new THREE.Color('#9ec9a8'),
    emissiveIntensity: 0.08,
  })
  const crystal = new THREE.MeshPhysicalMaterial({
    color: '#ffffff',
    metalness: 0,
    roughness: 0.02,
    transparent: true,
    opacity: 0.12,
    clearcoat: 1,
    clearcoatRoughness: 0,
    envMapIntensity: 2.2,
    depthWrite: false,
    side: THREE.DoubleSide,
  })
  const sapphireBack = crystal.clone()
  sapphireBack.opacity = 0.08

  const plate = new THREE.MeshPhysicalMaterial({ color: '#7d8187', metalness: 1, roughness: 0.55, envMapIntensity: 0.8 })
  const bridge = new THREE.MeshPhysicalMaterial({ map: stripes, metalness: 1, roughness: 0.32, envMapIntensity: 0.9 })
  const brass = new THREE.MeshPhysicalMaterial({ color: '#c79a5b', metalness: 1, roughness: 0.26, envMapIntensity: 1.2 })
  const rotor = new THREE.MeshPhysicalMaterial({
    map: stripes,
    color: '#e8d6b0',
    metalness: 1,
    roughness: 0.25,
    envMapIntensity: 0.9,
  })
  const jewel = new THREE.MeshPhysicalMaterial({
    color: '#8e0f2e',
    metalness: 0,
    roughness: 0.06,
    clearcoat: 1,
    emissive: new THREE.Color('#3a0010'),
    emissiveIntensity: 0.4,
  })
  const blued = new THREE.MeshPhysicalMaterial({ color: '#1f3a6e', metalness: 1, roughness: 0.2 })
  const bezelInsert = tachy
    ? new THREE.MeshPhysicalMaterial({ map: tachy, metalness: 0.1, roughness: 0.3, clearcoat: 0.8 })
    : null

  const all = {
    steel,
    steelBrushed,
    bracelet,
    braceletPolished,
    leather,
    dial,
    dialEdge,
    rehaut,
    index,
    hands,
    secondHand,
    lume,
    crystal,
    sapphireBack,
    plate,
    bridge,
    brass,
    rotor,
    jewel,
    blued,
    bezelInsert,
  }

  return {
    ...all,
    dispose() {
      Object.values(all).forEach((m) => m?.dispose())
      dialMap.dispose()
      stripes.dispose()
      tachy?.dispose()
    },
  }
}

export type WatchMaterials = ReturnType<typeof createWatchMaterials>
