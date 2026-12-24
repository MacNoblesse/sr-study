import { useMemo, useState, type ReactNode } from 'react'
import type { OrderGame, Subject } from '../types'
import { calcDefs, checkCalc, type CalcQ } from '../games/calc'
import { shuffle } from '../lib/mastery'
import { Inline, Md } from '../lib/md'
import { recordGame, useProgress } from '../lib/store'
import { IBack, ICalc, ICheck, ICross, IDown, IOrder, IPairs, ITarget, IUp } from './icons'

type G = { kind: 'pairs' } | { kind: 'order'; idx: number } | { kind: 'tf' } | { kind: 'calc'; id: string }

export default function Games({ subject }: { subject: Subject }) {
  const [g, setG] = useState<G | null>(null)
  const p = useProgress()
  const best = (k: string) => p.games[`${subject.id}:${k}`]?.best
  if (g) {
    const back = (
      <button className="btn ghost small" onClick={() => setG(null)} style={{ marginBottom: 12 }}>
        <IBack /> Tous les jeux
      </button>
    )
    return (
      <div>
        {back}
        {g.kind === 'pairs' && <Pairs subject={subject} />}
        {g.kind === 'order' && <Order sid={subject.id} game={subject.order[g.idx]} idx={g.idx} />}
        {g.kind === 'tf' && <TrueFalse subject={subject} />}
        {g.kind === 'calc' && <Calc sid={subject.id} id={g.id} />}
      </div>
    )
  }
  const tiles: { g: G; icon: ReactNode; t: string; d: string; k: string }[] = []
  if (subject.pairs.length) tiles.push({ g: { kind: 'pairs' }, icon: <IPairs />, t: 'Associer les paires', d: `${subject.pairs.length} paires notion ↔ définition`, k: 'pairs' })
  subject.order.forEach((o, idx) => tiles.push({ g: { kind: 'order', idx }, icon: <IOrder />, t: 'Remettre dans l\'ordre', d: o.title, k: `order${idx}` }))
  if (subject.tf.length) tiles.push({ g: { kind: 'tf' }, icon: <ITarget />, t: 'Vrai ou faux', d: `${subject.tf.length} affirmations piégeuses`, k: 'tf' })
  subject.calc?.forEach((id) => calcDefs[id] && tiles.push({ g: { kind: 'calc', id }, icon: <ICalc />, t: calcDefs[id].title, d: 'Exercices générés à l\'infini', k: `calc-${id}` }))
  return (
    <div className="game-grid">
      {tiles.map((t) => (
        <button key={t.k} className="game-tile" onClick={() => setG(t.g)}>
          {t.icon}
          <strong>{t.t}</strong>
          <span>{t.d}</span>
          {best(t.k) !== undefined && <span className="small">Meilleur : {best(t.k)} %</span>}
        </button>
      ))}
    </div>
  )
}

function Pairs({ subject }: { subject: Subject }) {
  const [round, setRound] = useState(0)
  const pairs = useMemo(() => shuffle(subject.pairs).slice(0, 6), [subject, round])
  const left = useMemo(() => shuffle(pairs.map((p, i) => ({ i, t: p[0] }))), [pairs])
  const right = useMemo(() => shuffle(pairs.map((p, i) => ({ i, t: p[1] }))), [pairs])
  const [selL, setSelL] = useState<number | null>(null)
  const [done, setDone] = useState<number[]>([])
  const [miss, setMiss] = useState(0)
  const [shake, setShake] = useState<number | null>(null)
  const finished = done.length === pairs.length
  const score = Math.max(0, Math.round(100 - (miss * 100) / (pairs.length * 2)))

  const pickR = (i: number) => {
    if (selL === null) return
    if (selL === i) {
      const nd = [...done, i]
      setDone(nd)
      setSelL(null)
      if (nd.length === pairs.length) recordGame(`${subject.id}:pairs`, Math.max(0, Math.round(100 - (miss * 100) / (pairs.length * 2))))
    } else {
      setMiss((m) => m + 1)
      setShake(i)
      window.setTimeout(() => setShake(null), 400)
    }
  }
  return (
    <div className="card stack">
      <div className="spread">
        <h2 style={{ margin: 0 }}>Associer les paires</h2>
        <span className="small muted">{miss} erreur{miss > 1 ? 's' : ''}</span>
      </div>
      <p className="small muted">Choisis une notion à gauche, puis sa correspondance à droite.</p>
      <div className="pairs">
        <div className="col">
          {left.map((x) => (
            <button key={x.i} className={`tile ${done.includes(x.i) ? 'done' : ''}`} disabled={done.includes(x.i)} aria-pressed={selL === x.i} onClick={() => setSelL(x.i)}>
              {x.t}
            </button>
          ))}
        </div>
        <div className="col">
          {right.map((x) => (
            <button key={x.i} className={`tile ${done.includes(x.i) ? 'done' : ''} ${shake === x.i ? 'shake' : ''}`} disabled={done.includes(x.i) || selL === null} onClick={() => pickR(x.i)}>
              {x.t}
            </button>
          ))}
        </div>
      </div>
      {finished && (
        <div className="feedback ok" role="status">
          <strong>Terminé : {score} %</strong>
          <button
            className="btn small"
            style={{ marginTop: 8 }}
            onClick={() => {
              setRound((r) => r + 1)
              setDone([])
              setMiss(0)
              setSelL(null)
            }}
          >
            Rejouer
          </button>
        </div>
      )}
    </div>
  )
}

function Order({ sid, game, idx }: { sid: string; game: OrderGame; idx: number }) {
  const start = () => {
    let s = shuffle(game.items.map((t, i) => ({ t, i })))
    if (s.every((x, k) => x.i === k)) s = [...s.slice(1), s[0]]
    return s
  }
  const [items, setItems] = useState(start)
  const [checked, setChecked] = useState(false)
  const move = (k: number, d: number) => {
    const n = [...items]
    ;[n[k], n[k + d]] = [n[k + d], n[k]]
    setItems(n)
    setChecked(false)
  }
  // Un élément est juste si son texte est celui attendu à cette place (gère les doublons).
  const ok = (k: number) => items[k].t === game.items[k]
  const good = items.filter((_, k) => ok(k)).length
  return (
    <div className="card stack">
      <h2 style={{ margin: 0 }}>{game.title}</h2>
      <p className="small muted">Remets les étapes dans le bon ordre avec les flèches, puis vérifie.</p>
      <ol className="order-list">
        {items.map((x, k) => (
          <li key={`${x.i}`} className={checked ? (ok(k) ? 'right' : 'wrong') : ''}>
            <span className="pos">{k + 1}</span>
            <span className="txt">{x.t}</span>
            <button className="icon-btn" aria-label={`Monter ${x.t}`} disabled={k === 0} onClick={() => move(k, -1)}>
              <IUp />
            </button>
            <button className="icon-btn" aria-label={`Descendre ${x.t}`} disabled={k === items.length - 1} onClick={() => move(k, 1)}>
              <IDown />
            </button>
          </li>
        ))}
      </ol>
      <div className="row">
        <button
          className="btn primary"
          onClick={() => {
            setChecked(true)
            recordGame(`${sid}:order${idx}`, Math.round((good / items.length) * 100))
          }}
        >
          Vérifier
        </button>
        <button
          className="btn"
          onClick={() => {
            setItems(start())
            setChecked(false)
          }}
        >
          Mélanger
        </button>
        {checked && (
          <span role="status" className={good === items.length ? '' : 'muted'}>
            {good === items.length ? 'Parfait, tout est en ordre.' : `${good} / ${items.length} bien placés`}
          </span>
        )}
      </div>
    </div>
  )
}

function TrueFalse({ subject }: { subject: Subject }) {
  const [round, setRound] = useState(0)
  const list = useMemo(() => shuffle(subject.tf), [subject, round])
  const [i, setI] = useState(0)
  const [ans, setAns] = useState<boolean | null>(null)
  const [ok, setOk] = useState(0)
  if (i >= list.length)
    return (
      <div className="card score">
        <div className="big">
          {ok}
          <small> / {list.length}</small>
        </div>
        <button
          className="btn primary"
          style={{ marginTop: 18 }}
          onClick={() => {
            setRound((r) => r + 1)
            setI(0)
            setOk(0)
            setAns(null)
          }}
        >
          Rejouer
        </button>
      </div>
    )
  const it = list[i]
  const answer = (v: boolean) => {
    setAns(v)
    if (v === it.v) setOk((o) => o + 1)
  }
  return (
    <div className="card tf-card">
      <p className="small muted">
        {i + 1} / {list.length}
      </p>
      <div className="txt">{it.s}</div>
      {ans === null ? (
        <div className="tf-btns">
          <button className="btn" onClick={() => answer(true)}>
            <ICheck /> Vrai
          </button>
          <button className="btn" onClick={() => answer(false)}>
            <ICross /> Faux
          </button>
        </div>
      ) : (
        <>
          <div className={`feedback ${ans === it.v ? 'ok' : 'bad'}`} role="status" style={{ textAlign: 'left' }}>
            <strong>
              {ans === it.v ? 'Bien vu' : 'Raté'} : c'est {it.v ? 'vrai' : 'faux'}.
            </strong>
            {it.why}
          </div>
          <button
            className="btn primary"
            onClick={() => {
              const last = i + 1 >= list.length
              if (last) recordGame(`${subject.id}:tf`, Math.round((ok / list.length) * 100))
              setI(i + 1)
              setAns(null)
            }}
          >
            {i + 1 >= list.length ? 'Voir le score' : 'Suivante'}
          </button>
        </>
      )}
    </div>
  )
}

function Calc({ sid, id }: { sid: string; id: string }) {
  const def = calcDefs[id]
  const [q, setQ] = useState<CalcQ>(() => def.gen())
  const [val, setVal] = useState('')
  const [res, setRes] = useState<boolean | null>(null)
  const [streak, setStreak] = useState({ ok: 0, n: 0 })
  const submit = () => {
    if (!val.trim()) return
    const r = checkCalc(q, val)
    setRes(r)
    const s = { ok: streak.ok + (r ? 1 : 0), n: streak.n + 1 }
    setStreak(s)
    if (s.n >= 5) recordGame(`${sid}:calc-${id}`, Math.round((s.ok / s.n) * 100))
  }
  const fmt = (a: string | number) => (typeof a === 'number' ? String(a).replace('.', ',') : a === 'defaut' ? 'défaut de page' : a === 'erreur' ? "erreur d'adressage" : a)
  return (
    <div className="card stack">
      <div className="spread">
        <h2 style={{ margin: 0 }}>{def.title}</h2>
        <span className="small muted">
          {streak.ok} / {streak.n} justes
        </span>
      </div>
      <p style={{ fontSize: '1.1rem', fontWeight: 600 }}>
        <Inline text={q.prompt} />
      </p>
      <form
        className="row"
        onSubmit={(e) => {
          e.preventDefault()
          if (res === null) submit()
        }}
      >
        <input
          aria-label="Ta réponse"
          value={val}
          onChange={(e) => setVal(e.target.value)}
          placeholder={q.hint ?? 'Ta réponse'}
          inputMode={typeof q.answer === 'number' ? 'decimal' : 'text'}
          style={{ flex: 1, minWidth: 180, fontFamily: 'var(--f-mono)' }}
          disabled={res !== null}
        />
        {q.unit && <span className="muted">{q.unit}</span>}
        {res === null && (
          <button className="btn primary" type="submit">
            Vérifier
          </button>
        )}
      </form>
      {res !== null && (
        <>
          <div className={`feedback ${res ? 'ok' : 'bad'}`} role="status">
            <strong>{res ? 'Juste' : `Réponse attendue : ${fmt(q.answer)}${q.unit ? ` ${q.unit}` : ''}`}</strong>
            <Md text={q.steps} />
          </div>
          <div>
            <button
              className="btn primary"
              onClick={() => {
                setQ(def.gen())
                setVal('')
                setRes(null)
              }}
            >
              Exercice suivant
            </button>
          </div>
        </>
      )}
    </div>
  )
}
