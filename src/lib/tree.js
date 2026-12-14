// Геометрия фигового дерева и раскладка инжиров. Дерево не меняет размер и положение
// при смене вида: меняется только то, где висят инжиры и подписаны ли ветки.
import { byDecidedDesc, groupByCategory } from './sorting.js'

/** Система координат рисунка дерева (SVG viewBox). */
export const VIEW = { w: 1000, h: 800 }

/** Виды дерева (переключатель в правом верхнем углу). */
export const TREE_VIEWS = [
  { value: 'all', label: 'Все решения' },
  { value: 'categories', label: 'По категориям' },
  { value: 'calendar', label: 'Календарь' },
]

/** Ствол: точка развилки, от которой расходятся ветки. */
export const TRUNK_TOP = { x: 500, y: 470 }

/**
 * Девять главных веток — по числу категорий («Без категории» и восемь из списка):
 * квадратичные кривые от ствола (p0) через c к концу ветки (p1).
 */
export const BRANCHES = [
  { p0: [490, 600], c: [330, 560], p1: [140, 450] },
  { p0: [493, 545], c: [320, 470], p1: [165, 305] },
  { p0: [496, 505], c: [380, 360], p1: [265, 175] },
  { p0: [499, 480], c: [450, 280], p1: [395, 90] },
  { p0: [500, 470], c: [505, 270], p1: [520, 60] },
  { p0: [502, 480], c: [565, 280], p1: [640, 95] },
  { p0: [505, 505], c: [630, 360], p1: [745, 175] },
  { p0: [507, 545], c: [690, 470], p1: [835, 305] },
  { p0: [510, 600], c: [680, 560], p1: [860, 450] },
].map((b, i) => ({ ...b, id: i }))

/** В каком порядке ветки получают категории: сначала верхние, потом к краям — дерево заполняется равномерно. */
export const BRANCH_ORDER = [4, 2, 6, 3, 5, 1, 7, 0, 8]

/** Сколько инжиров помещается на одной ветке (два ряда по шесть). */
export const BRANCH_CAPACITY = 12

/** Овал кроны для вида «Все решения». */
export const CANOPY = { cx: 500, cy: 290, rx: 330, ry: 205 }

/** Точка на ветке при t от 0 (у ствола) до 1 (конец ветки). */
export function branchPoint(branch, t) {
  const u = 1 - t
  return [0, 1].map((k) => u * u * branch.p0[k] + 2 * u * t * branch.c[k] + t * t * branch.p1[k])
}

/** Единичный вектор вдоль ветки в точке t. */
export function branchTangent(branch, t) {
  const d = [0, 1].map((k) => 2 * (1 - t) * (branch.c[k] - branch.p0[k]) + 2 * t * (branch.p1[k] - branch.c[k]))
  const len = Math.hypot(d[0], d[1]) || 1
  return [d[0] / len, d[1] / len]
}

/** Места для инжиров на ветке: от конца к стволу, попеременно под веткой и над ней. */
export function branchSlots(branch, count = BRANCH_CAPACITY) {
  const slots = []
  for (let i = 0; i < Math.min(count, BRANCH_CAPACITY); i++) {
    const t = 0.97 - i * 0.05
    const [x, y] = branchPoint(branch, t)
    const [tx, ty] = branchTangent(branch, t)
    // Нормаль, направленная вниз (для вертикальной ветки — вправо).
    let n = [-ty, tx]
    if (n[1] < 0 || (Math.abs(n[1]) < 1e-6 && n[0] < 0)) n = [ty, -tx]
    const side = i % 2 === 0 ? 1 : -1
    slots.push({ x: Math.round(x + n[0] * 18 * side), y: Math.round(y + n[1] * 18 * side) })
  }
  return slots
}

/** Где подписать ветку: чуть дальше её конца. */
export function branchLabelPoint(branch) {
  const [tx, ty] = branchTangent(branch, 1)
  return { x: Math.round(branch.p1[0] + tx * 34), y: Math.round(branch.p1[1] + ty * 34) }
}

/** Места в кроне для вида «Все решения» — подсолнечная спираль внутри овала кроны. */
export function canopySlots(count) {
  const total = Math.max(count, 16)
  const slots = []
  for (let i = 0; i < count; i++) {
    const r = Math.sqrt((i + 0.6) / total)
    const a = i * 2.399963
    slots.push({
      x: Math.round(CANOPY.cx + r * CANOPY.rx * Math.cos(a)),
      y: Math.round(CANOPY.cy + r * CANOPY.ry * Math.sin(a)),
    })
  }
  return slots
}

/**
 * Раскладка инжиров для вида дерева.
 * 'all' — все решения в кроне, новые ближе к центру.
 * 'categories' — каждая категория на своей ветке с подписью; на ветке до BRANCH_CAPACITY инжиров.
 * 'calendar' — инжиры не показываются (дерево становится календарём).
 * Возвращает { figs: [{ decision, x, y }], labels: [{ key, label, count, hidden, x, y, branch }] }.
 */
export function layoutTree(decisions, view) {
  if (view === 'calendar') return { figs: [], labels: [] }
  if (view === 'categories') {
    const figs = []
    const labels = []
    groupByCategory(decisions).forEach((group, i) => {
      const branch = BRANCHES[BRANCH_ORDER[i % BRANCH_ORDER.length]]
      const slots = branchSlots(branch, group.items.length)
      group.items.slice(0, slots.length).forEach((decision, j) => figs.push({ decision, ...slots[j] }))
      labels.push({
        key: group.key,
        label: group.label,
        count: group.items.length,
        hidden: Math.max(0, group.items.length - slots.length),
        branch: branch.id,
        ...branchLabelPoint(branch),
      })
    })
    return { figs, labels }
  }
  const sorted = [...decisions].sort(byDecidedDesc)
  const slots = canopySlots(sorted.length)
  return { figs: sorted.map((decision, i) => ({ decision, ...slots[i] })), labels: [] }
}
