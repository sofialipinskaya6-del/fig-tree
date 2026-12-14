---
version: alpha
name: Fig tree — фиговое дерево в лесу на закате, ретро-3D
description: Метафора «Фигового дерева» (Сильвия Плат, «Под стеклянным колпаком») — все решения человека как фиговое дерево, одно решение — один инжир. Дерево стоит посреди спокойного леса; лесная палитра — фиолетовый инжир, зелёная листва, коричневое дерево. С 15.12.2026 — графика как в старой 3D-игре: низкополигональный лес на закате, крупные пиксели, пиксельный шрифт. Прежний вид — DESIGN_V2.md.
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
  wood: "#6B4A2F"            # таблички; ствол и ветки в 3D — #7A5232
  wood-dark: "#4A321F"
  on-wood: "#FFF7E8"          # 7.4:1 к wood
  # Листва и лес — только заливки, не текст
  leaf-1: "#4F8A32"
  leaf-2: "#6FA443"
  leaf-3: "#3C7030"
  leaf-4: "#8CB655"
  # Закат (3D-сцена src/scene/forestScene.js; градиент неба — запасной вид без WebGL)
  sunset-zenith: "#2B2A78"
  sunset-high: "#5A3F9E"
  sunset-pink: "#E0567A"
  sunset-orange: "#FF7A3C"
  sunset-horizon: "#FFB347"
  sun: "#FFE066"
  sunset-fog: "#F29A6C"
  forest-poplar: "#4F8A32"
  forest-pine: "#2F6A3C"
  forest-round: "#79A63A"
  grass: "#7FA03A"
  path: "#A07A52"
  hills: "#7D5F86"
  # Надписи поверх сцены: светлый пиксельный текст на тёмной подложке
  overlay: "rgba(36,20,52,0.55)"
  on-overlay: "#FFF4E0"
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
    fontFamily: Pixelify Sans
    fontSize: 26px
    fontWeight: 600
    lineHeight: 1.3
  headline-lg:
    fontFamily: Pixelify Sans
    fontSize: 34px
    fontWeight: 600
    lineHeight: 1.15
  headline-md:
    fontFamily: Pixelify Sans
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.3
  sign:
    fontFamily: Pixelify Sans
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
  sm: 6px
  md: 8px
  lg: 10px
  calendar: 8px
  sign: 3px
  full: 9999px
shadows:
  pixel: "4px 4px 0 rgba(43,26,60,0.35)"       # карточки, панели — жёсткая тень без размытия
  pixel-hover: "6px 6px 0 rgba(43,26,60,0.4)"
  text-pixel: "2px 2px 0 rgba(30,12,40,0.85)"   # светлый текст поверх сцены
retro-3d:
  scene-pixel: 4px      # размер пикселя леса
  tree-pixel: 3px       # размер пикселя дерева
  fig-pixel: "3 единицы рисунка (~3–5px)"
  rendering: "three.js, низкополигональные фигуры, плоское освещение, грани разного оттенка, image-rendering: pixelated"
components:
  logo:
    textColor: "{colors.on-overlay}"
    backgroundColor: "{colors.overlay}"
    typography: "{typography.logo}"
    rounded: 4px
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

## Retro 3D (с 15.12.2026)

- Образец — кадры из видео в духе старых 3D-игр (PS1/PS2): закат, низкополигональные деревья, пиксельные текстуры, пиксельный шрифт подписи. Лес остаётся лесом.
- **Лес** — настоящая 3D-сцена (three.js, `src/scene/forestScene.js`): небо-градиент от сине-фиолетового к оранжевому, низкое солнце слева, облака, холмы, ели, тополя и круглые деревья, тропинка к фиговому дереву, тёплый туман. Рисуется в разрешении в 4 раза меньше экрана и растягивается крупными пикселями. Медленно плывут облака и чуть покачивается камера; при «уменьшить движение» — неподвижно.
- **Фиговое дерево** — 3D-сцена (`src/scene/figTreeScene.js`) в тех же координатах, что и раскладка инжиров: ствол, ветки, крона и листья из граней; пиксель — 3px. Дерево неподвижно. В «По категориям» подписанные ветки подсвечены тёплым.
- **Инжиры** — прежние SVG с фильтром пикселизации (крупные квадратные пиксели), в том числе половинка в разрезе и упавшие альтернативы.
- **Интерфейс** — пиксельный шрифт Pixelify Sans (кириллица) в названии, заголовках, табличках, кнопках и переключателе; жёсткие тени без размытия; скругления 3–10px. Основной текст — Nunito.
- three.js грузится отдельным файлом после страницы. Пока он грузится и без WebGL — видны градиент заката и плоский рисунок дерева.

## Colors

- Лесная палитра: фиолетовый (`primary` — кнопки, выбранная клетка шкалы), зелёный (`accent` — ссылки, выбор, фокус, «сегодня»), коричневый (`wood` — ствол, ветки, таблички).
- Лес, листва и трава — только заливки; их не используют для текста.
- Текст на кремовом `surface` — `on-surface` и `on-surface-muted` (не ниже 6.6:1). На фиолетовом и коричневом — светлый кремовый (`on-primary`, `on-wood`, не ниже 7:1).
- Цвет инжира — по давности решения, плавно по трём точкам `fig-new` → `fig-half-year` → `fig-old`. Оттенок идёт через красноватый, как у созревающего инжира; серо-бурой середины нет.
- Блок средней оценки и события календаря тонируются по средней оценке: сливовый (`rating-low`) → песочный (`rating-mid`) → листовой (`rating-high`).

## Typography

- **Pixelify Sans** (пиксельный, с кириллицей, локальный пакет `@fontsource/pixelify-sans`) — «Fig tree», заголовки, таблички веток и «Пора оценить», «Сегодня, дата», кнопки, переключатель вида, название месяца.
- **Nunito** — весь остальной текст, поля, кнопки, подсказки.
- Числа оценок — табличные цифры.

## Layout

- **Дерево.** Экран целиком — лес; дерево по центру внизу, пропорции 5:4, высота до высоты окна. Размеры инжиров и подписей — в долях ширины дерева.
- **Углы:** слева вверху — «Fig tree» (ссылка на дерево); справа вверху — «+ Новое решение», под ним переключатель вида; слева внизу — «Сегодня, <дата>»; справа внизу — имя и «Выйти». Внизу по центру — пояснение цвета и размера инжиров (в окнах уже 1100px скрыто).
- **Календарь.** Прозрачная сетка месяца лежит на кроне, стрелки ‹ › меняют месяц; название месяца крупно на фоне дерева, под сеткой. События выбранного дня — карточка справа.
- **Приближенный инжир** (решение, оценка, новое решение, редактирование): слева 25vw — половинка инжира в разрезе (вторая половина за краем окна) и земля с альтернативами; справа — кремовая панель с «← К дереву» и содержимым до 1000px.
- Отдельной мобильной раскладки нет: в окнах уже 760px инжир — полосой сверху, а земля с альтернативами скрыта.

## Elevation & Depth

- Лес — 3D-сцена на дальнем плане. Дерево — средний план. Инжиры отбрасывают жёсткую пиксельную тень и при наведении увеличиваются.
- Панели и карточки — кремовые с жёсткой тенью без размытия (`shadow-card` — 4px 4px 0); подсказка над инжиром — тень больше (`shadow-card-hover`). «Fig tree» и «Сегодня» — светлый пиксельный текст с тенью на тёмной подложке.

## Shapes

- Кнопки и переключатели — таблетки; плашки в углах, карточки, сетка календаря — 4–10px, как окна в старых играх.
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
- Don't: сглаживать сцену (antialias) и включать размытые тени — вид держится на крупных пикселях и жёстких тенях.
