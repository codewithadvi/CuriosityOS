import { createContext, useContext, useCallback, useState, lazy, Suspense } from 'react'
import { useNavigate } from 'react-router-dom'

// three.js is heavy — keep it out of the main bundle until the first dive.
const RabbitHole = lazy(() => import('../components/RabbitHole'))

const Ctx = createContext({ dive: (to) => {} })

export function RabbitHoleProvider({ children }) {
  const navigate = useNavigate()
  const [target, setTarget] = useState(null)

  const dive = useCallback((to) => {
    setTarget(to)
  }, [])

  const done = useCallback(() => {
    if (target) navigate(target)
    setTarget(null)
    window.scrollTo(0, 0)
  }, [target, navigate])

  return (
    <Ctx.Provider value={{ dive }}>
      {children}
      {target && (
        <Suspense fallback={<div style={{ position: 'fixed', inset: 0, zIndex: 9999, background: '#05030c' }} />}>
          <RabbitHole onComplete={done} />
        </Suspense>
      )}
    </Ctx.Provider>
  )
}

export function useRabbitHole() {
  return useContext(Ctx)
}
