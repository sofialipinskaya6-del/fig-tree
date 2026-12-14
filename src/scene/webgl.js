// Можно ли рисовать 3D: нужен WebGL. В тестах (jsdom) и в браузерах без WebGL
// показываются запасные рисунки (FigTreeSvg, градиент неба).
let cached

export function canUseWebGL() {
  if (cached !== undefined) return cached
  cached = false
  if (typeof window === 'undefined' || /jsdom/i.test(navigator.userAgent)) return cached
  try {
    const canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl')
    cached = Boolean(gl)
    gl?.getExtension('WEBGL_lose_context')?.loseContext()
  } catch {
    cached = false
  }
  return cached
}
