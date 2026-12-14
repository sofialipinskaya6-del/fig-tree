// Чистые функции: даты, повтор, средняя оценка, группы категорий, инжир и раскладка дерева.
import { describe, expect, it } from 'vitest'
import { addMonths, isValidISODate } from './dates.js'
import { canEdit, isValidRecurrence, nextRecurringDate, pluralForm, recurrenceLabel } from './decisions.js'
import { figColor, figScale } from './fig.js'
import { averageRating } from './rating.js'
import { groupByCategory } from './sorting.js'
import { BRANCH_CAPACITY, layoutTree } from './tree.js'

describe('даты', () => {
  it('31 января + 1 месяц = последний день февраля (без перескока в март)', () => {
    expect(addMonths('2026-01-31', 1)).toBe('2026-02-28')
    expect(addMonths('2028-01-31', 1)).toBe('2028-02-29')
  })

  it('isValidISODate принимает только YYYY-MM-DD с годом 1900–2100', () => {
    expect(isValidISODate('2026-11-01')).toBe(true)
    expect(isValidISODate('')).toBe(false)
    expect(isValidISODate('0026-11-01')).toBe(false)
    expect(isValidISODate('01.11.2026')).toBe(false)
  })
})

describe('повтор оценок', () => {
  it('интервал — целое число от 1 до 99 и известная единица', () => {
    expect(isValidRecurrence({ every: 1, unit: 'day' })).toBe(true)
    expect(isValidRecurrence({ every: 99, unit: 'month' })).toBe(true)
    expect(isValidRecurrence({ every: 100, unit: 'week' })).toBe(false)
    expect(isValidRecurrence({ every: 1.5, unit: 'week' })).toBe(false)
    expect(isValidRecurrence({ every: 2, unit: 'year' })).toBe(false)
    expect(isValidRecurrence(null)).toBe(false)
  })

  it('следующая дата пропускает прошедшие интервалы, чтобы не копились просрочки', () => {
    expect(nextRecurringDate('2026-11-01', { every: 1, unit: 'week' }, '2026-11-20')).toBe('2026-11-22')
  })

  it('подписи повтора склоняются правильно', () => {
    expect(recurrenceLabel({ every: 1, unit: 'week' })).toBe('каждую неделю')
    expect(recurrenceLabel({ every: 2, unit: 'week' })).toBe('каждые 2 недели')
    expect(recurrenceLabel({ every: 11, unit: 'day' })).toBe('каждые 11 дней')
    expect(pluralForm(21, ['день', 'дня', 'дней'])).toBe('день')
  })
})

describe('окно правки 24 часа', () => {
  const decision = { createdAt: '2026-11-01T10:00:00.000Z' }
  it('открыто до истечения 24 часов и закрыто после', () => {
    expect(canEdit(decision, Date.parse('2026-11-02T09:59:59.999Z'))).toBe(true)
    expect(canEdit(decision, Date.parse('2026-11-02T10:00:00.000Z'))).toBe(false)
  })
})

describe('средняя оценка', () => {
  it('без оценок — null', () => {
    expect(averageRating({ reviews: [] })).toBeNull()
  })

  it('среднее по удачности и влиянию всех оценок; у старых оценок может не быть impact', () => {
    const decision = { reviews: [{ score: 8, impact: 6 }, { score: 4 }] }
    expect(averageRating(decision)).toBe(6)
  })
})

describe('категории и дерево', () => {
  const d = (id, decidedAt, scores, category = '') => ({
    id,
    decidedAt,
    createdAt: `${decidedAt}T12:00:00.000Z`,
    category,
    reviews: scores.map((s) => ({ score: s, impact: s })),
  })
  const list = [d('low', '2026-01-01', [2], 'Деньги'), d('none', '2026-03-01', []), d('high', '2026-02-01', [9], 'Деньги')]

  it('по категориям — пустая категория идёт группой «Без категории»', () => {
    const groups = groupByCategory(list)
    expect(groups.map((g) => g.label)).toEqual(['Без категории', 'Деньги'])
    expect(groups[1].items.map((x) => x.id)).toEqual(['high', 'low'])
  })

  it('«Все решения» — каждый инжир в кроне, самое новое решение в центре; подписей веток нет', () => {
    const { figs, labels } = layoutTree(list, 'all')
    expect(figs.map((f) => f.decision.id)).toEqual(['none', 'high', 'low'])
    expect(labels).toEqual([])
    expect(new Set(figs.map((f) => `${f.x},${f.y}`)).size).toBe(3)
  })

  it('«По категориям» — категория на своей ветке с подписью и числом решений', () => {
    const { figs, labels } = layoutTree(list, 'categories')
    expect(labels.map((l) => [l.label, l.count])).toEqual([['Без категории', 1], ['Деньги', 2]])
    expect(new Set(labels.map((l) => l.branch)).size).toBe(2)
    expect(figs).toHaveLength(3)
  })

  it('на ветке не больше BRANCH_CAPACITY инжиров, остальные считаются в подписи', () => {
    const many = Array.from({ length: BRANCH_CAPACITY + 3 }, (_, i) => d(`m${i}`, '2026-01-01', [], 'Учёба'))
    const { figs, labels } = layoutTree(many, 'categories')
    expect(figs).toHaveLength(BRANCH_CAPACITY)
    expect(labels[0]).toMatchObject({ count: BRANCH_CAPACITY + 3, hidden: 3 })
  })

  it('«Календарь» — инжиров на дереве нет', () => {
    expect(layoutTree(list, 'calendar')).toEqual({ figs: [], labels: [] })
  })
})

describe('инжир', () => {
  it('цвет по давности: сегодня — зелёный, полгода — фиолетовый, год и старше — тёмно-фиолетовый', () => {
    expect(figColor(0).skin).toBe('hsl(85 40% 50%)')
    expect(figColor(180).skin).toBe('hsl(302 36% 38%)')
    expect(figColor(365).skin).toBe('hsl(300 47% 17%)')
    expect(figColor(2000).skin).toBe(figColor(365).skin)
  })

  it('размер по средней оценке: чем удачнее, тем крупнее; без оценок — маленький', () => {
    expect(figScale(null)).toBe(0.7)
    expect(figScale(1)).toBe(0.8)
    expect(figScale(10)).toBe(1.5)
    expect(figScale(8)).toBeGreaterThan(figScale(4))
  })
})
