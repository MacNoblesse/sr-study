import type { Subject } from '../types'
import { cardMastery } from './srs'
import { cardId, type Progress } from './store'

/** Maîtrise d'une matière entre 0 et 1 : flashcards 50 %, QCM 25 %, fiches lues 25 %. */
export function subjectMastery(s: Subject, p: Progress): number {
  const cards = s.flash.length ? s.flash.reduce((a, [q]) => a + cardMastery(p.cards[cardId(s.id, q)]), 0) / s.flash.length : 0
  const qs = p.quiz[s.id]
  const quiz = qs && qs.seen ? (qs.ok / qs.seen) * Math.min(1, qs.seen / Math.max(1, s.qcm.length)) : 0
  const read = s.chapters.length ? s.chapters.filter((c) => p.read[`${s.id}/${c.id}`]).length / s.chapters.length : 0
  return 0.5 * cards + 0.25 * quiz + 0.25 * read
}

export interface DueCard {
  sid: string
  q: string
  a: string
  id: string
  isNew: boolean
}

/** Cartes à réviser maintenant (échues d'abord, puis nouvelles, limitées). */
export function dueCards(list: Subject[], p: Progress, maxNew = 15, now = Date.now()): DueCard[] {
  const due: (DueCard & { d: number })[] = []
  const fresh: DueCard[] = []
  for (const s of list)
    for (const [q, a] of s.flash) {
      const id = cardId(s.id, q)
      const st = p.cards[id]
      if (!st) fresh.push({ sid: s.id, q, a, id, isNew: true })
      else if (st.due <= now) due.push({ sid: s.id, q, a, id, isNew: false, d: st.due })
    }
  due.sort((x, y) => x.d - y.d)
  // On mélange les nouvelles entre matières pour varier.
  const byS = new Map<string, DueCard[]>()
  fresh.forEach((c) => byS.set(c.sid, [...(byS.get(c.sid) ?? []), c]))
  const mixed: DueCard[] = []
  const lists = [...byS.values()]
  for (let i = 0; mixed.length < maxNew && lists.some((l) => l[i]); i++) for (const l of lists) if (l[i] && mixed.length < maxNew) mixed.push(l[i])
  return [...due, ...mixed]
}

export const pct = (x: number) => `${Math.round(x * 100)} %`

export function shuffle<T>(xs: T[]): T[] {
  const a = [...xs]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}
