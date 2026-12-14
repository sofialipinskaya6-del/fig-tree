// Порядок решений на дереве: в виде «Все решения» новые ближе к центру кроны,
// в виде «По категориям» — категория на своей ветке (src/lib/tree.js).

/** Новые сверху: по дате принятия решения, при равенстве — по времени записи. */
export const byDecidedDesc = (a, b) =>
  b.decidedAt.localeCompare(a.decidedAt) || b.createdAt.localeCompare(a.createdAt)

/**
 * Группы для вида «По категориям»: пустые категории не показываются, «Без категории» — отдельная группа.
 * Группы идут по последнему добавленному решению категории (createdAt, новые сверху),
 * внутри группы — по дате принятия решения, новые сверху.
 */
export function groupByCategory(decisions) {
  const groups = new Map()
  for (const decision of decisions) {
    const key = decision.category || ''
    if (!groups.has(key)) groups.set(key, [])
    groups.get(key).push(decision)
  }
  const lastAdded = (items) => items.reduce((max, d) => (d.createdAt > max ? d.createdAt : max), '')
  return [...groups.entries()]
    .map(([key, items]) => ({
      key: key || '__none__',
      label: key || 'Без категории',
      items: items.sort(byDecidedDesc),
      lastAdded: lastAdded(items),
    }))
    .sort((a, b) => b.lastAdded.localeCompare(a.lastAdded))
}
