// Лес на закате в стиле ретро-3D (DESIGN.md: forest) — задний план, щелчки проходят сквозь него.
// three.js подгружается отдельным файлом; до загрузки и без WebGL виден градиент заката.
import { useEffect, useRef, useState } from 'react'
import { canUseWebGL } from '../scene/webgl.js'

export default function ForestBackground() {
  const canvasRef = useRef(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (!canUseWebGL()) return undefined
    let cancelled = false
    let handle = null
    import('../scene/forestScene.js')
      .then(({ createForestScene }) => {
        if (cancelled) return
        handle = createForestScene(canvasRef.current)
        setReady(true)
      })
      .catch(() => {})
    return () => {
      cancelled = true
      handle?.dispose()
    }
  }, [])

  return (
    <div className="forest" aria-hidden="true">
      <canvas ref={canvasRef} className={ready ? 'forest-canvas is-ready' : 'forest-canvas'} data-ready={ready ? 'true' : 'false'} />
    </div>
  )
}
