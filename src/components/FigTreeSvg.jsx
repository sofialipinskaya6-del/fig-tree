// Рисунок фигового дерева (DESIGN.md: fig-tree): ствол, девять веток, крона и листья.
// Размер и положение не зависят от вида — вид меняет только классы (tree-svg-<вид>), см. index.css.
import { BRANCHES, branchPoint, branchTangent } from '../lib/tree.js'
import { seeded } from '../lib/random.js'

const LEAF =
  'M0 15 C-3 9 -13 11 -16 3 C-12 1 -15 -7 -9 -8 C-9 -14 -3 -15 0 -19 C3 -15 9 -14 9 -8 C15 -7 12 1 16 3 C13 11 3 9 0 15 Z'

const LEAF_COLORS = ['var(--app-leaf-1)', 'var(--app-leaf-2)', 'var(--app-leaf-3)', 'var(--app-leaf-4)']

// Крона: круги вокруг веток и в центре; листья вдоль веток. Всё предсказуемо (seeded).
const CANOPY = (() => {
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
        color: LEAF_COLORS[Math.floor(rnd() * LEAF_COLORS.length)],
      })
    }
  }
  return {
    blobs: blobs.map((b, i) => ({ ...b, color: LEAF_COLORS[i % LEAF_COLORS.length] })),
    leaves,
  }
})()

// Веточки: по две от каждой ветки.
const TWIGS = BRANCHES.flatMap((branch) =>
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

/** view — 'all' | 'categories' | 'calendar'; activeBranches — номера подписанных веток (вид «По категориям»). */
export default function FigTreeSvg({ view = 'all', activeBranches = [] }) {
  const active = new Set(activeBranches)
  return (
    <svg className={`tree-svg tree-svg-${view}`} viewBox="0 0 1000 800" aria-hidden="true" focusable="false">
      <ellipse className="tree-ground" cx="500" cy="774" rx="330" ry="26" />
      <g className="tree-canopy">
        {CANOPY.blobs.map((b, i) => (
          <circle key={i} cx={b.x} cy={b.y} r={b.r} fill={b.color} />
        ))}
      </g>
      <path
        className="tree-trunk"
        d="M448 778 C470 720 474 640 482 560 C486 520 492 490 496 462 L506 462 C512 492 518 525 522 565 C530 645 532 720 556 778 Z"
      />
      <path className="tree-roots" d="M455 776 C430 778 410 784 392 790 M548 776 C572 778 594 784 612 791 M500 778 L502 794" />
      <g className="tree-branches">
        {BRANCHES.map((b) => (
          <path
            key={b.id}
            className={active.has(b.id) ? 'tree-branch is-active' : 'tree-branch'}
            d={`M${b.p0[0]} ${b.p0[1]} Q${b.c[0]} ${b.c[1]} ${b.p1[0]} ${b.p1[1]}`}
          />
        ))}
        {TWIGS.map((t, i) => (
          <line key={i} className="tree-twig" x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2} />
        ))}
      </g>
      <g className="tree-leaves">
        {CANOPY.leaves.map((l, i) => (
          <g key={i} transform={`translate(${l.x} ${l.y}) rotate(${l.rot}) scale(${l.s.toFixed(2)})`}>
            <path d={LEAF} fill={l.color} />
            <path className="tree-leaf-vein" d="M0 13 L0 -15 M0 2 L-10 -4 M0 2 L10 -4" />
          </g>
        ))}
      </g>
    </svg>
  )
}
