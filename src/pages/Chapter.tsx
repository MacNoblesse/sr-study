import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { byId, subjectColor } from '../content'
import { Inline, Md } from '../lib/md'
import { markRead } from '../lib/store'
import { IBack, INext } from '../ui/icons'
import { cvar } from '../ui/SubjectGrid'
import Home from './Home'

export default function ChapterPage() {
  const { sid = '', cid = '' } = useParams()
  const s = byId[sid]
  const idx = s ? s.chapters.findIndex((c) => c.id === cid) : -1
  const c = s?.chapters[idx]
  useEffect(() => {
    if (!s || !c) return
    // Compté comme lu après un vrai temps de lecture.
    const t = window.setTimeout(() => markRead(`${s.id}/${c.id}`), 20_000)
    return () => window.clearTimeout(t)
  }, [s, c])
  if (!s || !c) return <Home />
  const prev = s.chapters[idx - 1]
  const next = s.chapters[idx + 1]
  return (
    <article className="page narrow reading" style={cvar(subjectColor(s))}>
      <div className="crumbs">
        <Link to={`/m/${s.id}`}>{s.short}</Link> · Fiche {idx + 1} sur {s.chapters.length}
      </div>
      <h1>{c.title}</h1>
      <p className="lead">{c.intro}</p>
      {c.sections.map((sec, i) => (
        <section key={i}>
          <h2>{sec.h}</h2>
          <Md text={sec.body} />
        </section>
      ))}
      <aside className="keys">
        <h3>À retenir pour l'épreuve</h3>
        <ul>
          {c.keys.map((k, i) => (
            <li key={i}>
              <Inline text={k} />
            </li>
          ))}
        </ul>
      </aside>
      <div className="pager">
        {prev ? (
          <Link className="btn" to={`/m/${s.id}/cours/${prev.id}`} onClick={() => markRead(`${s.id}/${c.id}`)}>
            <IBack /> {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link className="btn primary" to={`/m/${s.id}/cours/${next.id}`} onClick={() => markRead(`${s.id}/${c.id}`)}>
            {next.title} <INext />
          </Link>
        ) : (
          <Link className="btn primary" to={`/m/${s.id}/flashcards`} onClick={() => markRead(`${s.id}/${c.id}`)}>
            Passer aux flashcards
          </Link>
        )}
      </div>
    </article>
  )
}
