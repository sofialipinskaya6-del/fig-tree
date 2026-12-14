import { Link, Outlet } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { useAuth } from '../auth/AuthContext.jsx'
import ForestBackground from './ForestBackground.jsx'

/**
 * Каркас (DESIGN.md: Layout): лес на заднем плане, «Fig tree» в левом верхнем углу,
 * имя пользователя и «Выйти» в правом нижнем. Остальное раскладывает сама страница.
 */
export default function Layout() {
  const { user, logout } = useAuth()
  return (
    <>
      <ForestBackground />
      {user && (
        <Link to="/" className="logo">Fig tree</Link>
      )}
      <main className="main">
        <Outlet />
      </main>
      {user && (
        <div className="user-corner">
          <span className="user-corner-name" title={user.email}>{user.name}</span>
          <Button type="button" variant="outline" size="sm" onClick={logout}>Выйти</Button>
        </div>
      )}
    </>
  )
}
