---
version: alpha
name: Fig tree — фиговое дерево в лесу
description: Метафора «Фигового дерева» (Сильвия Плат, «Под стеклянным колпаком») — все решения человека как фиговое дерево, одно решение — один инжир. Дерево стоит посреди спокойного леса; лесная палитра — фиолетовый инжир, зелёная листва, коричневое дерево. Прежний вид — DESIGN_V2.md.
colors:
  primary: "#5A2A5F"          # фиолетовый инжир — заливки кнопок и выбранного; текст на нём on-primary — 10:1
  primary-hover: "#6E3674"    # on-primary — 8.4:1
  on-primary: "#FFFAF2"
  accent: "#2F5D34"           # тёмно-зелёный: ссылки, выбранная радиокнопка, чекбокс, фокус, «сегодня» в календаре — 7.6:1 к кремовому
  accent-soft: "#E1ECD3"      # выбранный вариант, выбранный день
  chart: "#6E3674"            # линия и точки графика
  background: "#E4EBD9"       # под лесом (виден только до загрузки рисунка)
  surface: "#FFFDF8"          # карточки, панели, всплывающие окна — кремовый
  surface-glass: "rgba(255,253,248,0.92)"  # панели поверх леса
  surface-muted: "#F1ECE1"    # поля ввода, клетки шкал, вторичные кнопки в карточках
  on-surface: "#1F2A1C"       # основной текст — тёмно-зелёный, почти чёрный
  on-surface-muted: "#55604F" # подписи — 6.6:1 к кремовому
  outline: "#DDD4C2"
  info-bg: "#E2EDF0"
  info: "#1F5361"
  warn-bg: "#F3E3CC"          # «Пора оценить» на странице решения — светлое дерево
  warn: "#6B3F1D"
  success: "#2F6B1F"          # ✓ оценка сделана
  error-bg: "#FBE9E6"
  error: "#A3261B"
  # Дерево и таблички (подписи веток, «Пора оценить»)
  wood: "#6B4A2F"
  wood-dark: "#4A321F"
  on-wood: "#FFF7E8"          # 7.4:1 к wood
  # Листва и лес — только заливки, не текст
  leaf-1: "#4F7A3A"
  leaf-2: "#6B9450"
  leaf-3: "#3D6430"
  leaf-4: "#86A865"
  sky-top: "#EEF2E4"
  sky-bottom: "#D8E2CB"
  forest-far: "#C4D3B6"
  forest-mid: "#9FB68E"
  forest-near: "#7F9A6C"
  grass: "#A3B884"
  grass-dark: "#7F9560"
  # Инжир: цвет по давности решения (src/lib/fig.js, HSL, между точками плавно, оттенок через красноватый)
  fig-new: "hsl(85 40% 50%)"     # принято сегодня — молодой зелёный
  fig-half-year: "hsl(302 36% 38%)" # полгода — фиолетовый
  fig-old: "hsl(300 47% 17%)"   # год и старше — тёмно-фиолетовый
  fig-pith: "#F3E7C9"            # разрез: светлая кайма
  fig-pulp: "#D2566A"            # разрез: мякоть (радиальный градиент к #8E1F3F)
  fig-seed: "#F6DEB0"
  # Цвет по средней оценке — фон блока средней оценки и событий календаря (src/lib/rating.js)
  rating-low-bg: "#F0DCEC"
  rating-low: "#6B2A63"
  rating-mid-bg: "#F3E8C8"
  rating-mid: "#6B4F12"
  rating-high-bg: "#DCEBC8"
  rating-high: "#2F5D24"
typography:
  logo:
    fontFamily: Lora
    fontSize: 26px
    fontWeight: 600
    lineHeight: 1.3
  headline-lg:
    fontFamily: Lora
    fontSize: 34px
    fontWeight: 600
    lineHeight: 1.15
  headline-md:
    fontFamily: Lora
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.3
  sign:
    fontFamily: Lora
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.3
  title:
    fontFamily: Nunito
    fontSize: 17px
    fontWeight: 700
    lineHeight: 1.35
  body-md:
    fontFamily: Nunito
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  body-sm:
    fontFamily: Nunito
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.4
  label-caps:
    fontFamily: Nunito
    fontSize: 12px
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: 0.08em
  numeric-lg:
    fontFamily: Nunito
    fontSize: 32px
    fontWeight: 800
    lineHeight: 1
    fontFeature: '"tnum"'
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  base: 16px
  lg: 24px
  xl: 32px
  corner: 20px          # отступ элементов в углах экрана
  card-padding: 20px
  stage-fig: 25vw       # ширина левой части экрана с инжиром
  stage-panel-padding: 28px 44px
rounded:
  sm: 10px
  md: 14px
  lg: 24px
  calendar: 28px
  sign: 8px
  full: 9999px
components:
  logo:
    textColor: "{colors.wood-dark}"
    backgroundColor: "rgba(255,253,248,0.8)"
    typography: "{typography.logo}"
    rounded: "{rounded.full}"
  fig-tree:
    size: "5:4, по центру внизу экрана, до 100% высоты окна"
  fig:
    backgroundColor: "{colors.fig-half-year}"  # фактический — по давности решения
    size: "4.6% ширины дерева × масштаб 0,7–1,5"
  fig-due:
    backgroundColor: "{colors.wood}"           # табличка «Пора оценить» под инжиром
    textColor: "{colors.on-wood}"
    rounded: 6px
  branch-label:
    backgroundColor: "{colors.wood}"
    textColor: "{colors.on-wood}"
    typography: "{typography.sign}"
    rounded: "{rounded.sign}"
  fig-tip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface-muted}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.md}"
  tree-calendar:
    backgroundColor: "rgba(255,253,248,0.3)"
    rounded: "{rounded.calendar}"
  calendar-today:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-wood}"
    rounded: "{rounded.full}"
  calendar-selected:
    backgroundColor: "{colors.accent-soft}"
    rounded: 12px
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.lg}"
    padding: 20px
  card-due:
    backgroundColor: "{colors.warn-bg}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.lg}"
  stage-panel:
    backgroundColor: "{colors.surface-glass}"
    padding: "{spacing.stage-panel-padding}"
  rating-block:
    backgroundColor: "{colors.rating-mid-bg}"  # по средней оценке
    rounded: "{rounded.lg}"
  rating-block-value:
    textColor: "{colors.on-surface}"
    typography: "{typography.numeric-lg}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.full}"
    height: 36px
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
  button-secondary:
    backgroundColor: "{colors.surface-muted}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.full}"
  button-secondary-on-page:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.full}"
  tree-views:
    backgroundColor: "rgba(255,253,248,0.9)"   # переключатель «Все решения / По категориям / Календарь»
    rounded: "{rounded.full}"
  input:
    backgroundColor: "{colors.surface-muted}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    height: 36px
  score-cell-selected:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.full}"
  choice-pill-selected:
    backgroundColor: "{colors.accent-soft}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.full}"
---

## Overview

Главная идея — фиговое дерево: все решения человека — дерево, одно решение — один инжир (образ из романа Сильвии Плат «Под стеклянным колпаком»: каждый инжир — возможное будущее). Сайт — лес, задний план спокойный и приглушённый, в центре стоит фиговое дерево.

- **Дерево** не меняет размер и место. Вид меняет только то, как на нём висят инжиры: «Все решения» — по всей кроне, «По категориям» — каждая категория на своей подписанной ветке, «Календарь» — крона становится прозрачной сеткой месяца.
- **Инжир** рассказывает о решении без слов: цвет — давность (зелёное — недавнее, тёмно-фиолетовое — давнее), размер — удачность (средняя оценка). Решение, которое пора оценить, время от времени трясётся, под ним табличка «Пора оценить».
- **Приближение.** Щелчок по инжиру приближает экран к нему: слева на четверть экрана — половинка инжира в разрезе, справа — вся информация. Альтернативы решения лежат маленькими инжирами на земле под ним, как упавшие несбывшиеся варианты.
- Маскота нет. Капель с лицами нет — их роль играет сам инжир.

## Colors

- Лесная палитра: фиолетовый (`primary` — кнопки, выбранная клетка шкалы), зелёный (`accent` — ссылки, выбор, фокус, «сегодня»), коричневый (`wood` — ствол, ветки, таблички).
- Лес, листва и трава — только заливки; их не используют для текста.
- Текст на кремовом `surface` — `on-surface` и `on-surface-muted` (не ниже 6.6:1). На фиолетовом и коричневом — светлый кремовый (`on-primary`, `on-wood`, не ниже 7:1).
- Цвет инжира — по давности решения, плавно по трём точкам `fig-new` → `fig-half-year` → `fig-old`. Оттенок идёт через красноватый, как у созревающего инжира; серо-бурой середины нет.
- Блок средней оценки и события календаря тонируются по средней оценке: сливовый (`rating-low`) → песочный (`rating-mid`) → листовой (`rating-high`).

## Typography

- **Lora** (антиква, локальный пакет `@fontsource-variable/lora`) — «Fig tree», заголовки страниц и секций, таблички веток, «Сегодня, дата».
- **Nunito** — весь остальной текст, поля, кнопки, подсказки.
- Числа оценок — табличные цифры.

## Layout

- **Дерево.** Экран целиком — лес; дерево по центру внизу, пропорции 5:4, высота до высоты окна. Размеры инжиров и подписей — в долях ширины дерева.
- **Углы:** слева вверху — «Fig tree» (ссылка на дерево); справа вверху — «+ Новое решение», под ним переключатель вида; слева внизу — «Сегодня, <дата>»; справа внизу — имя и «Выйти». Внизу по центру — пояснение цвета и размера инжиров (в окнах уже 1100px скрыто).
- **Календарь.** Прозрачная сетка месяца лежит на кроне, стрелки ‹ › меняют месяц; название месяца крупно на фоне дерева, под сеткой. События выбранного дня — карточка справа.
- **Приближенный инжир** (решение, оценка, новое решение, редактирование): слева 25vw — половинка инжира в разрезе (вторая половина за краем окна) и земля с альтернативами; справа — кремовая панель с «← К дереву» и содержимым до 1000px.
- Отдельной мобильной раскладки нет: в окнах уже 760px инжир — полосой сверху, а земля с альтернативами скрыта.

## Elevation & Depth

- Лес — самый дальний план, без теней. Дерево — средний план. Инжиры отбрасывают маленькую тень и при наведении увеличиваются.
- Панели и карточки — кремовые полупрозрачные с размытием фона и мягкой тенью (`shadow-card`); подсказка над инжиром — тень сильнее (`shadow-card-hover`).

## Shapes

- Кнопки, переключатели, плашки в углах — таблетки. Карточки — 24px, сетка календаря — 28px, клетки дней — 12px.
- Таблички веток и «Пора оценить» — прямоугольники 6–8px, как деревянные дощечки; у «Пора оценить» — верёвочка к инжиру.

## Components

- **Инжир на дереве** — ссылка на страницу решения. Доступное имя: название, категория, дата решения, средняя оценка или «оценок пока нет», при необходимости «Пора оценить». Подсказка при наведении и фокусе: название, категория и дата, средняя оценка, следующая оценка, «ещё N в очереди».
- **«Пора оценить»** — инжир покачивается раз в 3,2 секунды, табличка под ним ведёт на плановую оценку самой ранней даты. При «уменьшить движение» инжир не качается.
- **Подпись ветки** — «Категория · N»; если на ветке больше 12 решений, лишние не показываются, в подсказке — «ещё N — в виде «Все решения»».
- **Календарь** — день: число, маленькие инжиры решений (в цвете давности), ○ оценка запланирована, ! просрочена, ✓ сделана. «Сегодня» — число в зелёном кружке, выбранный день — светло-зелёный с обводкой.
- **Половинка инжира** — кожица в цвете давности, светлая кайма, малиновая мякоть с косточками и волокнами; появляется с приближением.
- **Упавшие инжиры** — маленькие инжиры, лежащие на боку, с подписью-альтернативой на кремовой плашке. В капсуле справа альтернативы текстом не повторяются.
- Формы, шкалы 1–10, «Да / Нет», календарь выбора даты, график, лента — прежние компоненты shadcn/ui в лесной палитре.

## Do's and Don'ts

- Do: держать дерево на месте при смене вида; менять только инжиры, ветки и сетку.
- Do: передавать смысл инжира и текстом (доступное имя, подсказка, пояснение внизу).
- Don't: вписывать цвета в JSX — только переменные `index.css`.
- Don't: класть текст на листву или лес без кремовой подложки.
- Don't: возвращать маскота и капли с лицами.
