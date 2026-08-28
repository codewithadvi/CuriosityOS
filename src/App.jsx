import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Topic from './pages/Topic'
import Domain from './pages/Domain'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="flex items-center justify-between px-6 py-4 relative z-10">
        <Link to="/" className="font-mono text-sm" style={{ letterSpacing: 'var(--tracking-wide)' }}>
          CURIOSITY OS
        </Link>
      </header>

      <main className="flex-1 relative">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/topic/:slug" element={<Topic />} />
          <Route path="/domain/:id" element={<Domain />} />
        </Routes>
      </main>
    </div>
  )
}
