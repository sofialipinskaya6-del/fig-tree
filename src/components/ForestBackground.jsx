// Лес на заднем плане (DESIGN.md: forest) — мягкие силуэты елей и лиственных деревьев, туман.
// Фон не главный: приглушённые цвета, ничего не движется, щелчки проходят сквозь него.
import { seeded } from '../lib/random.js'

function pine(x, y, h, w) {
  const p = (dx, dy) => `${Math.round(x + dx * w)} ${Math.round(y - dy * h)}`
  return `M${p(0, 1)} L${p(0.3, 0.6)} L${p(0.18, 0.6)} L${p(0.42, 0.3)} L${p(0.28, 0.3)} L${p(0.5, 0)} L${p(-0.5, 0)} L${p(-0.28, 0.3)} L${p(-0.42, 0.3)} L${p(-0.18, 0.6)} L${p(-0.3, 0.6)} Z`
}

function row(seed, { count, base, minH, maxH, from = 0, to = 1600 }) {
  const rnd = seeded(seed)
  return Array.from({ length: count }, (_, i) => {
    const x = from + ((i + rnd() * 0.8) / count) * (to - from)
    const h = minH + rnd() * (maxH - minH)
    const round = rnd() < 0.3
    return { x, y: base + rnd() * 20, h, w: h * (0.42 + rnd() * 0.12), round }
  })
}

const FAR = row(11, { count: 26, base: 650, minH: 170, maxH: 260 })
const MID = row(23, { count: 18, base: 730, minH: 230, maxH: 330 })
const NEAR = [
  ...row(37, { count: 3, base: 905, minH: 420, maxH: 560, from: -80, to: 260 }),
  ...row(41, { count: 3, base: 905, minH: 420, maxH: 560, from: 1340, to: 1680 }),
]

function Trees({ trees, className }) {
  return (
    <g className={className}>
      {trees.map((t, i) =>
        t.round ? (
          <g key={i}>
            <rect x={t.x - t.h * 0.03} y={t.y - t.h * 0.45} width={t.h * 0.06} height={t.h * 0.45} />
            <ellipse cx={t.x} cy={t.y - t.h * 0.62} rx={t.w * 0.55} ry={t.h * 0.36} />
          </g>
        ) : (
          <path key={i} d={pine(t.x, t.y, t.h, t.w)} />
        ),
      )}
    </g>
  )
}

export default function ForestBackground() {
  return (
    <div className="forest" aria-hidden="true">
      <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" focusable="false">
        <defs>
          <linearGradient id="forest-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--app-sky-top)" />
            <stop offset="100%" stopColor="var(--app-sky-bottom)" />
          </linearGradient>
          <linearGradient id="forest-ground" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--app-grass)" />
            <stop offset="100%" stopColor="var(--app-grass-dark)" />
          </linearGradient>
        </defs>
        <rect width="1600" height="900" fill="url(#forest-sky)" />
        <path className="forest-hill" d="M0 640 C300 560 520 610 800 585 C1080 560 1300 600 1600 570 L1600 900 L0 900 Z" />
        <Trees trees={FAR} className="forest-far" />
        <rect className="forest-mist" y="560" width="1600" height="200" />
        <Trees trees={MID} className="forest-mid" />
        <path d="M0 790 C380 760 640 776 800 770 C980 764 1250 756 1600 780 L1600 900 L0 900 Z" fill="url(#forest-ground)" />
        <Trees trees={NEAR} className="forest-near" />
      </svg>
    </div>
  )
}
