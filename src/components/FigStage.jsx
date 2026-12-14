// Экран «приближенного» инжира (DESIGN.md: fig-stage): слева — половинка инжира в разрезе на четверть экрана,
// под ней на земле лежат маленькие инжиры-альтернативы; справа — всё остальное (children).
import { Link } from 'react-router-dom'
import { todayISO } from '../lib/dates.js'
import { alternativesList } from '../lib/decisions.js'
import { figColor, figLook, figStyle } from '../lib/fig.js'
import { FigHalf, FigIcon } from './Fig.jsx'

/** decision — решение (цвет по давности, альтернативы на земле); без него — свежий зелёный инжир (новое решение). */
export default function FigStage({ decision, children }) {
  const look = decision ? figLook(decision, todayISO()) : { ...figColor(0), scale: 1 }
  const alternatives = decision ? alternativesList(decision.alternatives) : []
  return (
    <div className="stage">
      <div className="stage-fig" style={figStyle(look)}>
        <FigHalf />
        {alternatives.length > 0 && (
          <section className="stage-ground" aria-label="Какие были альтернативы">
            <ul className="fallen-figs">
              {alternatives.map((alt) => (
                <li key={alt} className="fallen-fig">
                  <FigIcon />
                  <span>{alt}</span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
      <div className="stage-panel">
        <Link to="/" className="stage-back">← К дереву</Link>
        {children}
      </div>
    </div>
  )
}
