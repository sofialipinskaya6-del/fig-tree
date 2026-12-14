// Фиговое дерево в стиле ретро-3D (DESIGN.md: fig-tree). Камера ортогональная и совпадает
// с координатами рисунка 1000×800 (src/lib/tree.js), поэтому инжиры-ссылки поверх холста
// висят точно на ветках. Дерево не двигается; перерисовка — при смене вида и размера.
import * as THREE from 'three'
import { BRANCHES, VIEW } from '../lib/tree.js'
import { CANOPY_ART, TWIGS } from '../lib/treeArt.js'
import { seeded } from '../lib/random.js'
import { createPixelRenderer, disposeScene, flatMaterial, merge, paintFaces, place } from './lowpoly.js'

export const TREE_COLORS = {
  wood: '#7a5232',
  woodActive: '#9a6a3c',
  leaves: ['#4f8a32', '#6fa443', '#3c7030', '#8cb655'],
  ground: '#7fa03a',
}

/** Прозрачность кроны и листьев по виду: в «По категориям» и «Календаре» крона светлее. */
export const VIEW_OPACITY = {
  all: { canopy: 1, leaves: 1 },
  categories: { canopy: 0.55, leaves: 0.6 },
  calendar: { canopy: 0.4, leaves: 0.35 },
}

// Точка рисунка (x вправо, y вниз) → точка сцены (y вверх).
const v3 = (x, y, z = 0) => new THREE.Vector3(x, -y, z)

/** Трубка вдоль кривой, тоньше к концу. */
function taperedTube(curve, r0, r1, segments, radial) {
  const g = new THREE.TubeGeometry(curve, segments, r0, radial, false)
  const pos = g.attributes.position
  const center = new THREE.Vector3()
  const p = new THREE.Vector3()
  for (let i = 0; i <= segments; i++) {
    const t = i / segments
    curve.getPointAt(t, center)
    const k = (r0 + (r1 - r0) * t) / r0
    for (let j = 0; j <= radial; j++) {
      const idx = i * (radial + 1) + j
      p.fromBufferAttribute(pos, idx).sub(center).multiplyScalar(k).add(center)
      pos.setXYZ(idx, p.x, p.y, p.z)
    }
  }
  return g
}

function trunk(rnd) {
  // Ствол — тело вращения: широкий у земли (y 778), узкий у развилки (y 462).
  const profile = [[56, 0], [42, 12], [31, 40], [25, 120], [19, 220], [12, 300], [7, 318]].map(
    ([r, h]) => new THREE.Vector2(r, h),
  )
  const parts = [place(new THREE.LatheGeometry(profile, 7), { x: 502, y: -778, z: -10 })]
  // Корни.
  for (const [x2, y2] of [[392, 792], [612, 792], [470, 796], [540, 796]]) {
    const curve = new THREE.QuadraticBezierCurve3(v3(502, 770, -10), v3((502 + x2) / 2, 780, 4), v3(x2, y2, 0))
    parts.push(taperedTube(curve, 12, 4, 6, 5))
  }
  return new THREE.Mesh(merge(parts.map((g) => paintFaces(g, TREE_COLORS.wood, rnd))), flatMaterial())
}

function branches(rnd) {
  const normal = flatMaterial()
  const active = flatMaterial({ emissive: new THREE.Color('#4a2410') })
  const meshes = BRANCHES.map((b) => {
    const curve = new THREE.QuadraticBezierCurve3(v3(...b.p0), v3(...b.c, 6), v3(...b.p1))
    const mesh = new THREE.Mesh(paintFaces(taperedTube(curve, 9, 4, 12, 5), TREE_COLORS.wood, rnd), normal)
    mesh.userData.branch = b.id
    return mesh
  })
  const twigs = new THREE.Mesh(
    merge(
      TWIGS.map((t) => {
        const curve = new THREE.LineCurve3(v3(t.x1, t.y1, 2), v3(t.x2, t.y2, 2))
        return paintFaces(taperedTube(curve, 3.5, 1.6, 2, 4), TREE_COLORS.wood, rnd)
      }),
    ),
    normal,
  )
  return { meshes, twigs, normal, active }
}

function canopy(rnd) {
  const parts = CANOPY_ART.blobs.map((b) =>
    paintFaces(
      place(new THREE.IcosahedronGeometry(b.r, 1), { x: b.x, y: -b.y, z: -b.r * 0.5 - 20, sy: 0.92, sz: 0.5, rz: rnd() * 3 }),
      TREE_COLORS.leaves[b.color], rnd, { light: 0.12, hue: 0.03 },
    ),
  )
  return new THREE.Mesh(merge(parts), flatMaterial({ transparent: true }))
}

// Лист фигового дерева — пятилопастный многоугольник.
const LEAF_POINTS = [
  [0, 15], [-6, 9], [-16, 3], [-11, -3], [-9, -8], [-4, -10], [0, -19], [4, -10], [9, -8], [11, -3], [16, 3], [6, 9],
]

function leaves(rnd) {
  const shape = new THREE.Shape(LEAF_POINTS.map(([x, y]) => new THREE.Vector2(x, -y)))
  const parts = CANOPY_ART.leaves.map((l) =>
    paintFaces(
      place(new THREE.ShapeGeometry(shape), {
        x: l.x, y: -l.y, z: 14, sx: l.s * 1.15, sy: l.s * 1.15, sz: 1,
        rz: (-l.rot * Math.PI) / 180, rx: (rnd() - 0.5) * 1.1, ry: (rnd() - 0.5) * 1.1,
      }),
      TREE_COLORS.leaves[l.color], rnd, { light: 0.1 },
    ),
  )
  return new THREE.Mesh(merge(parts), flatMaterial({ transparent: true, side: THREE.DoubleSide }))
}

function groundMound(rnd) {
  const g = place(new THREE.IcosahedronGeometry(1, 2), { x: 500, y: -782, z: -40, sx: 330, sy: 24, sz: 70 })
  return new THREE.Mesh(paintFaces(g, TREE_COLORS.ground, rnd, { light: 0.12 }), flatMaterial())
}

/** Строит сцену без рендерера (используется и в тестах). setView меняет вид. */
export function buildFigTreeScene() {
  const rnd = seeded(77)
  const scene = new THREE.Scene()
  const crown = canopy(rnd)
  const leafMesh = leaves(rnd)
  const b = branches(rnd)
  scene.add(groundMound(rnd), crown, trunk(rnd), ...b.meshes, b.twigs, leafMesh)
  scene.add(new THREE.HemisphereLight('#ffdcbc', '#3a2a50', 1.7))
  const sun = new THREE.DirectionalLight('#ffb46a', 3)
  sun.position.set(-0.7, 0.45, 0.8)
  scene.add(sun)

  function setView(view = 'all', activeBranches = []) {
    const o = VIEW_OPACITY[view] ?? VIEW_OPACITY.all
    for (const [mesh, value] of [[crown, o.canopy], [leafMesh, o.leaves]]) {
      mesh.material.opacity = value
      mesh.material.depthWrite = value === 1
    }
    const activeSet = new Set(view === 'categories' ? activeBranches : [])
    b.meshes.forEach((m) => {
      m.material = activeSet.has(m.userData.branch) ? b.active : b.normal
    })
  }
  setView('all')
  return { scene, setView, branches: b.meshes, branchMaterials: [b.normal, b.active], crown, leaves: leafMesh }
}

/** Запускает дерево на холсте внутри .tree-box. */
export function createFigTreeScene(canvas) {
  const { renderer, resize } = createPixelRenderer(canvas, { alpha: true })
  renderer.setClearColor(0x000000, 0)
  const built = buildFigTreeScene()
  const camera = new THREE.OrthographicCamera(0, VIEW.w, 0, -VIEW.h, -1000, 1000)
  camera.position.set(0, 0, 500)

  const draw = () => renderer.render(built.scene, camera)
  function size() {
    const rect = canvas.getBoundingClientRect()
    resize(rect.width, rect.height)
    draw()
  }
  size()
  const observer = new ResizeObserver(size)
  observer.observe(canvas)

  return {
    setView(view, activeBranches) {
      built.setView(view, activeBranches)
      draw()
    },
    dispose() {
      observer.disconnect()
      // Материалы веток заменяются при смене вида — освобождаем оба.
      built.branchMaterials.forEach((m) => m.dispose())
      disposeScene(built.scene, renderer)
    },
  }
}
