// Запасной плоский рисунок фигового дерева — если WebGL недоступен (основной — FigTree3D, DESIGN.md: fig-tree).
// Размер и положение не зависят от вида — вид меняет только классы (tree-svg-<вид>), см. index.css.
import { BRANCHES } from '../lib/tree.js'
import { CANOPY_ART, TWIGS } from '../lib/treeArt.js'

const LEAF =
  'M0 15 C-3 9 -13 11 -16 3 C-12 1 -15 -7 -9 -8 C-9 -14 -3 -15 0 -19 C3 -15 9 -14 9 -8 C15 -7 12 1 16 3 C13 11 3 9 0 15 Z'

const LEAF_COLORS = ['var(--app-leaf-1)', 'var(--app-leaf-2)', 'var(--app-leaf-3)', 'var(--app-leaf-4)']
const CANOPY = CANOPY_ART

/** view — 'all' | 'categories' | 'calendar'; activeBranches — номера подписанных веток (вид «По категориям»). */
export default function FigTreeSvg({ view = 'all', activeBranches = [] }) {
  const active = new Set(activeBranches)
  return (
    <svg className={`tree-svg tree-svg-${view}`} viewBox="0 0 1000 800" aria-hidden="true" focusable="false">
      <ellipse className="tree-ground" cx="500" cy="774" rx="330" ry="26" />
      <g className="tree-canopy">
        {CANOPY.blobs.map((b, i) => (
          <circle key={i} cx={b.x} cy={b.y} r={b.r} fill={LEAF_COLORS[b.color]} />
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
            <path d={LEAF} fill={LEAF_COLORS[l.color]} />
            <path className="tree-leaf-vein" d="M0 13 L0 -15 M0 2 L-10 -4 M0 2 L10 -4" />
          </g>
        ))}
      </g>
    </svg>
  )
}
