// Лес на закате в стиле ретро-3D (DESIGN.md: forest). Сцена строится один раз;
// медленно плывут облака и чуть покачивается камера (кроме «уменьшить движение»).
import * as THREE from 'three'
import { seeded } from '../lib/random.js'
import {
  createPixelRenderer, disposeScene, flatMaterial, merge, paintFaces, place, prefersReducedMotion, srgb,
} from './lowpoly.js'

// Цвета сцены — по DESIGN.md (sunset-*, forest-*). В шейдер неба — как есть (sRGB).
export const SUNSET = {
  zenith: '#2b2a78',
  high: '#5a3f9e',
  pink: '#e0567a',
  orange: '#ff7a3c',
  horizon: '#ffb347',
  sun: '#ffe066',
  fog: '#f29a6c',
  clouds: ['#ff8f6b', '#ff6f7d', '#f6b37f', '#d9607e'],
  grass: ['#7fa03a', '#8fae45', '#6c9236'],
  path: '#a07a52',
  hills: '#7d5f86',
  foliage: { poplar: '#4f8a32', pine: '#2f6a3c', round: '#79a63a' },
  trunk: '#5a3b26',
}

const SUN_DIR = new THREE.Vector3(-0.42, 0.13, -1).normalize()

function sky() {
  const material = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    uniforms: {
      zenith: { value: srgb(SUNSET.zenith) },
      high: { value: srgb(SUNSET.high) },
      pink: { value: srgb(SUNSET.pink) },
      orange: { value: srgb(SUNSET.orange) },
      horizon: { value: srgb(SUNSET.horizon) },
      sun: { value: srgb(SUNSET.sun) },
      sunDir: { value: SUN_DIR },
    },
    vertexShader: `
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: `
      uniform vec3 zenith, high, pink, orange, horizon, sun, sunDir;
      varying vec3 vDir;
      void main() {
        float h = clamp(vDir.y, 0.0, 1.0);
        vec3 c = mix(horizon, orange, smoothstep(0.0, 0.06, h));
        c = mix(c, pink, smoothstep(0.05, 0.16, h));
        c = mix(c, high, smoothstep(0.14, 0.34, h));
        c = mix(c, zenith, smoothstep(0.32, 0.75, h));
        float glow = pow(max(dot(normalize(vDir), sunDir), 0.0), 12.0);
        c = mix(c, sun, glow * 0.55);
        gl_FragColor = vec4(c, 1.0);
      }`,
  })
  return new THREE.Mesh(new THREE.SphereGeometry(600, 32, 16), material)
}

function sunDisc() {
  const group = new THREE.Group()
  const disc = new THREE.Mesh(
    new THREE.CircleGeometry(22, 12),
    new THREE.MeshBasicMaterial({ color: SUNSET.sun, fog: false }),
  )
  const halo = new THREE.Mesh(
    new THREE.CircleGeometry(36, 12),
    new THREE.MeshBasicMaterial({ color: SUNSET.horizon, fog: false, transparent: true, opacity: 0.35, depthWrite: false }),
  )
  halo.position.z = -1
  group.add(halo, disc)
  group.position.copy(SUN_DIR).multiplyScalar(520)
  group.lookAt(0, 0, 0)
  return group
}

function clouds(rnd) {
  const group = new THREE.Group()
  for (let i = 0; i < 14; i++) {
    const parts = []
    const color = SUNSET.clouds[i % SUNSET.clouds.length]
    const n = 3 + Math.floor(rnd() * 3)
    for (let k = 0; k < n; k++) {
      parts.push(
        paintFaces(
          place(new THREE.IcosahedronGeometry(1, 0), {
            x: (k - n / 2) * 14 + rnd() * 8, y: rnd() * 5, sx: 14 + rnd() * 10, sy: 3 + rnd() * 3, sz: 6,
          }),
          color, rnd, { light: 0.12 },
        ),
      )
    }
    const cloud = new THREE.Mesh(merge(parts), new THREE.MeshBasicMaterial({ vertexColors: true, fog: false }))
    const angle = -Math.PI / 2 + (rnd() - 0.5) * 2.4
    const dist = 420 + rnd() * 60
    cloud.position.set(Math.cos(angle) * dist, 70 + rnd() * 150, Math.sin(angle) * dist)
    cloud.lookAt(0, cloud.position.y, 0)
    group.add(cloud)
  }
  return group
}

function ground(rnd) {
  const g = new THREE.PlaneGeometry(900, 900, 70, 70)
  g.rotateX(-Math.PI / 2)
  const pos = g.attributes.position
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i)
    const z = pos.getZ(i)
    const far = Math.min(1, Math.max(0, (-z - 40) / 200))
    pos.setY(i, (rnd() - 0.5) * 0.8 + far * Math.sin(x * 0.03) * 4)
  }
  const flat = g.toNonIndexed()
  const p = flat.attributes.position
  const colors = new Float32Array(p.count * 3)
  const tmp = new THREE.Color()
  for (let i = 0; i < p.count; i += 3) {
    const cx = (p.getX(i) + p.getX(i + 1) + p.getX(i + 2)) / 3
    const cz = (p.getZ(i) + p.getZ(i + 1) + p.getZ(i + 2)) / 3
    // Тропинка от зрителя к дереву.
    const onPath = cz > -30 && cz < 26 && Math.abs(cx - Math.sin(cz * 0.08) * 1.5) < 1.6 + (cz + 30) * 0.025
    tmp.set(onPath ? SUNSET.path : SUNSET.grass[Math.floor(rnd() * 3)]).offsetHSL(0, 0, (rnd() - 0.5) * 0.06)
    for (let j = 0; j < 3; j++) colors.set([tmp.r, tmp.g, tmp.b], (i + j) * 3)
  }
  flat.setAttribute('color', new THREE.BufferAttribute(colors, 3))
  flat.deleteAttribute('uv')
  flat.computeVertexNormals()
  return new THREE.Mesh(flat, flatMaterial())
}

function hills(rnd) {
  const parts = []
  for (let i = 0; i < 26; i++) {
    const angle = -Math.PI / 2 + (i / 25 - 0.5) * 2.6
    const dist = 300 + rnd() * 60
    parts.push(
      paintFaces(
        place(new THREE.IcosahedronGeometry(1, 1), {
          x: Math.cos(angle) * dist, y: -4, z: Math.sin(angle) * dist,
          sx: 40 + rnd() * 40, sy: 18 + rnd() * 26, sz: 30,
        }),
        SUNSET.hills, rnd, { light: 0.1 },
      ),
    )
  }
  return new THREE.Mesh(merge(parts), flatMaterial())
}

// Деревья: тополь (высокий овал), ель (три конуса), круглое лиственное.
function tree(kind, x, z, s, rnd, foliage, trunks) {
  const trunkH = kind === 'pine' ? 1.6 * s : 2.6 * s
  trunks.push(paintFaces(place(new THREE.CylinderGeometry(0.22 * s, 0.32 * s, trunkH, 5), { x, y: trunkH / 2, z }), SUNSET.trunk, rnd))
  if (kind === 'poplar') {
    foliage.push(paintFaces(place(new THREE.IcosahedronGeometry(1, 1), {
      x, y: trunkH + 4.2 * s, z, sx: 1.5 * s, sy: 5 * s, sz: 1.5 * s, ry: rnd() * 3,
    }), SUNSET.foliage.poplar, rnd))
  } else if (kind === 'pine') {
    for (let k = 0; k < 3; k++) {
      foliage.push(paintFaces(place(new THREE.ConeGeometry((2.2 - k * 0.55) * s, 2.8 * s, 6), {
        x, y: trunkH + (1.2 + k * 1.7) * s, z, ry: rnd() * 3,
      }), SUNSET.foliage.pine, rnd))
    }
  } else {
    foliage.push(paintFaces(place(new THREE.IcosahedronGeometry(1, 1), {
      x, y: trunkH + 2.2 * s, z, sx: 3 * s, sy: 2.6 * s, sz: 3 * s, ry: rnd() * 3,
    }), SUNSET.foliage.round, rnd, { light: 0.14 }))
  }
}

function forest(rnd) {
  const foliage = []
  const trunks = []
  const kinds = ['poplar', 'pine', 'round', 'pine', 'round']
  // Дальний и средний лес.
  for (let i = 0; i < 260; i++) {
    const z = -30 - rnd() * 190
    const spread = 25 + -z * 0.9
    const x = (rnd() - 0.5) * 2 * spread
    if (Math.abs(x) < 16 && z > -60) continue // поляна за фиговым деревом
    tree(kinds[Math.floor(rnd() * kinds.length)], x, z, 1 + rnd() * 0.8, rnd, foliage, trunks)
  }
  // Ближние деревья по краям — как рамка.
  for (const side of [-1, 1]) {
    for (let i = 0; i < 4; i++) {
      const x = side * (19 + i * 5 + rnd() * 3)
      const z = -4 - i * 8 - rnd() * 4
      tree(i % 2 ? 'round' : 'poplar', x, z, 1.2 + rnd() * 0.4, rnd, foliage, trunks)
    }
  }
  const group = new THREE.Group()
  group.add(new THREE.Mesh(merge(foliage), flatMaterial()), new THREE.Mesh(merge(trunks), flatMaterial()))
  return group
}

/** Строит сцену без рендерера (используется и в тестах). */
export function buildForestScene() {
  const rnd = seeded(2026)
  const scene = new THREE.Scene()
  scene.fog = new THREE.Fog(SUNSET.fog, 90, 400)
  scene.add(sky(), sunDisc())
  const cloudGroup = clouds(rnd)
  scene.add(cloudGroup, ground(rnd), hills(rnd), forest(rnd))
  scene.add(new THREE.HemisphereLight('#ffd0a8', '#3a2a55', 1.8))
  const light = new THREE.DirectionalLight('#ffb46a', 3)
  light.position.set(-50, 30, 60)
  scene.add(light)
  return { scene, clouds: cloudGroup }
}

/** Запускает лес на холсте. Возвращает dispose(). */
export function createForestScene(canvas) {
  const { renderer, resize } = createPixelRenderer(canvas, { pixel: 4 })
  const { scene, clouds: cloudGroup } = buildForestScene()
  const camera = new THREE.PerspectiveCamera(50, 1, 0.5, 1400)
  const still = prefersReducedMotion()

  function aim(t) {
    const sway = still ? 0 : Math.sin(t * 0.00012) * 0.8
    camera.position.set(sway, 4.2, 30)
    camera.lookAt(sway * 0.4, 9, -60)
  }

  function size() {
    const rect = canvas.getBoundingClientRect()
    resize(rect.width, rect.height)
    camera.aspect = rect.width / Math.max(1, rect.height)
    camera.updateProjectionMatrix()
  }

  size()
  aim(0)
  renderer.render(scene, camera)

  let frame = 0
  let last = 0
  function tick(t) {
    frame = requestAnimationFrame(tick)
    if (document.hidden || t - last < 50) return
    last = t
    cloudGroup.rotation.y = Math.sin(t * 0.00003) * 0.06 // облака медленно плывут
    aim(t)
    renderer.render(scene, camera)
  }
  if (!still) frame = requestAnimationFrame(tick)

  const observer = new ResizeObserver(() => {
    size()
    aim(performance.now())
    renderer.render(scene, camera)
  })
  observer.observe(canvas)

  return {
    dispose() {
      cancelAnimationFrame(frame)
      observer.disconnect()
      disposeScene(scene, renderer)
    },
  }
}
