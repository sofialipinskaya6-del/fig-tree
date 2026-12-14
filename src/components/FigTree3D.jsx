// Фиговое дерево в стиле ретро-3D (DESIGN.md: fig-tree). three.js подгружается отдельным файлом;
// пока он грузится или если WebGL недоступен — виден плоский рисунок FigTreeSvg того же размера.
import { useEffect, useRef, useState } from 'react'
import FigTreeSvg from './FigTreeSvg.jsx'
import { canUseWebGL } from '../scene/webgl.js'

/** view — 'all' | 'categories' | 'calendar'; activeBranches — номера подписанных веток. */
export default function FigTree3D({ view = 'all', activeBranches = [] }) {
  const canvasRef = useRef(null)
  const handleRef = useRef(null)
  const [state, setState] = useState(() => (canUseWebGL() ? 'loading' : 'failed'))
  const activeKey = activeBranches.join(',')

  useEffect(() => {
    if (state !== 'loading') return undefined
    let cancelled = false
    import('../scene/figTreeScene.js')
      .then(({ createFigTreeScene }) => {
        if (cancelled) return
        handleRef.current = createFigTreeScene(canvasRef.current)
        setState('ready')
      })
      .catch(() => {
        if (!cancelled) setState('failed')
      })
    return () => {
      cancelled = true
    }
  }, [state])

  // Освобождаем WebGL при уходе со страницы.
  useEffect(
    () => () => {
      handleRef.current?.dispose()
      handleRef.current = null
    },
    [],
  )

  useEffect(() => {
    if (state !== 'ready') return
    handleRef.current?.setView(view, activeKey ? activeKey.split(',').map(Number) : [])
  }, [state, view, activeKey])

  return (
    <>
      {state !== 'ready' && <FigTreeSvg view={view} activeBranches={activeBranches} />}
      {state !== 'failed' && (
        <canvas
          ref={canvasRef}
          className={`tree-canvas${state === 'ready' ? ' is-ready' : ''}`}
          data-ready={state === 'ready' ? 'true' : 'false'}
          aria-hidden="true"
        />
      )}
    </>
  )
}
