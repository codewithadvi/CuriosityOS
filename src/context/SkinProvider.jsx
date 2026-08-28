import { createContext, useContext, useEffect } from 'react'
import { useStore } from '../lib/useStore'
import { setSkin } from '../lib/store'

export const SKINS = [
  { id: 'void', name: 'Deep Field', blurb: 'Alien, weightless, year 3000.' },
  { id: 'newsprint', name: 'The Broadsheet', blurb: '1920s ink and column rules.' },
  { id: 'amber', name: 'Field Journal', blurb: 'Expedition notes, fossil amber.' },
]

const SkinCtx = createContext({ skin: 'newsprint', setSkin })

export function SkinProvider({ children }) {
  const skin = useStore((s) => s.skin)

  useEffect(() => {
    document.documentElement.setAttribute('data-skin', skin)
  }, [skin])

  return <SkinCtx.Provider value={{ skin, setSkin }}>{children}</SkinCtx.Provider>
}

export function useSkin() {
  return useContext(SkinCtx)
}
