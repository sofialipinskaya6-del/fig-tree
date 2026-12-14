// Метафора фигового дерева: одно решение — один инжир.
// Цвет инжира — давность решения (недавнее — зелёное, давнее — тёмно-фиолетовое),
// размер — средняя оценка (чем удачнее, тем крупнее).
import { daysBetween, todayISO } from './dates.js'
import { averageRating } from './rating.js'

// Опорные точки цвета (DESIGN.md: fig-*) в HSL: сегодня — молодой зелёный, полгода — фиолетовый,
// год и старше — тёмно-фиолетовый. Оттенок идёт через красноватый, как у созревающего инжира
// (смешивание в RGB дало бы серо-бурую середину).
const COLOR_STOPS = [
  { days: 0, hsl: [85, 40, 50] },
  { days: 180, hsl: [-58, 36, 38] },
  { days: 365, hsl: [-60, 47, 17] },
]

const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t)
const hsl = ([h, s, l]) => `hsl(${Math.round((h + 360) % 360)} ${Math.round(s)}% ${Math.round(l)}%)`

/** Сколько дней прошло с даты принятия решения (будущая дата — 0). */
export function figAgeDays(decision, today = todayISO()) {
  return Math.max(0, daysBetween(decision.decidedAt, today))
}

/** Цвет кожицы и тени инжира по давности: { skin, shade }. */
export function figColor(ageDays) {
  const days = Math.max(0, ageDays)
  let color = COLOR_STOPS.at(-1).hsl
  for (let i = 0; i < COLOR_STOPS.length - 1; i++) {
    const a = COLOR_STOPS[i]
    const b = COLOR_STOPS[i + 1]
    if (days <= b.days) {
      color = mix(a.hsl, b.hsl, (days - a.days) / (b.days - a.days))
      break
    }
  }
  const [h, s, l] = color
  return { skin: hsl(color), shade: hsl([h, s, Math.max(l - 12, 8)]) }
}

/** Масштаб инжира по средней оценке 1–10: от 0,8 до 1,5; без оценок — маленький, 0,7. */
export function figScale(avg) {
  if (avg === null || avg === undefined) return 0.7
  const t = Math.min(Math.max((avg - 1) / 9, 0), 1)
  return Math.round((0.8 + t * 0.7) * 100) / 100
}

/** Всё, что нужно для рисования инжира решения. */
export function figLook(decision, today = todayISO()) {
  const age = figAgeDays(decision, today)
  const avg = averageRating(decision)
  return { age, avg, scale: figScale(avg), ...figColor(age) }
}

/** CSS-переменные инжира для style: --fig, --fig-shade, --s. */
export function figStyle(look) {
  return { '--fig': look.skin, '--fig-shade': look.shade, '--s': look.scale }
}
