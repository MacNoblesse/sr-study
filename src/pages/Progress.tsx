import { Link } from 'react-router-dom'
import { byId, subjectColor, subjects, ues } from '../content'
import { pct, subjectMastery } from '../lib/mastery'
import { useProgress } from '../lib/store'
import { cvar } from '../ui/SubjectGrid'

export default function ProgressPage() {
  const p = useProgress()
  const now = Date.now()
  const cards = Object.values(p.cards)
  const totalCards = subjects.reduce((a, s) => a + s.flash.length, 0)
  const known = cards.filter((c) => c.iv >= 3).length
  const due = cards.filter((c) => c.due <= now).length
  const totalCh = subjects.reduce((a, s) => a + s.chapters.length, 0)
  const read = Object.keys(p.read).length
  const exams = [...p.exams].reverse().slice(0, 8)
  const overall = subjects.reduce((a, s) => a + subjectMastery(s, p), 0) / subjects.length
  return (
    <div className="page">
      <h1>Progression</h1>
      <div className="stats">
        <div className="stat">
          <b>{pct(overall)}</b>
          <span>maîtrise globale</span>
        </div>
        <div className="stat">
          <b>
            {known}
            <span className="small muted"> / {totalCards}</span>
          </b>
          <span>cartes bien ancrées</span>
        </div>
        <div className="stat">
          <b>{due}</b>
          <span>cartes à revoir</span>
        </div>
        <div className="stat">
          <b>
            {read}
            <span className="small muted"> / {totalCh}</span>
          </b>
          <span>fiches lues</span>
        </div>
      </div>

      <h2>Par matière</h2>
      <div style={{ marginBottom: 32 }}>
        {ues.flatMap((u) =>
          subjects
            .filter((s) => s.ue === u.name)
            .map((s) => {
              const m = subjectMastery(s, p)
              return (
                <Link key={s.id} to={`/m/${s.id}`} className="prog-row" style={cvar(subjectColor(s))}>
                  <span>
                    <strong>{s.short}</strong> <span className="small muted">{s.semester}</span>
                  </span>
                  <div className="bar">
                    <i style={{ width: `${Math.max(2, m * 100)}%` }} />
                  </div>
                  <b>{pct(m)}</b>
                </Link>
              )
            }),
        )}
      </div>

      <h2>Derniers examens blancs</h2>
      {exams.length ? (
        <div className="card" style={{ padding: '4px 20px' }}>
          {exams.map((e) => (
            <div className="prog-row" key={e.id} style={{ gridTemplateColumns: '1fr auto' }}>
              <span>
                <strong>{byId[e.sid]?.short ?? e.sid}</strong>{' '}
                <span className="small muted">{new Date(e.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })}</span>
              </span>
              <b>{e.score.toString().replace('.', ',')} / 20</b>
            </div>
          ))}
        </div>
      ) : (
        <p className="muted">
          Aucun pour l'instant. <Link to="/examen">Tenter un examen blanc</Link>.
        </p>
      )}
    </div>
  )
}
