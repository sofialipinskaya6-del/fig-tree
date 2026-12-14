// Ретро-3D (DESIGN.md: retro-3d): сцены строятся без WebGL, вид дерева меняет крону и ветки;
// без WebGL (jsdom) показываются запасные рисунки.
import { describe, expect, it } from 'vitest'
import { render } from '@testing-library/react'
import { buildFigTreeScene, VIEW_OPACITY } from './figTreeScene.js'
import { buildForestScene } from './forestScene.js'
import { BRANCHES } from '../lib/tree.js'
import FigTree3D from '../components/FigTree3D.jsx'
import ForestBackground from '../components/ForestBackground.jsx'
import { FigHalf, FigIcon } from '../components/Fig.jsx'

describe('3D-дерево', () => {
  it('девять веток совпадают с рисунком: начало и конец ветки — в координатах tree.js (y вверх)', () => {
    const { branches } = buildFigTreeScene()
    expect(branches).toHaveLength(BRANCHES.length)
    branches[0].geometry.computeBoundingBox()
    const box = branches[0].geometry.boundingBox
    // Ветка 0 идёт от (490, 600) к (140, 450): по x от ~140 до ~490, по y от ~-600 до ~-450.
    expect(box.min.x).toBeGreaterThan(125)
    expect(box.max.x).toBeLessThan(505)
    expect(box.min.y).toBeGreaterThan(-615)
    expect(box.max.y).toBeLessThan(-435)
  })

  it('вид меняет прозрачность кроны и подсветку подписанных веток', () => {
    const { setView, crown, leaves, branches } = buildFigTreeScene()
    expect(crown.material.opacity).toBe(VIEW_OPACITY.all.canopy)
    const normal = branches[0].material

    setView('categories', [2, 4])
    expect(crown.material.opacity).toBe(VIEW_OPACITY.categories.canopy)
    expect(leaves.material.opacity).toBe(VIEW_OPACITY.categories.leaves)
    expect(branches[2].material).not.toBe(normal)
    expect(branches[4].material).toBe(branches[2].material)
    expect(branches[0].material).toBe(normal)

    setView('calendar', [2, 4])
    expect(crown.material.opacity).toBe(VIEW_OPACITY.calendar.canopy)
    expect(branches.every((b) => b.material === normal)).toBe(true)
  })
})

describe('3D-лес', () => {
  it('строится с туманом заката, небом и облаками', () => {
    const { scene, clouds } = buildForestScene()
    expect(scene.fog).toBeTruthy()
    expect(clouds.children.length).toBeGreaterThan(5)
    expect(scene.children.length).toBeGreaterThan(5)
  })
})

describe('без WebGL', () => {
  it('дерево — запасной плоский рисунок, холста нет', () => {
    const { container } = render(<FigTree3D view="categories" activeBranches={[4]} />)
    expect(container.querySelector('svg.tree-svg-categories')).toBeTruthy()
    expect(container.querySelector('canvas')).toBeNull()
  })

  it('лес — градиент заката с пустым холстом', () => {
    const { container } = render(<ForestBackground />)
    expect(container.querySelector('.forest')).toBeTruthy()
    expect(container.querySelector('canvas').dataset.ready).toBe('false')
  })
})

describe('пиксельные инжиры', () => {
  it('маленький инжир и половинка пикселизуются фильтром', () => {
    const { container } = render(
      <>
        <FigIcon />
        <FigHalf />
      </>,
    )
    const filters = container.querySelectorAll('filter')
    expect(filters).toHaveLength(2)
    const ids = [...filters].map((f) => f.id)
    ids.forEach((id) => expect(container.querySelector(`g[filter="url(#${id})"]`)).toBeTruthy())
    expect(filters[0].querySelector('feMorphology')).toBeTruthy()
  })
})
