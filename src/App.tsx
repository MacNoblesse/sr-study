import { useEffect, type ReactNode } from 'react'
import { HashRouter, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { usePrefs } from './lib/store'
import { useSync } from './lib/sync'
import { IChart, IExam, IHome, ICards, IUser, IBook } from './ui/icons'
import Home from './pages/Home'
import Subjects from './pages/Subjects'
import SubjectPage from './pages/Subject'
import ChapterPage from './pages/Chapter'
import Review from './pages/Review'
import ExamPage from './pages/Exam'
import ProgressPage from './pages/Progress'
import Account from './pages/Account'

const NAV: { to: string; label: string; short: string; icon: ReactNode; end?: boolean }[] = [
  { to: '/', label: 'Accueil', short: 'Accueil', icon: <IHome />, end: true },
  { to: '/matieres', label: 'Matières', short: 'Matières', icon: <IBook /> },
  { to: '/reviser', label: 'Réviser', short: 'Réviser', icon: <ICards /> },
  { to: '/examen', label: 'Examen blanc', short: 'Examen', icon: <IExam /> },
  { to: '/progression', label: 'Progression', short: 'Progrès', icon: <IChart /> },
  { to: '/compte', label: 'Compte et réglages', short: 'Compte', icon: <IUser /> },
]

function useTheme() {
  const { theme } = usePrefs()
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const apply = () => {
      const dark = theme === 'dark' || (theme === 'auto' && mq.matches)
      document.documentElement.dataset.theme = dark ? 'dark' : 'light'
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#121715' : '#eef2ec')
    }
    apply()
    mq.addEventListener('change', apply)
    return () => mq.removeEventListener('change', apply)
  }, [theme])
}

function ScrollTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function SyncBadge() {
  const s = useSync()
  if (!s.configured || !s.session) return <><span className="dot" /> Sur cet appareil</>
  const map = {
    idle: ['ok', 'Synchronisé'],
    syncing: ['busy', 'Synchronisation…'],
    offline: ['busy', 'Hors ligne'],
    error: ['bad', 'Erreur de synchro'],
    off: ['', 'Sur cet appareil'],
  } as const
  const [cls, txt] = map[s.status]
  return <><span className={`dot ${cls}`} /> {txt}</>
}

export default function App() {
  useTheme()
  return (
    <HashRouter>
      <ScrollTop />
      <div className="app">
        <nav className="side" aria-label="Navigation principale">
          <NavLink to="/" className="brand">
            <span className="brand-mark">SR3</span>
            <span>
              Révision SR3
              <small>IAI Cameroun · Licence 3</small>
            </span>
          </NavLink>
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.end} className="nav-link">
              {n.icon}
              {n.label}
            </NavLink>
          ))}
          <div className="side-foot">
            <SyncBadge />
          </div>
        </nav>
        <main className="main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/matieres" element={<Subjects />} />
            <Route path="/m/:sid" element={<SubjectPage />} />
            <Route path="/m/:sid/:tab" element={<SubjectPage />} />
            <Route path="/m/:sid/cours/:cid" element={<ChapterPage />} />
            <Route path="/reviser" element={<Review />} />
            <Route path="/examen" element={<ExamPage />} />
            <Route path="/examen/:sid" element={<ExamPage />} />
            <Route path="/progression" element={<ProgressPage />} />
            <Route path="/compte" element={<Account />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
        <nav className="tabbar" aria-label="Navigation">
          {NAV.filter((n) => n.to !== '/matieres').map((n) => (
            <NavLink key={n.to} to={n.to} end={n.end}>
              {n.icon}
              {n.short}
            </NavLink>
          ))}
        </nav>
      </div>
    </HashRouter>
  )
}
