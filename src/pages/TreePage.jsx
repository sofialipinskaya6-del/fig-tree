// Главный экран (DESIGN.md: tree-page): фиговое дерево посреди леса, одно решение — один инжир.
// Виды: «Все решения», «По категориям» (ветки с подписями), «Календарь» (дерево становится сеткой месяца).
import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { SEGMENT, SEGMENTS } from '@/lib/utils'
import { FigIcon } from '../components/Fig.jsx'
import FigTreeSvg from '../components/FigTreeSvg.jsx'
import RatingLabel from '../components/RatingLabel.jsx'
import { formatDate, formatMonth, toISODate, todayISO } from '../lib/dates.js'
import { dueItems, nextItem } from '../lib/decisions.js'
import { figLook, figStyle } from '../lib/fig.js'
import { averageRating, formatAverage, ratingStyle } from '../lib/rating.js'
import { TREE_VIEWS, VIEW, layoutTree } from '../lib/tree.js'
import { useDecisions } from '../storage/hooks.js'

const VIEW_PATHS = { all: '/', categories: '/?view=categories', calendar: '/calendar' }
const ZOOM_MS = 450

const reducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

const pctX = (x) => `${(x / VIEW.w) * 100}%`
const pctY = (y) => `${(y / VIEW.h) * 100}%`

/** Инжир на дереве: ссылка на решение, подсказка при наведении, табличка «Пора оценить». */
function FigSpot({ decision, x, y, today, onOpen }) {
  const look = figLook(decision, today)
  const due = dueItems(decision, today)
  const next = nextItem(decision)
  const category = decision.category || 'Без категории'
  const rating = look.avg === null ? 'оценок пока нет' : `средняя оценка ${formatAverage(look.avg)}`
  const to = `/decision/${decision.id}`
  return (
    <div className={`fig-spot${due.length ? ' is-due' : ''}`} style={{ left: pctX(x), top: pctY(y), ...figStyle(look) }}>
      <Link
        to={to}
        className="fig-link"
        aria-label={`${decision.title}. ${category}, решено ${formatDate(decision.decidedAt)}, ${rating}${due.length ? '. Пора оценить' : ''}`}
        onClick={(e) => onOpen(e, to, x, y)}
      >
        <FigIcon />
        <span className="fig-tip" aria-hidden="true">
          <strong>{decision.title}</strong>
          <span>{category} · решено {formatDate(decision.decidedAt)}</span>
          <span>{look.avg === null ? 'Оценок пока нет' : `Средняя оценка: ${formatAverage(look.avg)}`}</span>
          <span>Следующая оценка: {next ? formatDate(next.dueDate) : 'не запланирована'}</span>
          {due.length > 1 && <span>Ещё {due.length - 1} в очереди</span>}
        </span>
      </Link>
      {due.length > 0 && (
        <Link
          to={`/decision/${decision.id}/review?item=${due[0].id}`}
          className="fig-sign"
          aria-label={`Пора оценить: ${decision.title}`}
        >
          Пора оценить
        </Link>
      )}
    </div>
  )
}

const WEEKDAYS = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс']

const MARKS = {
  decision: { label: 'решение принято' },
  planned: { symbol: '○', label: 'оценка запланирована', className: 'mark-planned' },
  overdue: { symbol: '!', label: 'оценка просрочена', className: 'mark-overdue' },
  done: { symbol: '✓', label: 'оценка сделана', className: 'mark-done' },
}

function collectEvents(decisions, today) {
  const byDate = {}
  const add = (date, event) => {
    ;(byDate[date] ??= []).push(event)
  }
  for (const decision of decisions) {
    add(decision.decidedAt, { type: 'decision', decision })
    for (const item of decision.schedule) {
      const type = item.reviewId ? 'done' : item.dueDate < today ? 'overdue' : 'planned'
      add(item.dueDate, { type, decision, item })
    }
  }
  return byDate
}

function monthCells(year, month) {
  const first = new Date(year, month, 1)
  const offset = (first.getDay() + 6) % 7 // понедельник — первый день
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const cells = Array.from({ length: offset }, () => null)
  for (let day = 1; day <= daysInMonth; day++) cells.push(toISODate(new Date(year, month, day)))
  while (cells.length % 7 !== 0) cells.push(null)
  return cells
}

function Mark({ event, today }) {
  if (event.type === 'decision') {
    return (
      <span className="mark-fig" title={`${MARKS.decision.label}: ${event.decision.title}`}>
        <FigIcon style={figStyle(figLook(event.decision, today))} />
      </span>
    )
  }
  const m = MARKS[event.type]
  return (
    <span className={m.className} title={`${m.label}: ${event.decision.title}`}>
      {m.symbol}
    </span>
  )
}

/** Календарь на месте кроны: прозрачная сетка месяца, за ней — название месяца. */
function TreeCalendar({ events, month, onShift, selected, onSelect, today }) {
  const cells = monthCells(month.year, month.month)
  const title = formatMonth(new Date(month.year, month.month, 1))
  return (
    <>
      <div className="tree-month-mark" aria-hidden="true">{title.split(' ')[0]}</div>
      <section className="tree-calendar" aria-label="Календарь месяца">
        <div className="calendar-nav">
          <Button type="button" variant="outline" size="icon" onClick={() => onShift(-1)} aria-label="Предыдущий месяц">‹</Button>
          <h2 className="calendar-month">{title}</h2>
          <Button type="button" variant="outline" size="icon" onClick={() => onShift(1)} aria-label="Следующий месяц">›</Button>
        </div>
        <div className="calendar">
          {WEEKDAYS.map((w) => (
            <div key={w} className="calendar-weekday">{w}</div>
          ))}
          {cells.map((date, i) => {
            if (!date) return <div key={`empty-${i}`} className="calendar-cell calendar-cell-empty" />
            const dayEvents = events[date] ?? []
            const classes = ['calendar-cell']
            if (date === today) classes.push('is-today')
            if (date === selected) classes.push('is-selected')
            return (
              <button
                key={date}
                type="button"
                className={classes.join(' ')}
                aria-pressed={date === selected}
                aria-label={`${formatDate(date)}${dayEvents.length ? `, событий: ${dayEvents.length}` : ''}`}
                onClick={() => onSelect(date)}
              >
                <span className="calendar-day">{Number(date.slice(8))}</span>
                <span className="calendar-marks">
                  {dayEvents.map((e, j) => (
                    <Mark key={j} event={e} today={today} />
                  ))}
                </span>
              </button>
            )
          })}
        </div>
      </section>
    </>
  )
}

/** События выбранного дня — карточка справа от дерева. */
function DayEvents({ date, events, today }) {
  return (
    <Card asChild className="side-panel">
      <section>
        <h2>{formatDate(date)}</h2>
        {events.length === 0 ? (
          <p className="muted">В этот день событий нет.</p>
        ) : (
          <ul className="list">
            {events.map((e, i) => (
              <li
                key={i}
                className={`day-event${averageRating(e.decision) !== null ? ' rating-surface' : ''}`}
                style={ratingStyle(e.decision)}
              >
                <div>
                  <Mark event={e} today={today} /> {MARKS[e.type].label}:{' '}
                  <Link to={`/decision/${e.decision.id}`} className="title-link">{e.decision.title}</Link>
                  {averageRating(e.decision) !== null && (
                    <>
                      {' · '}
                      <RatingLabel decision={e.decision} />
                    </>
                  )}
                </div>
                {(e.type === 'overdue' || (e.type === 'planned' && e.item.dueDate === today)) && (
                  <Button asChild size="sm">
                    <Link to={`/decision/${e.decision.id}/review?item=${e.item.id}`}>Оценить</Link>
                  </Button>
                )}
              </li>
            ))}
          </ul>
        )}
        <p className="legend muted">
          <span><span className="mark-fig"><FigIcon style={figStyle(figLook({ decidedAt: today, reviews: [] }, today))} /></span> решение принято</span>
          {['planned', 'overdue', 'done'].map((type) => (
            <span key={type}>
              <span className={MARKS[type].className}>{MARKS[type].symbol}</span> {MARKS[type].label}
            </span>
          ))}
        </p>
      </section>
    </Card>
  )
}

export default function TreePage({ calendar = false }) {
  const { loading, decisions } = useDecisions()
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const today = todayISO()
  const view = calendar ? 'calendar' : params.get('view') === 'categories' ? 'categories' : 'all'
  const [month, setMonth] = useState(() => {
    const now = new Date()
    return { year: now.getFullYear(), month: now.getMonth() }
  })
  const [selected, setSelected] = useState(today)
  const [zoom, setZoom] = useState(null)

  const { figs, labels } = layoutTree(decisions, view)
  const events = view === 'calendar' ? collectEvents(decisions, today) : {}

  // Щелчок по инжиру: экран «приближается» к нему, затем открывается страница решения.
  const openFig = (e, to, x, y) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1 || reducedMotion()) return
    e.preventDefault()
    setZoom({ x, y })
    setTimeout(() => navigate(to), ZOOM_MS)
  }

  const shift = (delta) =>
    setMonth(({ year, month: m }) => {
      const d = new Date(year, m + delta, 1)
      return { year: d.getFullYear(), month: d.getMonth() }
    })

  return (
    <div className={`tree-page tree-page-${view}`}>
      <h1 className="sr-only">Дерево решений</h1>

      <div className="tree-controls">
        <Button asChild>
          <Link to="/new">+ Новое решение</Link>
        </Button>
        <ToggleGroup
          type="single"
          variant="outline"
          spacing={1}
          className={`tree-views ${SEGMENTS}`}
          aria-label="Вид дерева"
          value={view}
          onValueChange={(next) => next && next !== view && navigate(VIEW_PATHS[next])}
        >
          {TREE_VIEWS.map((v) => (
            <ToggleGroupItem key={v.value} value={v.value} className={SEGMENT}>
              {v.label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>

      <div
        className={`tree-box${zoom ? ' is-zooming' : ''}`}
        style={zoom ? { transformOrigin: `${pctX(zoom.x)} ${pctY(zoom.y)}` } : undefined}
      >
        <FigTreeSvg view={view} activeBranches={labels.map((l) => l.branch)} />

        {labels.map((l) => (
          <span
            key={l.key}
            className="branch-label"
            style={{ left: pctX(l.x), top: pctY(l.y) }}
            title={l.hidden ? `Ещё ${l.hidden} — в виде «Все решения»` : undefined}
          >
            {l.label} <span className="branch-count">· {l.count}</span>
          </span>
        ))}

        {!loading && figs.map((f) => (
          <FigSpot key={f.decision.id} {...f} today={today} onOpen={openFig} />
        ))}

        {view === 'calendar' && (
          <TreeCalendar
            events={events}
            month={month}
            onShift={shift}
            selected={selected}
            onSelect={setSelected}
            today={today}
          />
        )}

        {!loading && decisions.length === 0 && view !== 'calendar' && (
          <Card asChild className="tree-empty">
            <section>
              <p className="tree-empty-title">Здесь пока нет решений.</p>
              <p className="muted">
                Запишите решение, которое принимаете сейчас: почему вы так решили и чего ждёте.
                Потом приложение напомнит вернуться и оценить его.
              </p>
              <Button asChild>
                <Link to="/new">Записать первое решение</Link>
              </Button>
            </section>
          </Card>
        )}
      </div>

      {view === 'calendar' && <DayEvents date={selected} events={events[selected] ?? []} today={today} />}

      {view !== 'calendar' && decisions.length > 0 && (
        <p className="fig-legend">
          <span className="legend-figs" aria-hidden="true">
            <FigIcon style={figStyle(figLook({ decidedAt: today, reviews: [] }, today))} />
            <FigIcon style={figStyle({ ...figLook({ decidedAt: '2000-01-01', reviews: [] }, today), scale: 1 })} />
          </span>
          зелёный — недавнее решение, тёмно-фиолетовый — давнее; чем крупнее инжир, тем удачнее решение
        </p>
      )}

      <p className="today-corner">Сегодня, {formatDate(today)}</p>
    </div>
  )
}
