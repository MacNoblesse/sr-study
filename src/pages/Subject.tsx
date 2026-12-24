import { Link, NavLink, useParams } from 'react-router-dom'
import { byId, subjectColor } from '../content'
import { dueCards, pct, subjectMastery } from '../lib/mastery'
import { Inline } from '../lib/md'
import { useProgress } from '../lib/store'
import FlashSession from '../ui/FlashSession'
import Games from '../ui/Games'
import OpenQs from '../ui/OpenQs'
import { QcmPractice } from '../ui/Qcm'
import { cvar } from '../ui/SubjectGrid'
import Home from './Home'

const CHAPTER_GROUPS = [
  ['base', 'Les bases du cours', 'Les notions générales de la matière, à connaître même si elles ne sont pas encore tombées.'],
  ['exam', 'Ce qui tombe à l\'examen', 'Les points tirés des vraies épreuves IAI.'],
] as const

const TABS = [
  ['', 'Fiches'],
  ['flashcards', 'Flashcards'],
  ['qcm', 'QCM'],
  ['epreuve', 'Épreuve type'],
  ['jeux', 'Jeux'],
  ['tombe', 'Ce qui tombe'],
] as const

export default function SubjectPage() {
  const { sid = '', tab = '' } = useParams()
  const s = byId[sid]
  const p = useProgress()
  if (!s) return <Home />
  const m = subjectMastery(s, p)
  const count: Record<string, number> = { '': s.chapters.length, flashcards: s.flash.length, qcm: s.qcm.length, epreuve: s.open.length }
  return (
    <div className="page" style={cvar(subjectColor(s))}>
      <div className="crumbs">
        <Link to="/matieres">Matières</Link> · {s.ue} · {s.semester}
      </div>
      <header className="subj-head">
        <h1>{s.title}</h1>
        <div className="row" style={{ maxWidth: 420 }}>
          <div className="bar" style={{ flex: 1 }} aria-hidden="true">
            <i style={{ width: `${Math.max(2, m * 100)}%` }} />
          </div>
          <span className="small">
            <strong>{pct(m)}</strong> maîtrisé
          </span>
        </div>
        <nav className="tabs" aria-label="Sections de la matière">
          {TABS.map(([k, l]) => (
            <NavLink key={k} to={`/m/${s.id}${k ? `/${k}` : ''}`} end className={() => (tab === k ? 'active' : '')}>
              {l}
              {count[k] !== undefined && <span className="count">{count[k]}</span>}
            </NavLink>
          ))}
        </nav>
      </header>

      {tab === '' &&
        CHAPTER_GROUPS.map(([kind, label, hint]) => {
          const list = s.chapters.map((c, i) => [c, i] as const).filter(([c]) => (c.kind ?? 'exam') === kind)
          if (!list.length) return null
          return (
            <section key={kind} className="chap-group">
              <h2>{label}</h2>
              <p className="small muted">{hint}</p>
              <ol className="chap-list">
                {list.map(([c, i]) => (
                  <li key={c.id} className={p.read[`${s.id}/${c.id}`] ? 'done' : ''}>
                    <Link to={`/m/${s.id}/cours/${c.id}`}>
                      <span className="num">{i + 1}</span>
                      <span>
                        <h3>{c.title}</h3>
                        <p>{c.intro}</p>
                      </span>
                      <span className="small muted">{p.read[`${s.id}/${c.id}`] ? 'Lu' : `${c.sections.length} parties`}</span>
                    </Link>
                  </li>
                ))}
              </ol>
            </section>
          )
        })}
      {tab === 'flashcards' && <FlashSession key={s.id} cards={dueCards([s], p, 30)} />}
      {tab === 'qcm' && <QcmPractice key={s.id} subject={s} />}
      {tab === 'epreuve' && <OpenQs subject={s} />}
      {tab === 'jeux' && <Games key={s.id} subject={s} />}
      {tab === 'tombe' && (
        <div>
          <div className="format-box">
            <strong>Format habituel. </strong>
            {s.format}
          </div>
          <h2>Ce qu'on retrouve dans les épreuves</h2>
          <div className="card" style={{ paddingTop: 4, paddingBottom: 4 }}>
            {s.patterns.map((x, i) => (
              <div className="pattern" key={i}>
                <div className="src">{x.src}</div>
                <div>
                  <Inline text={x.what} />
                </div>
              </div>
            ))}
          </div>
          <div className="row" style={{ marginTop: 20 }}>
            <Link to={`/examen/${s.id}`} className="btn primary">
              Examen blanc de {s.short}
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}
