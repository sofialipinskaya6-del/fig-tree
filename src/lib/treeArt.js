// Расположение кроны, листьев и веточек — общее для 3D-дерева и запасного SVG-рисунка.
import { BRANCHES, branchPoint, branchTangent } from './tree.js'
import { seeded } from './random.js'

/** Крона: круги вокруг веток и в центре; листья вдоль веток. Всё предсказуемо (seeded). color — номер цвета листвы 0–3. */
export const CANOPY_ART = (() => {
  const rnd = seeded(42)
  const blobs = [
    { x: 500, y: 300, r: 150 },
    { x: 380, y: 250, r: 115 },
    { x: 620, y: 250, r: 115 },
    { x: 500, y: 170, r: 115 },
    { x: 300, y: 380, r: 90 },
    { x: 700, y: 380, r: 90 },
  ]
  const leaves = []
  for (const branch of BRANCHES) {
    for (const t of [0.55, 0.75, 0.95]) {
      const [x, y] = branchPoint(branch, t)
      blobs.push({ x: x + (rnd() - 0.5) * 30, y: y + (rnd() - 0.5) * 30, r: 50 + rnd() * 22 })
    }
    for (let i = 0; i < 7; i++) {
      const [x, y] = branchPoint(branch, 0.45 + rnd() * 0.6)
      leaves.push({
        x: Math.round(x + (rnd() - 0.5) * 90),
        y: Math.round(y + (rnd() - 0.5) * 80),
        rot: Math.round(rnd() * 360),
        s: 0.8 + rnd() * 0.6,
        color: Math.floor(rnd() * 4),
      })
    }
  }
  return { blobs: blobs.map((b, i) => ({ ...b, color: i % 4 })), leaves }
})()

/** Веточки: по две от каждой ветки. */
export const TWIGS = BRANCHES.flatMap((branch) =>
  [0.62, 0.84].map((t, i) => {
    const [x, y] = branchPoint(branch, t)
    const [tx, ty] = branchTangent(branch, t)
    const side = i === 0 ? 1 : -1
    const angle = (35 * Math.PI) / 180 * side
    const dx = tx * Math.cos(angle) - ty * Math.sin(angle)
    const dy = tx * Math.sin(angle) + ty * Math.cos(angle)
    return { x1: x, y1: y, x2: Math.round(x + dx * 46), y2: Math.round(y + dy * 46) }
  }),
)
