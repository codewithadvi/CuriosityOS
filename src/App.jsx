import { lazy, Suspense } from 'react'
import { Routes, Route, NavLink, Link } from 'react-router-dom'
import Home from './pages/Home'
import Topic from './pages/Topic'
import Domain from './pages/Domain'
import SkinSwitcher from './components/SkinSwitcher'

// d3-geo + world-atlas (globe) and rough.js (words) are route-only weight.
const Words = lazy(() => import('./pages/Words'))
const Globe = lazy(() => import('./pages/Globe'))

const Loading = () => (
  <div className="font-mono text-xs px-6 py-16" style={{ color: 'var(--text-muted)' }}>Loading…</div>
)

const navStyle = ({ isActive }) => ({
  color: isActive ? 'var(--brand-accent)' : 'var(--text-secondary)',
  letterSpacing: 'var(--tracking-wide)',
})

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="flex items-center justify-between px-6 py-4 relative z-10 gap-4 flex-wrap">
        <Link to="/" className="font-mono text-sm" style={{ letterSpacing: 'var(--tracking-wide)' }}>
          CURIOSITY OS
        </Link>
        <nav className="flex items-center gap-4 font-mono text-xs">
          <NavLink to="/" end style={navStyle}>FRONT PAGE</NavLink>
          <NavLink to="/words" style={navStyle}>WORDS</NavLink>
          <NavLink to="/globe" style={navStyle}>GLOBE</NavLink>
        </nav>
        <SkinSwitcher />
      </header>

      <main className="flex-1 relative">
        <Suspense fallback={<Loading />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/topic/:slug" element={<Topic />} />
            <Route path="/domain/:id" element={<Domain />} />
            <Route path="/words" element={<Words />} />
            <Route path="/globe" element={<Globe />} />
          </Routes>
        </Suspense>
      </main>
    </div>
  )
}
