import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { byId, subjectColor } from '../content'
import type { DueCard } from '../lib/mastery'
import { Inline } from '../lib/md'
import { gradeCard } from '../lib/store'
import type { Grade } from '../lib/srs'
import { cvar } from './SubjectGrid'

/** Une séance de flashcards. La pile est figée au démarrage ; les cartes ratées reviennent en fin de séance. */
export default function FlashSession({ cards, onDone }: { cards: DueCard[]; onDone?: () => void }) {
  const initial = useMemo(() => cards, [])  // eslint-disable-line react-hooks/exhaustive-deps
  const [queue, setQueue] = useState<DueCard[]>(initial)
  const [flipped, setFlipped] = useState(false)
  const [done, setDone] = useState(0)
  const [stats, setStats] = useState({ ok: 0, mid: 0, ko: 0 })
  const cur = queue[0]

  const grade = (g: Grade) => {
    if (!cur) return
    gradeCard(cur.id, g)
    setStats((s) => ({ ok: s.ok + (g === 2 ? 1 : 0), mid: s.mid + (g === 1 ? 1 : 0), ko: s.ko + (g === 0 ? 1 : 0) }))
    setFlipped(false)
    setQueue((q) => (g === 0 ? [...q.slice(1), cur] : q.slice(1)))
    if (g !== 0) setDone((d) => d + 1)
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.closest('input,textarea')) return
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault()
        setFlipped((f) => !f)
      } else if (flipped && ['1', '2', '3'].includes(e.key)) grade((Number(e.key) - 1) as Grade)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  if (!initial.length)
    return (
      <div className="card empty">
        <h3>Rien à réviser pour l'instant</h3>
        <p>Toutes les cartes sont à jour. Elles reviendront au bon moment.</p>
      </div>
    )

  if (!cur)
    return (
      <div className="card score">
        <h2>Séance terminée</h2>
        <p className="lead" style={{ margin: '0 auto 18px' }}>
          {stats.ok} sues, {stats.mid} hésitées, {stats.ko} ratées (revues avant la fin).
        </p>
        <div className="row" style={{ justifyContent: 'center' }}>
          {onDone && (
            <button className="btn primary" onClick={onDone}>
              Nouvelle séance
            </button>
          )}
          <Link to="/" className="btn">
            Retour à l'accueil
          </Link>
        </div>
      </div>
    )

  const s = byId[cur.sid]
  const total = initial.length
  return (
    <div className="session" style={cvar(subjectColor(s))}>
      <div className="session-top">
        <span className="small muted">
          {Math.min(done + 1, total)} / {total}
        </span>
        <div className="bar" aria-hidden="true">
          <i style={{ width: `${(done / total) * 100}%` }} />
        </div>
      </div>
      <div className={`flash ${flipped ? 'flipped' : ''}`}>
        <div className="flash-inner">
          <button className="face front" onClick={() => setFlipped(true)} aria-label="Afficher la réponse" style={{ textAlign: 'left', cursor: 'pointer' }} aria-hidden={flipped} tabIndex={flipped ? -1 : 0}>
            <span className="who">
              {s.short}
              {cur.isNew ? ' · nouvelle carte' : ''}
            </span>
            <span className="txt">{cur.q}</span>
            <span className="small muted">Touche la carte pour voir la réponse</span>
          </button>
          <div className="face back" aria-hidden={!flipped}>
            <span className="q-small">{cur.q}</span>
            <div className="txt">
              <Inline text={cur.a} />
            </div>
          </div>
        </div>
      </div>
      {flipped ? (
        <div className="grades">
          <button className="btn g0" onClick={() => grade(0)}>
            Raté<small>à revoir tout de suite</small>
          </button>
          <button className="btn g1" onClick={() => grade(1)}>
            Hésité<small>bientôt</small>
          </button>
          <button className="btn g2" onClick={() => grade(2)}>
            Su<small>plus tard</small>
          </button>
        </div>
      ) : (
        <button className="btn primary" style={{ width: '100%' }} onClick={() => setFlipped(true)}>
          Voir la réponse
        </button>
      )}
      <p className="hint-keys">
        Clavier : <span className="kbd">Espace</span> retourner · <span className="kbd">1</span> <span className="kbd">2</span> <span className="kbd">3</span> noter
      </p>
    </div>
  )
}
