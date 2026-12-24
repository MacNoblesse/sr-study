import { Link } from 'react-router-dom'
import { byId, subjectColor } from '../content'
import { dueCards } from '../lib/mastery'
import { useProgress } from '../lib/store'
import SubjectGrid, { SemesterToggle, cvar, useVisibleSubjects } from '../ui/SubjectGrid'

export default function Home() {
  const p = useProgress()
  const list = useVisibleSubjects()
  const due = dueCards(list, p, 15)
  const old = due.filter((d) => !d.isNew).length
  const next = due[0]
  const s = next ? byId[next.sid] : undefined
  return (
    <div className="page">
      <section className="hero">
        <div>
          <h1>
            {old > 0 ? `${old} carte${old > 1 ? 's' : ''} à revoir aujourd'hui` : next ? 'Prêt pour de nouvelles cartes' : 'Tout est à jour'}
          </h1>
          <p className="lead">
            Les fiches couvrent les bases du cours et ce qui tombe aux épreuves de l'IAI. Les passages <mark>surlignés</mark> sont ceux à savoir par cœur.
          </p>
          <div className="row" style={{ marginTop: 18 }}>
            <Link to="/reviser" className="btn primary">
              Commencer la révision
            </Link>
            <Link to="/examen" className="btn">
              Faire un examen blanc
            </Link>
          </div>
        </div>
        {next && s ? (
          <Link to="/reviser" className="index-card" style={cvar(subjectColor(s))} aria-label={`Prochaine carte : ${next.q}`}>
            <div className="subj">
              <span className="dot" style={{ background: 'var(--c)' }} />
              {s.short}
              {next.isNew && <span className="chip">nouvelle</span>}
            </div>
            <div className="q">{next.q}</div>
            <div className="go">
              <span>Retourner la carte</span>
              <span className="muted">{due.length} dans la pile</span>
            </div>
          </Link>
        ) : (
          <div className="card empty">
            <h3>Aucune carte en attente</h3>
            <p>Reviens demain, ou entraîne-toi avec un QCM.</p>
          </div>
        )}
      </section>

      <div className="spread" style={{ marginBottom: 18 }}>
        <h2 style={{ margin: 0 }}>Tes matières</h2>
        <SemesterToggle />
      </div>
      <SubjectGrid />
    </div>
  )
}
