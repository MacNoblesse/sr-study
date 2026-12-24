import { useEffect, useMemo, useState } from 'react'
import type { Qcm, Subject } from '../types'
import { shuffle } from '../lib/mastery'
import { Inline } from '../lib/md'
import { recordQuiz } from '../lib/store'

const L = 'ABCDEFGH'
export const answers = (q: Qcm) => (Array.isArray(q.a) ? q.a : [q.a])
export const isRight = (q: Qcm, sel: number[]) => {
  const a = answers(q)
  return sel.length === a.length && a.every((x) => sel.includes(x))
}

/** Une question : options cliquables, une ou plusieurs réponses. */
export function QcmItem({ q, sel, setSel, reveal }: { q: Qcm; sel: number[]; setSel: (s: number[]) => void; reveal: boolean }) {
  const multi = Array.isArray(q.a)
  const good = answers(q)
  return (
    <div>
      <h2 style={{ fontSize: '1.3rem' }}>{q.q}</h2>
      {multi && <p className="small muted">Plusieurs réponses possibles.</p>}
      <div className="qcm-opts">
        {q.o.map((o, i) => {
          const on = sel.includes(i)
          const cls = reveal ? (good.includes(i) ? 'right' : on ? 'wrong' : '') : ''
          return (
            <button
              key={i}
              className={`opt ${cls}`}
              aria-pressed={on}
              disabled={reveal}
              onClick={() => setSel(multi ? (on ? sel.filter((x) => x !== i) : [...sel, i]) : [i])}
            >
              <span className="letter">{L[i]}</span>
              <span>
                <Inline text={o} />
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export function useCountdown(seconds: number, running: boolean, onEnd: () => void) {
  const [left, setLeft] = useState(seconds)
  useEffect(() => {
    if (!running) return
    if (left <= 0) {
      onEnd()
      return
    }
    const t = window.setTimeout(() => setLeft((l) => l - 1), 1000)
    return () => window.clearTimeout(t)
  }, [left, running]) // eslint-disable-line react-hooks/exhaustive-deps
  return left
}

export const fmtTime = (s: number) => `${Math.floor(Math.max(0, s) / 60)}:${String(Math.max(0, s) % 60).padStart(2, '0')}`

/** Entraînement QCM : correction après chaque question, chrono global facultatif. */
export function QcmPractice({ subject }: { subject: Subject }) {
  const [timed, setTimed] = useState(true)
  const [started, setStarted] = useState(false)
  const [round, setRound] = useState(0)
  const qs = useMemo(() => shuffle(subject.qcm).slice(0, 10), [subject, round])
  const [i, setI] = useState(0)
  const [sel, setSel] = useState<number[]>([])
  const [reveal, setReveal] = useState(false)
  const [ok, setOk] = useState(0)
  const [over, setOver] = useState(false)
  const left = useCountdown(qs.length * 45, started && timed && !over, () => finish(ok))

  function finish(okCount: number) {
    setOver(true)
    recordQuiz(subject.id, reveal ? i + 1 : i, okCount)
  }

  if (!subject.qcm.length) return <p className="muted">Pas encore de QCM pour cette matière.</p>

  if (!started)
    return (
      <div className="card stack">
        <h2>QCM d'entraînement</h2>
        <p>{Math.min(10, subject.qcm.length)} questions tirées au hasard, avec la correction après chaque réponse.</p>
        <label className="check">
          <input type="checkbox" checked={timed} onChange={(e) => setTimed(e.target.checked)}/>
          Chronométré (45 s par question)
        </label>
        <div>
          <button className="btn primary" onClick={() => setStarted(true)}>
            Commencer
          </button>
        </div>
      </div>
    )

  if (over)
    return (
      <div className="card score">
        <div className="big">
          {ok}
          <small> / {qs.length}</small>
        </div>
        <p className="lead" style={{ margin: '12px auto 20px' }}>
          {ok === qs.length ? 'Sans faute.' : ok >= qs.length / 2 ? 'Bien. Relis les explications des erreurs.' : 'Repasse par les fiches, puis réessaie.'}
        </p>
        <button
          className="btn primary"
          onClick={() => {
            setRound((r) => r + 1)
            setI(0)
            setSel([])
            setReveal(false)
            setOk(0)
            setOver(false)
          }}
        >
          Nouvelle série
        </button>
      </div>
    )

  const q = qs[i]
  const right = isRight(q, sel)
  return (
    <div className="card">
      <div className="spread">
        <span className="small muted">
          Question {i + 1} / {qs.length}
        </span>
        {timed && <span className={`timer ${left < 30 ? 'low' : ''}`}>{fmtTime(left)}</span>}
      </div>
      <QcmItem q={q} sel={sel} setSel={setSel} reveal={reveal} />
      {reveal && (
        <div className={`feedback ${right ? 'ok' : 'bad'}`} role="status">
          <strong>{right ? 'Juste' : 'Pas tout à fait'}</strong>
          {q.e && <Inline text={q.e} />}
        </div>
      )}
      <div className="row" style={{ justifyContent: 'flex-end' }}>
        {!reveal ? (
          <button
            className="btn primary"
            disabled={!sel.length}
            onClick={() => {
              setReveal(true)
              if (right) setOk((o) => o + 1)
            }}
          >
            Valider
          </button>
        ) : (
          <button
            className="btn primary"
            onClick={() => {
              if (i + 1 >= qs.length) finish(ok)
              else {
                setI(i + 1)
                setSel([])
                setReveal(false)
              }
            }}
          >
            {i + 1 >= qs.length ? 'Voir le résultat' : 'Question suivante'}
          </button>
        )}
      </div>
    </div>
  )
}
