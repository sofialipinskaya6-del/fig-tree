// Инжир (DESIGN.md: fig) — одно решение. Цвет задают CSS-переменные --fig и --fig-shade (src/lib/fig.js).
// Рисунки декоративные: смысл передают подписи и aria-label рядом.
// Стиль ретро-игры (DESIGN.md: retro-3d): рисунок «пикселизуется» SVG-фильтром — крупные квадратные пиксели.
import { useId } from 'react'
import { seeded } from '../lib/random.js'

/**
 * Фильтр пикселизации: берёт цвет в центре каждого квадрата size×size и закрашивает им весь квадрат.
 * width/height — размер рисунка (viewBox), size — размер пикселя в его единицах.
 */
function PixelFilter({ id, width, height, size }) {
  return (
    <filter id={id} x="0" y="0" width={width} height={height} filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse">
      <feFlood x={size / 2} y={size / 2} width="1" height="1" floodColor="#000" />
      <feComposite width={size} height={size} />
      <feTile result="grid" />
      <feComposite in="SourceGraphic" in2="grid" operator="in" />
      <feMorphology operator="dilate" radius={size / 2} />
    </filter>
  )
}

const pixelId = (raw) => `px-${raw.replace(/:/g, '')}`

/** Маленький целый инжир: на дереве, в календаре, на земле (альтернативы). */
export function FigIcon({ className = '', style }) {
  const px = pixelId(useId())
  return (
    <svg className={`fig-icon ${className}`} style={style} viewBox="0 0 40 50" aria-hidden="true" focusable="false">
      <defs>
        <PixelFilter id={px} width={40} height={50} size={3} />
      </defs>
      <g filter={`url(#${px})`}>
      <path className="fig-stem" d="M20 1 C21.5 4 21.5 7 20 10" />
      <path className="fig-body" d="M20 9 C24 9 26 13 28.5 18 C35 26 37 36 32.5 42.5 C28.5 48 11.5 48 7.5 42.5 C3 36 5 26 11.5 18 C14 13 16 9 20 9 Z" />
      <path className="fig-shade" d="M28.5 18 C35 26 37 36 32.5 42.5 C28.5 48 11.5 48 7.5 42.5 C17 45 31 39 28.5 18 Z" />
      <ellipse className="fig-shine" cx="14" cy="26" rx="2.6" ry="6" transform="rotate(20 14 26)" />
      <circle className="fig-eye" cx="20" cy="45.6" r="1.3" />
      </g>
    </svg>
  )
}

const BODY =
  'M200 90 C240 90 260 130 285 180 C350 260 370 360 325 425 C285 480 115 480 75 425 C30 360 50 260 115 180 C140 130 160 90 200 90 Z'

// Косточки в мякоти — одинаковые при каждой загрузке.
const SEEDS = (() => {
  const rnd = seeded(7)
  const list = []
  while (list.length < 110) {
    const a = rnd() * Math.PI * 2
    const r = Math.sqrt(rnd())
    const x = 200 + Math.cos(a) * r * 82
    const y = 338 + Math.sin(a) * r * 98
    list.push({ x: Math.round(x), y: Math.round(y), rot: Math.round(rnd() * 180) })
  }
  return list
})()

const FIBERS = Array.from({ length: 28 }, (_, i) => {
  const a = (i / 28) * Math.PI * 2
  return { x2: Math.round(200 + Math.cos(a) * 112), y2: Math.round(338 + Math.sin(a) * 118) }
})

/** Половинка инжира в разрезе — крупно слева на экранах решения, оценки и записи решения. */
export function FigHalf({ className = '', style }) {
  const uid = useId().replace(/:/g, '')
  const pulp = `fig-pulp-${uid}`
  const px = `px-half-${uid}`
  return (
    <svg className={`fig-half ${className}`} style={style} viewBox="0 0 400 500" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={pulp} cx="50%" cy="55%" r="55%">
          <stop offset="0%" stopColor="#f2b8a6" />
          <stop offset="35%" stopColor="#d2566a" />
          <stop offset="100%" stopColor="#8e1f3f" />
        </radialGradient>
        <PixelFilter id={px} width={400} height={500} size={5} />
      </defs>
      <g filter={`url(#${px})`}>
      <path className="fig-stem" d="M200 10 C214 40 214 70 200 98" />
      <path className="fig-body fig-half-skin" d={BODY} />
      <path className="fig-half-pith" d={BODY} transform="translate(200 330) scale(0.88) translate(-200 -330)" />
      <path d={BODY} fill={`url(#${pulp})`} transform="translate(200 338) scale(0.7) translate(-200 -338)" />
      <g className="fig-half-fibers">
        {FIBERS.map((f, i) => (
          <line key={i} x1="200" y1="338" x2={f.x2} y2={f.y2} />
        ))}
      </g>
      <g className="fig-half-seeds">
        {SEEDS.map((s, i) => (
          <ellipse key={i} cx={s.x} cy={s.y} rx="2.6" ry="4.4" transform={`rotate(${s.rot} ${s.x} ${s.y})`} />
        ))}
      </g>
      </g>
    </svg>
  )
}
