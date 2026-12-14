import * as THREE from 'three'
import type { WatchVariant } from '../models/variants'

const SERIF = '"Cormorant Garamond", "Times New Roman", serif'
const SANS = 'Jost, "Helvetica Neue", Arial, sans-serif'

function makeCanvas(size: number) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Canvas 2D indisponível')
  return { canvas, ctx }
}

function finish(canvas: HTMLCanvasElement, anisotropy = 8) {
  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = anisotropy
  tex.generateMipmaps = true
  tex.minFilter = THREE.LinearMipmapLinearFilter
  return tex
}

/** Mostrador desenhado em canvas: acabamento, minuteria, textos e janela de data. */
export function drawDial(ctx: CanvasRenderingContext2D, size: number, v: WatchVariant) {
  const C = size / 2
  const R = size / 2
  const d = v.dial
  ctx.clearRect(0, 0, size, size)

  // Base com gradiente radial
  const g = ctx.createRadialGradient(C, C, 0, C, C, R)
  g.addColorStop(0, d.center)
  g.addColorStop(1, d.base)
  ctx.fillStyle = g
  ctx.fillRect(0, 0, size, size)

  // Acabamento raiado (sunburst) ou granulado sutil
  if (d.style === 'sunburst' || d.style === 'chrono') {
    ctx.save()
    ctx.translate(C, C)
    const rays = 720
    for (let i = 0; i < rays; i++) {
      const a = (i / rays) * Math.PI * 2
      const light = (Math.cos(a * 2 + 0.6) + 1) / 2
      ctx.strokeStyle = `rgba(255,255,255,${0.018 + light * (d.style === 'chrono' ? 0.035 : 0.06)})`
      ctx.lineWidth = size / 900
      ctx.beginPath()
      ctx.moveTo(0, 0)
      ctx.lineTo(Math.cos(a) * R, Math.sin(a) * R)
      ctx.stroke()
    }
    ctx.restore()
  } else {
    const img = ctx.getImageData(0, 0, size, size)
    for (let i = 0; i < img.data.length; i += 4) {
      const n = (Math.random() - 0.5) * 7
      img.data[i] += n
      img.data[i + 1] += n
      img.data[i + 2] += n
    }
    ctx.putImageData(img, 0, 0)
  }

  // Minuteria
  ctx.save()
  ctx.translate(C, C)
  for (let i = 0; i < 60; i++) {
    const major = i % 5 === 0
    const a = (i / 60) * Math.PI * 2
    const r1 = R * 0.925
    const r0 = R * (major ? 0.885 : 0.9)
    ctx.strokeStyle = d.print
    ctx.globalAlpha = major ? 0.95 : 0.6
    ctx.lineWidth = size * (major ? 0.0035 : 0.0018)
    ctx.beginPath()
    ctx.moveTo(Math.sin(a) * r0, -Math.cos(a) * r0)
    ctx.lineTo(Math.sin(a) * r1, -Math.cos(a) * r1)
    ctx.stroke()
  }
  ctx.globalAlpha = 1
  ctx.restore()

  // Subdiais do cronógrafo (3, 6 e 9 horas) com azuragem concêntrica
  if (d.style === 'chrono') {
    const subs: [number, number][] = [
      [C + R * 0.48, C],
      [C, C + R * 0.48],
      [C - R * 0.48, C],
    ]
    subs.forEach(([x, y]) => {
      const sr = R * 0.2
      ctx.fillStyle = '#0a0b0d'
      ctx.beginPath()
      ctx.arc(x, y, sr, 0, Math.PI * 2)
      ctx.fill()
      for (let k = 0; k < 18; k++) {
        ctx.strokeStyle = `rgba(255,255,255,${0.03 + (k % 2) * 0.02})`
        ctx.lineWidth = size * 0.0012
        ctx.beginPath()
        ctx.arc(x, y, sr * (k / 18), 0, Math.PI * 2)
        ctx.stroke()
      }
      for (let i = 0; i < 30; i++) {
        const a = (i / 30) * Math.PI * 2
        const major = i % 5 === 0
        ctx.strokeStyle = d.print
        ctx.globalAlpha = major ? 0.9 : 0.45
        ctx.lineWidth = size * 0.0016
        ctx.beginPath()
        ctx.moveTo(x + Math.sin(a) * sr * (major ? 0.78 : 0.86), y - Math.cos(a) * sr * (major ? 0.78 : 0.86))
        ctx.lineTo(x + Math.sin(a) * sr * 0.95, y - Math.cos(a) * sr * 0.95)
        ctx.stroke()
      }
      ctx.globalAlpha = 1
      ctx.strokeStyle = 'rgba(255,255,255,0.18)'
      ctx.lineWidth = size * 0.002
      ctx.beginPath()
      ctx.arc(x, y, sr, 0, Math.PI * 2)
      ctx.stroke()
    })
  }

  // Marca e legenda
  ctx.fillStyle = d.print
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  const brandY = d.style === 'chrono' ? C - R * 0.36 : C - R * 0.42
  ctx.font = `500 ${Math.round(size * 0.052)}px ${SERIF}`
  // letter-spacing manual para máxima compatibilidade
  spaced(ctx, d.brand, C, brandY, size * 0.014)
  ctx.font = `400 ${Math.round(size * 0.018)}px ${SANS}`
  ctx.globalAlpha = 0.7
  spaced(ctx, 'RELÓGIOS', C, brandY + size * 0.038, size * 0.008)
  ctx.globalAlpha = 1

  ctx.fillStyle = d.accent
  ctx.font = `500 ${Math.round(size * 0.02)}px ${SANS}`
  const capY = d.style === 'chrono' ? C + R * 0.24 : C + R * 0.4
  if (d.style !== 'chrono') spaced(ctx, d.caption, C, capY, size * 0.009)
  ctx.fillStyle = d.print
  ctx.globalAlpha = 0.55
  ctx.font = `400 ${Math.round(size * 0.0135)}px ${SANS}`
  spaced(ctx, 'WEBSITE MODELO', C, d.style === 'chrono' ? C + R * 0.74 : capY + size * 0.03, size * 0.006)
  ctx.globalAlpha = 1

  // Janela de data às 3 horas
  if (d.date) {
    const w = size * 0.07
    const h = size * 0.05
    const x = C + R * 0.66
    ctx.fillStyle = '#05060a'
    ctx.fillRect(x - w / 2 - size * 0.004, C - h / 2 - size * 0.004, w + size * 0.008, h + size * 0.008)
    ctx.fillStyle = '#efece6'
    ctx.fillRect(x - w / 2, C - h / 2, w, h)
    ctx.fillStyle = '#111'
    ctx.font = `500 ${Math.round(size * 0.034)}px ${SANS}`
    ctx.fillText(String(new Date().getDate()), x, C + size * 0.002)
  }
}

function spaced(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, spacing: number) {
  const chars = [...text]
  const widths = chars.map((c) => ctx.measureText(c).width)
  const total = widths.reduce((a, b) => a + b, 0) + spacing * (chars.length - 1)
  let cx = x - total / 2
  const align = ctx.textAlign
  ctx.textAlign = 'left'
  chars.forEach((c, i) => {
    ctx.fillText(c, cx, y)
    cx += widths[i] + spacing
  })
  ctx.textAlign = align
}

export function createDialTexture(v: WatchVariant, size = 2048) {
  const { canvas, ctx } = makeCanvas(size)
  drawDial(ctx, size, v)
  const tex = finish(canvas)
  // Redesenha quando as fontes web terminarem de carregar
  if (typeof document !== 'undefined' && 'fonts' in document) {
    document.fonts.ready.then(() => {
      drawDial(ctx, size, v)
      tex.needsUpdate = true
    })
  }
  return tex
}

/** Inserto de luneta taquimétrica (mapeado em RingGeometry com UV planar). */
export function createTachymeterTexture(innerRatio: number, size = 2048) {
  const { canvas, ctx } = makeCanvas(size)
  const C = size / 2
  const R = size / 2
  ctx.fillStyle = '#0c0d0f'
  ctx.fillRect(0, 0, size, size)
  const mid = R * (innerRatio + (1 - innerRatio) * 0.5)
  ctx.fillStyle = '#e6e3dc'
  ctx.strokeStyle = '#e6e3dc'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.font = `500 ${Math.round(size * 0.032)}px ${SANS}`
  const values = [500, 400, 300, 250, 200, 180, 160, 140, 120, 110, 100, 90, 80, 75, 70, 65, 60]
  values.forEach((val) => {
    const secs = 3600 / val
    const a = (secs / 60) * Math.PI * 2
    ctx.save()
    ctx.translate(C + Math.sin(a) * mid, C - Math.cos(a) * mid)
    ctx.rotate(a)
    ctx.fillText(String(val), 0, 0)
    ctx.restore()
  })
  for (let i = 0; i < 60; i++) {
    const a = (i / 60) * Math.PI * 2
    ctx.globalAlpha = 0.6
    ctx.lineWidth = size * 0.002
    ctx.beginPath()
    ctx.moveTo(C + Math.sin(a) * R * 0.975, C - Math.cos(a) * R * 0.975)
    ctx.lineTo(C + Math.sin(a) * R * 0.995, C - Math.cos(a) * R * 0.995)
    ctx.stroke()
  }
  ctx.globalAlpha = 0.7
  ctx.font = `400 ${Math.round(size * 0.018)}px ${SANS}`
  ctx.save()
  ctx.translate(C, C + mid)
  ctx.fillText('TACHYMÈTRE', 0, 0)
  ctx.restore()
  return finish(canvas)
}

/** Textura de "Côtes de Genève" para pontes e rotor (listras escovadas). */
export function createStripesTexture(size = 512) {
  const { canvas, ctx } = makeCanvas(size)
  ctx.fillStyle = '#8f9399'
  ctx.fillRect(0, 0, size, size)
  const bands = 10
  for (let i = 0; i < bands; i++) {
    const x0 = (i / bands) * size
    const grad = ctx.createLinearGradient(x0, 0, x0 + size / bands, 0)
    grad.addColorStop(0, '#80858b')
    grad.addColorStop(0.5, '#c9ccd0')
    grad.addColorStop(1, '#80858b')
    ctx.fillStyle = grad
    ctx.fillRect(x0, 0, size / bands, size)
  }
  const tex = finish(canvas, 4)
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping
  tex.rotation = Math.PI / 5
  tex.repeat.set(2, 2)
  return tex
}
