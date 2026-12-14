import { gsap } from '../gsap/setup'

/** Estado da câmera e do relógio animado pela timeline (lido a cada frame pela cena 3D). */
export interface FilmState {
  camX: number
  camY: number
  camZ: number
  tgtX: number
  tgtY: number
  tgtZ: number
  rotX: number
  rotY: number
  rotZ: number
  posX: number
  posY: number
  explode: number
  /** Ângulo da luz principal ao redor do relógio (rad). */
  light: number
  /** Luz de preenchimento junto à câmera (0–1), usada para revelar o movimento. */
  fill: number
  /** 0 → 1 na entrada da página (independente do scroll). */
  intro: number
}

type Frame = Omit<FilmState, 'intro'>

const f = (cam: [number, number, number], tgt: [number, number, number], rot: [number, number, number], pos: [number, number], explode = 0, light = 0, fill = 0): Frame => ({
  camX: cam[0], camY: cam[1], camZ: cam[2],
  tgtX: tgt[0], tgtY: tgt[1], tgtZ: tgt[2],
  rotX: rot[0], rotY: rot[1], rotZ: rot[2],
  posX: pos[0], posY: pos[1],
  explode, light, fill,
})

/**
 * Quadros-chave: índice 0 = Hero; 1–6 = capítulos.
 * Ajuste aqui composições, ângulos e enquadramentos sem tocar na cena.
 */
export const KEYFRAMES: Record<'desktop' | 'mobile', Frame[]> = {
  desktop: [
    f([0, 0.2, 10.5], [0, 0, 0], [-0.42, -0.62, 0.18], [1.75, -0.05], 0, 0),
    f([0, 0, 11.5], [0, 0, 0], [-0.06, -0.08, 0], [-1.9, 0], 0, 0.5),
    f([-1.1, 0.3, 6.4], [-1.1, 0.1, 0], [-0.22, -1.05, 0.05], [0, 0], 0, -0.7),
    f([0, 0, 10.5], [0, 0, 0], [-0.18, Math.PI - 0.42, 0], [1.35, 0], 0, 1.6, 1),
    f([0, 0.4, 18], [0, 0, 0], [-0.62, -0.95, 0.14], [1.9, -0.1], 1, -0.55),
    f([0, 0, 11.5], [0, 0, 0], [-0.28, 0.55, -0.05], [-1.8, 0], 0, 0.6),
    f([0, 0.1, 12], [0, 0, 0], [-0.38, 0.6, -0.14], [-2.15, -0.05], 0, 0.2),
  ],
  mobile: [
    f([0, 0, 19], [0, 0, 0], [-0.42, -0.62, 0.18], [0, 1.6], 0, 0),
    f([0, 0, 19], [0, 0, 0], [-0.06, -0.08, 0], [0, 1.5], 0, 0.5),
    f([0.4, 0.9, 9.5], [0.4, 1.0, 0], [-0.22, -1.05, 0.05], [0, 1.0], 0, -0.7),
    f([0, 0, 18], [0, 0, 0], [-0.18, Math.PI - 0.42, 0], [0, 1.5], 0, 1.6, 1),
    f([0, 0, 30], [0, 0, 0], [-0.62, -0.95, 0.14], [0, 2.4], 1, -0.55),
    f([0, 0, 19], [0, 0, 0], [-0.28, 0.55, -0.05], [0, 1.5], 0, 0.6),
    f([0, 0, 21], [0, 0, 0], [-0.38, 0.6, -0.14], [0, 1.9], 0, 0.2),
  ],
}

export const createFilmState = (layout: 'desktop' | 'mobile'): FilmState => ({ ...KEYFRAMES[layout][0], intro: 0 })

/**
 * Monta a timeline do filme: transições entre quadros-chave + entrada/saída dos textos.
 * Cada capítulo ocupa 1 unidade de tempo; o ScrollTrigger mapeia o scroll inteiro da seção.
 */
export function buildFilmTimeline(opts: {
  state: FilmState
  layout: 'desktop' | 'mobile'
  hero: Element
  panels: Element[]
}) {
  const { state, layout, hero, panels } = opts
  const frames = KEYFRAMES[layout]
  const tl = gsap.timeline({ paused: true, defaults: { ease: 'power2.inOut' } })

  tl.to(hero, { autoAlpha: 0, y: -24, duration: 0.35, ease: 'power1.in' }, 0.05)

  for (let i = 1; i < frames.length; i++) {
    const at = i - 1
    tl.to(state, { ...frames[i], duration: 1 }, at)
    const panel = panels[i - 1]
    if (!panel) continue
    tl.fromTo(panel, { autoAlpha: 0, y: 28 }, { autoAlpha: 1, y: 0, duration: 0.3, ease: 'power2.out' }, at + 0.62)
    if (i < frames.length - 1) tl.to(panel, { autoAlpha: 0, y: -20, duration: 0.25, ease: 'power1.in' }, at + 1.5)
  }
  // Pequena pausa no final para a apresentação final respirar
  tl.to({}, { duration: 0.5 })
  return tl
}
