// Общие приёмы «графики как в старой игре» (DESIGN.md: retro-3d):
// низкополигональные фигуры с плоским освещением, грани чуть разного цвета («текстура»),
// сцена рисуется в маленьком разрешении и растягивается крупными пикселями (image-rendering: pixelated).
import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'

/** Размер «пикселя» сцены в CSS-пикселях. */
export const PIXEL = 3

/** Цвет #rrggbb как есть (sRGB) — для своих шейдеров, где нет перевода цветов. */
export function srgb(hex) {
  const n = parseInt(hex.replace('#', ''), 16)
  return new THREE.Vector3(((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255)
}

/**
 * Красит каждую грань своим оттенком базового цвета: так плоские грани выглядят
 * как пиксельная текстура. Возвращает неиндексированную геометрию с атрибутом color.
 */
export function paintFaces(geometry, color, rnd, { hue = 0.02, light = 0.08 } = {}) {
  const g = geometry.index ? geometry.toNonIndexed() : geometry
  const base = new THREE.Color(color)
  const tmp = new THREE.Color()
  const count = g.attributes.position.count
  const colors = new Float32Array(count * 3)
  for (let i = 0; i < count; i += 3) {
    tmp.copy(base).offsetHSL((rnd() - 0.5) * hue, 0, (rnd() - 0.5) * light)
    for (let j = 0; j < 3 && i + j < count; j++) colors.set([tmp.r, tmp.g, tmp.b], (i + j) * 3)
  }
  g.setAttribute('color', new THREE.BufferAttribute(colors, 3))
  if (g.attributes.uv) g.deleteAttribute('uv')
  g.computeVertexNormals()
  return g
}

/** Сдвигает, поворачивает и масштабирует геометрию на месте. */
export function place(geometry, { x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1, rx = 0, ry = 0, rz = 0 }) {
  const m = new THREE.Matrix4().compose(
    new THREE.Vector3(x, y, z),
    new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)),
    new THREE.Vector3(sx, sy, sz),
  )
  geometry.applyMatrix4(m)
  return geometry
}

/** Склеивает много геометрий в одну (один вызов отрисовки). */
export function merge(list) {
  return mergeGeometries(list, false)
}

/** Плоско освещённый материал с цветами граней. */
export function flatMaterial(extra = {}) {
  return new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, ...extra })
}

/**
 * WebGL-рендерер в низком разрешении. resize(w, h) — размер в CSS-пикселях;
 * холст растягивается стилями на всю область.
 */
export function createPixelRenderer(canvas, { pixel = PIXEL, alpha = false } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha, powerPreference: 'low-power' })
  renderer.setPixelRatio(1)
  return {
    renderer,
    resize(width, height) {
      const w = Math.max(1, Math.round(width / pixel))
      const h = Math.max(1, Math.round(height / pixel))
      renderer.setSize(w, h, false)
      return { w, h }
    },
  }
}

/** Освобождает геометрии и материалы сцены и сам рендерер. */
export function disposeScene(scene, renderer) {
  scene.traverse((obj) => {
    obj.geometry?.dispose()
    const mats = Array.isArray(obj.material) ? obj.material : obj.material ? [obj.material] : []
    mats.forEach((m) => m.dispose())
  })
  renderer.dispose()
}

/** Пользователь просит меньше движения (системная настройка). */
export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
}
