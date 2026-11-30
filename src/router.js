import { useEffect, useState } from 'react'
import { ROUTES } from './data/content'

const ROUTE_IDS = new Set(ROUTES.map((r) => r.id))

const ALIASES = {
  matchmaker: 'circles',
  initiatives: 'circles',
  events: 'gallery',
  about: 'impact',
}

function readHashRoute() {
  if (typeof window === 'undefined') return 'home'
  const raw = window.location.hash.replace(/^#\/?/, '').split('/')[0].toLowerCase()
  const mapped = ALIASES[raw] || raw
  return ROUTE_IDS.has(mapped) ? mapped : 'home'
}

export const href = (id) => `#/${id}`

export function navigateTo(id) {
  if (typeof window === 'undefined') return
  const target = ROUTE_IDS.has(id) ? id : 'home'
  if (window.location.hash !== `#/${target}`) {
    window.location.hash = `#/${target}`
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

export function useRoute() {
  const [route, setRoute] = useState(readHashRoute)

  useEffect(() => {
    const onHashChange = () => {
      setRoute(readHashRoute())
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    const meta = ROUTES.find((r) => r.id === route) || ROUTES[0]
    document.title = meta.title
    const descEl = document.querySelector('meta[name="description"]')
    if (descEl && meta.description) {
      descEl.setAttribute('content', meta.description)
    }
  }, [route])

  return route
}
