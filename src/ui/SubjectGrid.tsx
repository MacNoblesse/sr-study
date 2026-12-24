import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { subjects, ues } from '../content'
import { subjectMastery, pct } from '../lib/mastery'
import { setPrefs, useProgress, usePrefs } from '../lib/store'

export const cvar = (c: string) => ({ '--c': c }) as CSSProperties

export function SemesterToggle() {
  const { semester } = usePrefs()
  const opts = [
    ['S5', 'Semestre 5'],
    ['S6', 'Semestre 6'],
    ['all', 'Tout'],
  ] as const
  return (
    <div className="seg" role="group" aria-label="Semestre">
      {opts.map(([v, l]) => (
        <button key={v} aria-pressed={semester === v} onClick={() => setPrefs({ semester: v })}>
          {l}
        </button>
      ))}
    </div>
  )
}

export function useVisibleSubjects() {
  const { semester } = usePrefs()
  return semester === 'all' ? subjects : subjects.filter((s) => s.semester === semester)
}

export default function SubjectGrid() {
  const p = useProgress()
  const list = useVisibleSubjects()
  return (
    <>
      {ues.map((ue) => {
        const items = list.filter((s) => s.ue === ue.name)
        if (!items.length) return null
        return (
          <section className="ue-group" key={ue.name} style={cvar(ue.color)}>
            <h2 className="ue-head">
              <span className="sw" aria-hidden="true" />
              {ue.name}
            </h2>
            <div className="subj-list">
              {items.map((s) => {
                const m = subjectMastery(s, p)
                return (
                  <Link key={s.id} to={`/m/${s.id}`} className="subj-card">
                    <h3>{s.title}</h3>
                    <div className="tags">{s.tags.join(', ')}</div>
                    <div className="meter">
                      <div className="bar" role="progressbar" aria-valuenow={Math.round(m * 100)} aria-valuemin={0} aria-valuemax={100} aria-label={`Maîtrise ${s.short}`}>
                        <i style={{ width: `${Math.max(2, m * 100)}%` }} />
                      </div>
                      {pct(m)}
                    </div>
                  </Link>
                )
              })}
            </div>
          </section>
        )
      })}
    </>
  )
}
