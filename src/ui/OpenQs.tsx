import { useState } from 'react'
import type { OpenQ, Subject } from '../types'
import { Md } from '../lib/md'
import { hid, rateOpen, useProgress } from '../lib/store'

/** Une question type épreuve : on rédige, puis on se corrige avec les points clés. */
export function OpenItem({ q, onScore }: { q: OpenQ; onScore?: (ratio: number) => void }) {
  const [shown, setShown] = useState(false)
  const [checked, setChecked] = useState<boolean[]>(() => q.keys.map(() => false))
  const [draft, setDraft] = useState('')
  const n = checked.filter(Boolean).length
  return (
    <div className="stack">
      <div>
        <span className="pts">{q.pts} point{q.pts > 1 ? 's' : ''}</span>
        <h3 style={{ marginTop: 4 }}>{q.q}</h3>
      </div>
      {!shown && (
        <>
          <label className="field">
            <span className="small muted">Ton brouillon (facultatif, il reste sur cet écran)</span>
            <textarea value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Rédige ta réponse comme sur la copie…" />
          </label>
          <button className="btn primary" onClick={() => setShown(true)}>
            Voir le corrigé
          </button>
        </>
      )}
      {shown && (
        <>
          <div className="model">
            <Md text={q.model} />
          </div>
          <div>
            <strong>Coche ce que ta réponse contenait :</strong>
            <ul className="check-list">
              {q.keys.map((k, i) => (
                <li key={i}>
                  <label>
                    <input
                      type="checkbox"
                      checked={checked[i]}
                      onChange={(e) => setChecked(checked.map((c, j) => (j === i ? e.target.checked : c)))}
                    />
                    {k}
                  </label>
                </li>
              ))}
            </ul>
            <div className="spread">
              <span className="muted">
                Estimation : <strong>{Math.round((n / q.keys.length) * q.pts * 10) / 10}</strong> / {q.pts}
              </span>
              {onScore && (
                <button className="btn primary small" onClick={() => onScore(n / q.keys.length)}>
                  Enregistrer ma note
                </button>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default function OpenQs({ subject }: { subject: Subject }) {
  const p = useProgress()
  const [saved, setSaved] = useState<Record<string, boolean>>({})
  if (!subject.open.length) return <p className="muted">Pas encore de question ouverte pour cette matière.</p>
  return (
    <div>
      <p className="lead" style={{ marginBottom: 20 }}>
        Des questions au format des épreuves. Rédige d'abord, puis compare avec le corrigé et coche les points que tu avais.
      </p>
      {subject.open.map((q) => {
        const key = `${subject.id}:${hid(q.q)}`
        const prev = p.open[key]
        return (
          <div className="card openq" key={key}>
            {prev && <p className="small muted">Dernière auto-évaluation : {Math.round(prev.self * 100)} %</p>}
            <OpenItem
              q={q}
              onScore={(r) => {
                rateOpen(key, r)
                setSaved({ ...saved, [key]: true })
              }}
            />
            {saved[key] && <p className="small" role="status">Note enregistrée.</p>}
          </div>
        )
      })}
    </div>
  )
}
