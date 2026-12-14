// Средняя оценка решения и её цвет (плавный градиент: сливовый — низкая, песочный — средняя, зелёный — высокая).

/**
 * Среднее арифметическое всех оценок решения: удачность (score) и влияние на жизнь (impact)
 * из всех оценок — плановых и внеплановых. У старых оценок может не быть impact — берётся то, что есть.
 * Без оценок — null.
 */
export function averageRating(decision) {
  const values = []
  for (const review of decision.reviews ?? []) {
    if (typeof review.score === 'number') values.push(review.score)
    if (typeof review.impact === 'number') values.push(review.impact)
  }
  if (values.length === 0) return null
  return values.reduce((sum, v) => sum + v, 0) / values.length
}

/** «7,5» — одна цифра после запятой. */
export function formatAverage(value) {
  return value.toLocaleString('ru-RU', { minimumFractionDigits: 1, maximumFractionDigits: 1 })
}

// Опорные точки лесной палитры (DESIGN.md: rating-*): 1 — сливовый, 5,5 — песочный, 10 — листовой зелёный.
// bg — фон карточки или метки, fg — тёмный текст того же тона (контраст с bg не ниже 5:1).
const STOPS = [
  { bg: [0xf0, 0xdc, 0xec], fg: [0x6b, 0x2a, 0x63] },
  { bg: [0xf3, 0xe8, 0xc8], fg: [0x6b, 0x4f, 0x12] },
  { bg: [0xdc, 0xeb, 0xc8], fg: [0x2f, 0x5d, 0x24] },
]

const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t))
const rgb = (c) => `rgb(${c[0]} ${c[1]} ${c[2]})`

/** Цвета для средней оценки 1–10: плавно от сливового через песочный к зелёному. */
export function ratingColors(value) {
  const t = Math.min(Math.max((value - 1) / 9, 0), 1)
  const [a, b, local] = t <= 0.5 ? [STOPS[0], STOPS[1], t * 2] : [STOPS[1], STOPS[2], (t - 0.5) * 2]
  return { bg: rgb(mix(a.bg, b.bg, local)), fg: rgb(mix(a.fg, b.fg, local)) }
}

/** CSS-переменные --rating-bg / --rating-fg для style; без оценок — пустой объект (нейтральный вид). */
export function ratingStyle(decision) {
  const avg = averageRating(decision)
  if (avg === null) return {}
  const { bg, fg } = ratingColors(avg)
  return { '--rating-bg': bg, '--rating-fg': fg }
}
