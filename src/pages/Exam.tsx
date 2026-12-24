import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { byId, subjectColor } from '../content'
import { shuffle } from '../lib/mastery'
import { Inline } from '../lib/md'
import { recordExam, recordQuiz, useProgress } from '../lib/store'
import type { Subject } from '../types'
import { OpenItem } from '../ui/OpenQs'
import { QcmItem, answers, fmtTime, isRight, useCountdown } from '../ui/Qcm'
import { SemesterToggle, cvar, useVisibleSubjects } from '../ui/SubjectGrid'

export default function ExamPage() {
  const { sid } = useParams()
  const s = sid ? byId[sid] : undefined
  const list = useVisibleSubjects()
  const p = useProgress()
  if (s) return <ExamRun key={s.id} s={s} />
  return (
    <div className="page">
      <div className="spread" style={{ marginBottom: 10 }}>
        <h1 style={{ margin: 0 }}>Examen blanc</h1>
        <SemesterToggle />
      </div>
      <p className="lead" style={{ marginBottom: 26 }}>
        Une épreuve chronométrée notée sur 20 : une partie QCM sans correction immédiate, puis une question à rédiger que tu corriges avec le barème.
      </p>
      <div className="subj-list">
        {list.map((x) => {
          const last = [...p.exams].reverse().find((e) => e.sid === x.id)
          return (
            <Link key={x.id} to={`/examen/${x.id}`} className="subj-card" style={cvar(subjectColor(x))}>
              <h3>{x.title}</h3>
              <div className="tags">{Math.min(15, x.qcm.length)} QCM{x.open.length ? ' + 1 question rédigée' : ''}</div>
              <div className="small muted">{last ? `Dernière note : ${last.score.toString().replace('.', ',')} / 20` : 'Pas encore tenté'}</div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}

function ExamRun({ s }: { s: Subject }) {
  const [phase, setPhase] = useState<'setup' | 'qcm' | 'open' | 'done'>('setup')
  const [penalty, setPenalty] = useState(false)
  const qs = useMemo(() => shuffle(s.qcm).slice(0, 15), [s])
  const openQ = useMemo(() => (s.open.length ? shuffle(s.open)[0] : null), [s])
  const [sel, setSel] = useState<number[][]>(() => qs.map(() => []))
  const [i, setI] = useState(0)
  const [openRatio, setOpenRatio] = useState(0)
  const qcmMax = openQ ? 14 : 20
  const left = useCountdown(qs.length * 60, phase === 'qcm', () => endQcm())

  const raw = qs.reduce((acc, q, k) => (sel[k].length === 0 ? acc : acc + (isRight(q, sel[k]) ? 1 : penalty ? -0.25 : 0)), 0)
  const qcmScore = Math.max(0, (raw / Math.max(1, qs.length)) * qcmMax)
  const openScore = openQ ? openRatio * (20 - qcmMax) : 0
  const total = Math.round((qcmScore + openScore) * 4) / 4

  function endQcm() {
    recordQuiz(s.id, qs.length, qs.filter((q, k) => isRight(q, sel[k])).length)
    if (openQ) setPhase('open')
    else finish(0)
  }
  function finish(r: number) {
    setOpenRatio(r)
    const sc = Math.round((qcmScore + (openQ ? r * (20 - qcmMax) : 0)) * 4) / 4
    recordExam(s.id, sc)
    setPhase('done')
  }

  const head = (
    <div className="crumbs">
      <Link to="/examen">Examen blanc</Link> · {s.short}
    </div>
  )

  if (phase === 'setup')
    return (
      <div className="page narrow" style={cvar(subjectColor(s))}>
        {head}
        <h1>{s.title}</h1>
        <div className="card stack">
          <ol className="steps">
            <li>
              <strong>Partie QCM sur {qcmMax} points</strong> : {qs.length} questions, {qs.length} minutes. Tu peux revenir en arrière ; la correction arrive à la fin.
            </li>
            {openQ && (
              <li>
                <strong>Question rédigée sur {20 - qcmMax} points</strong> : tu rédiges, puis tu te notes avec les points clés du corrigé.
              </li>
            )}
          </ol>
          <label className="check">
            <input type="checkbox" checked={penalty} onChange={(e) => setPenalty(e.target.checked)}/>
            Barème avec pénalité : −0,25 par réponse fausse, 0 sans réponse (comme en Administration réseau)
          </label>
          <p className="small muted">Format réel de l'épreuve : {s.format}</p>
          <div>
            <button className="btn primary" onClick={() => setPhase('qcm')} disabled={!qs.length}>
              Commencer l'épreuve
            </button>
          </div>
        </div>
      </div>
    )

  if (phase === 'qcm') {
    const answered = sel.filter((x) => x.length).length
    return (
      <div className="page narrow" style={cvar(subjectColor(s))}>
        {head}
        <div className="card">
          <div className="spread">
            <span className="small muted">
              Question {i + 1} / {qs.length} · {answered} répondue{answered > 1 ? 's' : ''}
            </span>
            <span className={`timer ${left < 60 ? 'low' : ''}`} aria-label="Temps restant">
              {fmtTime(left)}
            </span>
          </div>
          <QcmItem q={qs[i]} sel={sel[i]} setSel={(v) => setSel(sel.map((x, k) => (k === i ? v : x)))} reveal={false} />
          <div className="spread">
            <button className="btn" disabled={i === 0} onClick={() => setI(i - 1)}>
              Précédente
            </button>
            {i + 1 < qs.length ? (
              <button className="btn primary" onClick={() => setI(i + 1)}>
                Suivante
              </button>
            ) : (
              <button className="btn primary" onClick={endQcm}>
                Terminer la partie QCM
              </button>
            )}
          </div>
        </div>
      </div>
    )
  }

  if (phase === 'open' && openQ)
    return (
      <div className="page narrow" style={cvar(subjectColor(s))}>
        {head}
        <div className="card">
          <OpenItem q={{ ...openQ, pts: 20 - qcmMax }} onScore={finish} />
        </div>
      </div>
    )

  const wrong = qs.map((q, k) => ({ q, k })).filter(({ q, k }) => !isRight(q, sel[k]))
  return (
    <div className="page narrow" style={cvar(subjectColor(s))}>
      {head}
      <div className="card score">
        <div className="big">
          {total.toString().replace('.', ',')}
          <small> / 20</small>
        </div>
        <p className="lead" style={{ margin: '12px auto 0' }}>
          QCM : {(Math.round(qcmScore * 4) / 4).toString().replace('.', ',')} / {qcmMax}
          {openQ && <> · Rédaction : {(Math.round(openScore * 4) / 4).toString().replace('.', ',')} / {20 - qcmMax}</>}
        </p>
      </div>
      {wrong.length > 0 && (
        <>
          <h2 style={{ marginTop: 30 }}>À revoir</h2>
          <div className="stack">
            {wrong.map(({ q, k }) => (
              <div className="card" key={k}>
                <strong>{q.q}</strong>
                <p style={{ margin: '8px 0 4px' }}>
                  Bonne réponse : <mark>{answers(q).map((a) => q.o[a]).join(' ; ')}</mark>
                  {sel[k].length ? (
                    <span className="muted"> · tu avais : {sel[k].map((a) => q.o[a]).join(' ; ')}</span>
                  ) : (
                    <span className="muted"> · sans réponse</span>
                  )}
                </p>
                {q.e && (
                  <p className="small muted" style={{ margin: 0 }}>
                    <Inline text={q.e} />
                  </p>
                )}
              </div>
            ))}
          </div>
        </>
      )}
      <div className="row" style={{ marginTop: 24 }}>
        <Link to={`/m/${s.id}`} className="btn primary">
          Revoir les fiches
        </Link>
        <Link to="/examen" className="btn">
          Autre examen
        </Link>
      </div>
    </div>
  )
}
